import http from 'node:http';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { config } from 'dotenv';

const projectRoot = dirname(fileURLToPath(import.meta.url));
config({ path: join(projectRoot, '.env') });
config({ path: join(projectRoot, '.env.local'), override: true });

const PORT = Number(process.env.PORT) || 8787;
const API_KEY = (process.env.ELASTIC_EMAIL_API_KEY || process.env.ELASTICEMAIL_API_KEY || '').trim();
const MAIL_TO = process.env.CONTACT_MAIL_TO || 'erik@ceosnm.com';
const MAIL_FROM = process.env.MAIL_FROM || 'no-reply@planettirereuse.com';
const SITE_NAME = process.env.SITE_NAME || 'Planet Tire Reuse';

const MAX_LEN = { name: 200, email: 254, subject: 200, message: 20000 };

function json(res, status, data) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
  });
  res.end(body);
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on('data', (c) => {
      chunks.push(c);
      if (chunks.reduce((n, b) => n + b.length, 0) > 64 * 1024) {
        req.destroy();
        reject(new Error('Payload too large'));
      }
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

async function sendTransactional({ name, email, subject, message }) {
  const html = `<!DOCTYPE html>
<html><body style="font-family:system-ui,sans-serif;line-height:1.5">
<p><strong>Name:</strong> ${escapeHtml(name)}</p>
<p><strong>Email:</strong> <a href="mailto:${encodeURIComponent(email)}">${escapeHtml(email)}</a></p>
<p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
<hr/>
<pre style="white-space:pre-wrap;font-family:inherit;margin:0">${escapeHtml(message)}</pre>
</body></html>`;
  const plain = `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`;

  /** From = email only (API examples); display name can break validation if domain is not fully verified. */
  const payload = {
    Recipients: {
      To: [MAIL_TO],
    },
    Content: {
      Body: [
        { ContentType: 'HTML', Charset: 'utf-8', Content: html },
        { ContentType: 'PlainText', Charset: 'utf-8', Content: plain },
      ],
      From: MAIL_FROM,
      Subject: `${SITE_NAME} — ${subject}`,
      ReplyTo: email,
    },
  };

  const r = await fetch('https://api.elasticemail.com/v4/emails/transactional', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-ElasticEmail-ApiKey': API_KEY,
    },
    body: JSON.stringify(payload),
  });

  const text = await r.text();
  let parsed = null;
  try {
    parsed = text ? JSON.parse(text) : null;
  } catch {
    /* ignore */
  }

  if (!r.ok) {
    const errMsg =
      parsed?.Error ||
      parsed?.error ||
      (Array.isArray(parsed) && parsed[0]?.Error) ||
      text ||
      r.statusText;
    throw new Error(typeof errMsg === 'string' ? errMsg : 'Elastic Email error');
  }

  return parsed;
}

const server = http.createServer(async (req, res) => {
  try {
    if (req.method === 'OPTIONS' && req.url?.startsWith('/api/')) {
      res.writeHead(204, {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
      });
      res.end();
      return;
    }

    if (req.method !== 'POST' || req.url !== '/api/contact') {
      res.writeHead(404);
      res.end();
      return;
    }

    if (!API_KEY) {
      console.error(
        '[contact] Falta ELASTIC_EMAIL_API_KEY: revisa .env en',
        projectRoot,
        'y reinicia con: npm run dev (incluye server Node).'
      );
      json(res, 500, {
        ok: false,
        error:
          'Email is not configured: missing ELASTIC_EMAIL_API_KEY in .env (or the mail server is not running).',
      });
      return;
    }

    let raw;
    try {
      raw = await readBody(req);
    } catch {
      json(res, 413, { ok: false, error: 'Request too large.' });
      return;
    }

    let data;
    try {
      data = JSON.parse(raw);
    } catch {
      json(res, 400, { ok: false, error: 'Invalid request.' });
      return;
    }

    const name = typeof data.name === 'string' ? data.name.trim() : '';
    const email = typeof data.email === 'string' ? data.email.trim() : '';
    const subject = typeof data.subject === 'string' ? data.subject.trim() : '';
    const message = typeof data.message === 'string' ? data.message.trim() : '';

    if (!name || !email || !subject || !message) {
      json(res, 400, { ok: false, error: 'Please fill in all required fields.' });
      return;
    }

    if (
      name.length > MAX_LEN.name ||
      email.length > MAX_LEN.email ||
      subject.length > MAX_LEN.subject ||
      message.length > MAX_LEN.message
    ) {
      json(res, 400, { ok: false, error: 'One of the fields is too long.' });
      return;
    }

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailOk) {
      json(res, 400, { ok: false, error: 'Please enter a valid email address.' });
      return;
    }

    try {
      await sendTransactional({ name, email, subject, message });
      json(res, 200, { ok: true });
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      console.error('[contact] Elastic Email:', msg);
      json(res, 502, {
        ok: false,
        error: msg
          ? `Could not send (${msg})`
          : 'Could not send your message. Please try again later.',
      });
    }
  } catch (e) {
    console.error('[contact] Unhandled:', e);
    json(res, 500, { ok: false, error: 'Server error. Check the terminal running server.mjs.' });
  }
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`API contacto: http://127.0.0.1:${PORT}/api/contact`);
  console.log(
    `[contact] ELASTIC_EMAIL_API_KEY: ${API_KEY ? `ok (${API_KEY.slice(0, 6)}…)` : 'NO CONFIGURADA — el formulario devolverá 500'}`
  );
});
