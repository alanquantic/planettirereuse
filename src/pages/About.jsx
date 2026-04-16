import { Link } from 'react-router-dom';
import './About.css';

export default function About() {
  return (
    <>
      <header className="about-hero">
        <div className="about-hero__inner">
          <p className="about-hero__label">About Us</p>
          <h1>Finding a permanent solution is our ultimate goal</h1>
          <p className="about-hero__subtitle">
            High quality tactical solutions for tire collection, processing, and sustainable reuse.
          </p>
        </div>
      </header>

      <div className="about-body">
        <div className="about-body__inner">
          <p className="about-body__lead">
            Since 1995, our team has focused on understanding the needs of the industry and
            delivering reliable programs for collection, export, and recycling of end-of-life
            tires—supporting compliance, logistics, and environmental outcomes.
          </p>
          <p>
            Planet Tire Reuse LLC partners with operators worldwide to move scrap tires into
            regulated processing streams, reduce landfill reliance, and return material value
            through recycling and engineered end products.
          </p>

          <div className="stats" aria-label="Highlights">
            <div className="stat">
              <span className="stat__value">Global</span>
              <span className="stat__label">Export &amp; logistics</span>
            </div>
            <div className="stat">
              <span className="stat__value">30+</span>
              <span className="stat__label">Years of experience</span>
            </div>
            <div className="stat">
              <span className="stat__value">Circular</span>
              <span className="stat__label">Recycling focus</span>
            </div>
          </div>

          <p>
            Quality comes first: we pay attention to operational detail—from sourcing and
            consolidation through processing specifications—so clients get consistent outcomes and
            transparent handling of materials.
          </p>

          <div className="two-col">
            <div>
              <h3>Innovative solutions</h3>
              <p>
                We design workflows around your volumes, regulations, and markets, combining
                collection networks with processing options that fit your sustainability targets.
              </p>
            </div>
            <div>
              <h3>Quality unsurpassed</h3>
              <p>
                Documentation, chain-of-custody discipline, and clear communication help partners
                trust that tires are managed responsibly from pickup to final disposition.
              </p>
            </div>
          </div>

          <div className="about-cta">
            <h2>Need help with industrial tire solutions?</h2>
            <p>We are experts in collection, export, and recycling strategy—tell us about your project.</p>
            <Link to="/#contact">Contact us</Link>
          </div>
        </div>
      </div>
    </>
  );
}
