import { Link } from 'react-router-dom';
import './Layout.css';

const LOGO = '/images/PLANET-TIRE-REUSE-LLC-200-x-200-px.png';

export default function Layout({ children }) {
  return (
    <>
      <a className="ptr-skip-link" href="#content">
        Skip to content
      </a>
      <header className="ptr-header" role="banner">
        <div className="ptr-header__inner">
          <div className="ptr-header__brand">
            <Link to="/">
              <img src={LOGO} width={200} height={200} alt="Planet Tire Reuse" className="ptr-header__logo" />
            </Link>
          </div>
          <div className="ptr-header__actions">
            <a className="ptr-header__cta elementor-like-btn" href="/#contact">
              Contact
            </a>
          </div>
        </div>
      </header>
      <div id="content" className="ptr-site-content">
        {children}
      </div>
      <footer className="ptr-footer" role="contentinfo">
        <div className="ptr-footer__top">
          <div className="ptr-footer__inner">
            <div className="ptr-footer__col">
              <img src={LOGO} width={200} height={200} alt="" className="ptr-footer__logo" />
              <p className="ptr-footer__text">
                Join us on our mission to redefine tire recycling, promote environmental stewardship, and pave the way
                towards a greener, more sustainable future for all. Planet Tire Reuse LLC – Where Sustainability Drives
                Innovation.
              </p>
            </div>
            <div className="ptr-footer__col ptr-footer__col--spacer" aria-hidden="true" />
          </div>
        </div>
        <div className="ptr-footer__bottom">
          <div className="ptr-footer__inner ptr-footer__inner--center">
            <p>Powered by Q Ceos NM</p>
          </div>
        </div>
      </footer>
    </>
  );
}
