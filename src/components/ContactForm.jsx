import { useState } from 'react';

export default function ContactForm() {
  const [status, setStatus] = useState('');
  const [sending, setSending] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const hp = form.elements.hp?.value;
    if (hp) {
      setStatus('Message could not be sent.');
      return;
    }

    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const subject = form.elements.subject.value.trim();
    const message = form.elements.message.value.trim();

    setSending(true);
    setStatus('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, subject, message }),
      });
      const text = await res.text();
      let data = {};
      try {
        data = text ? JSON.parse(text) : {};
      } catch {
        /* proxy/HTML error page */
      }
      if (!res.ok || !data.ok) {
        setStatus(
          data.error ||
            (res.status >= 500
              ? `Server error (${res.status}). If the API key is set, run: npm run dev (not solo "vite") and check the terminal.`
              : 'Could not send your message. Please try again later.')
        );
        return;
      }
      setStatus('Thank you. Your message has been sent.');
      form.reset();
    } catch {
      setStatus('Could not send your message. Check your connection and try again.');
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="wpforms-container wpforms-container-full" id="wpforms-react">
      <form className="wpforms-form" onSubmit={handleSubmit} noValidate>
        <noscript>
          <div className="wpforms-error-noscript">Please enable JavaScript in your browser to complete this form.</div>
        </noscript>
        <div className="wpforms-field-container">
          <div className="wpforms-field wpforms-field-name">
            <label className="wpforms-field-label" htmlFor="ptr-name">
              Your Name <span className="wpforms-required-label">*</span>
            </label>
            <input type="text" id="ptr-name" name="name" className="wpforms-field-large" required autoComplete="name" />
          </div>
          <div className="wpforms-field wpforms-field-email">
            <label className="wpforms-field-label" htmlFor="ptr-email">
              Email <span className="wpforms-required-label">*</span>
            </label>
            <input
              type="email"
              id="ptr-email"
              name="email"
              className="wpforms-field-large"
              required
              autoComplete="email"
              spellCheck="false"
            />
          </div>
          <div className="wpforms-field wpforms-field-text">
            <label className="wpforms-field-label" htmlFor="ptr-subject">
              Subject <span className="wpforms-required-label">*</span>
            </label>
            <input type="text" id="ptr-subject" name="subject" className="wpforms-field-large" required autoComplete="off" />
          </div>
          <div className="wpforms-field wpforms-field-textarea">
            <label className="wpforms-field-label" htmlFor="ptr-message">
              Your Message <span className="wpforms-required-label">*</span>
            </label>
            <textarea id="ptr-message" name="message" className="wpforms-field-large" required rows={6} />
          </div>
        </div>
        <div className="wpforms-field wpforms-field-hp" aria-hidden="true">
          <label className="wpforms-field-label" htmlFor="ptr-hp">
            Website
          </label>
          <input type="text" id="ptr-hp" name="hp" tabIndex={-1} autoComplete="off" />
        </div>
        <div className="wpforms-submit-container">
          <button type="submit" name="submit" className="wpforms-submit" value="wpforms-submit" disabled={sending}>
            {sending ? 'Sending…' : 'Send Message'}
          </button>
        </div>
        {status ? (
          <p className="ptr-form-status" role="status">
            {status}
          </p>
        ) : null}
      </form>
    </div>
  );
}
