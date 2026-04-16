import ContactForm from '../components/ContactForm.jsx';
import './Home.css';

const IMG = {
  heroBg: '/images/1.png',
  servicesBg: '/images/2.png',
  sus1: '/images/1-1.png',
  sus2: '/images/3.png',
  contactBand: '/images/WhatsApp-Image-2024-07-07-at-18.58.04.jpeg',
};

export default function Home() {
  return (
    <>
      <section className="ptr-hero" id="top" aria-label="Intro">
        <div className="ptr-hero__inner">
          <h1 className="ptr-hero__title">
            <span className="ptr-hero__title-line">Planet Tire Reuse</span>
            <span className="ptr-hero__title-line">LLC: Tire Recycling</span>
            <span className="ptr-hero__title-line">Redefined</span>
          </h1>
          <h3 className="ptr-hero__subtitle">
            Welcome to Planet Tire Reuse LLC, your go-to global tire recycling partner committed to efficiently exporting
            and processing waste tires for a sustainable future.
          </h3>
          <div className="ptr-hero__icon-wrap">
            <a href="#about" className="ptr-hero__scroll" aria-label="Scroll to About Us">
              <svg className="ptr-hero__icon" viewBox="0 0 256 512" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M168 345.941V44c0-6.627-5.373-12-12-12h-56c-6.627 0-12 5.373-12 12v301.941H41.941c-21.382 0-32.09 25.851-16.971 40.971l86.059 86.059c9.373 9.373 24.569 9.373 33.941 0l86.059-86.059c15.119-15.119 4.411-40.971-16.971-40.971H168z"
                />
              </svg>
            </a>
          </div>
        </div>
      </section>

      <section className="ptr-about" id="about">
        <div className="ptr-about__inner">
          <h2 className="ptr-about__title">About Us</h2>
          <div className="ptr-about__text">
            <p>
              <span style={{ fontWeight: 400 }}>
                At Planet Tire Reuse LLC, we are industry pioneers dedicated to revolutionizing tire recycling practices
                and making a positive environmental impact by repurposing waste tires sustainably. With a passion for
                innovation and sustainability, we aim to lead the way in transforming the tire industry.
              </span>
            </p>
          </div>
        </div>
      </section>

      <section className="ptr-services" aria-labelledby="ptr-services-heading">
        <div className="ptr-services__row">
          <div className="ptr-services__spacer" aria-hidden="true" />
          <div className="ptr-services__content">
            <h2 id="ptr-services-heading" className="ptr-services__title">
              Services
            </h2>
            <div className="ptr-divider ptr-divider--light" />
            <h4 className="ptr-services__h4 ptr-services__h4--a">Tire Collection, Processing and Export</h4>
            <div className="ptr-services__body">
              <p>
                <span style={{ fontWeight: 400 }}>
                  We specialize in the efficient collection and global export and processing of waste tires, ensuring
                  responsible disposal and adherence to eco-friendly recycling practices.
                </span>
              </p>
            </div>
            <div className="ptr-divider ptr-divider--light" />
            <h4 className="ptr-services__h4 ptr-services__h4--b">Tire Processing and Recycling</h4>
            <div className="ptr-services__body">
              <p>
                <span style={{ fontWeight: 400 }}>
                  Our state-of-the-art facilities are designed to process waste tires meticulously, producing a range of
                  eco-friendly products and materials, supporting a circular economy.
                </span>
              </p>
            </div>
            <div className="ptr-divider ptr-divider--light" />
            <h4 className="ptr-services__h4 ptr-services__h4--c">Consultation Services</h4>
            <div className="ptr-services__body">
              <p>
                <span style={{ fontWeight: 400 }}>
                  Empowering businesses and organizations with expert consultation on optimized tire recycling strategies to
                  enhance sustainability and environmental stewardship.
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="ptr-sustain" aria-labelledby="ptr-sustain-heading">
        <div className="ptr-sustain__inner">
          <h2 id="ptr-sustain-heading" className="ptr-sustain__title">
            Sustainability Initiatives
          </h2>
          <div className="ptr-sustain__grid">
            <div className="ptr-sustain__col">
              <img src={IMG.sus1} width={300} height={500} alt="" className="ptr-sustain__img" />
              <h4 className="ptr-sustain__h4">
                <a href="#top">Circular Economy Approach</a>
              </h4>
              <div className="ptr-sustain__text">
                <p>
                  <span style={{ fontWeight: 400 }}>
                    Embracing a circular economy model, we promote tire reuse, minimizing waste generation and reducing the
                    environmental footprint of tire disposal.
                  </span>
                </p>
              </div>
            </div>
            <div className="ptr-sustain__col">
              <img src={IMG.sus2} width={300} height={500} alt="" className="ptr-sustain__img" />
              <h4 className="ptr-sustain__h4">
                <a href="#top">Green Technologies</a>
              </h4>
              <div className="ptr-sustain__text">
                <p>
                  <span style={{ fontWeight: 400 }}>
                    Harnessing cutting-edge green technologies, we drive tire recycling efficiency to new heights, ensuring
                    minimal environmental impact and maximum resource utilization.
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="ptr-contact-band" role="presentation" style={{ backgroundImage: `url(${IMG.contactBand})` }} />

      <section className="ptr-contact" id="contact">
        <div className="ptr-contact__inner">
          <div className="ptr-contact__text-col">
            <h2 className="ptr-contact__title">Contact Us</h2>
            <div className="ptr-contact__blurb">
              <p>
                <span style={{ fontWeight: 400 }}>
                  For inquiries, partnerships, or to explore our innovative tire recycling solutions, connect with us at{' '}
                  <a href="mailto:contact@planettirereuse.com">contact@planettirereuse.com</a>. Let&apos;s collaborate to
                  transform waste tires into valuable resources and set new standards for sustainable tire recycling
                  practices on a global scale.
                </span>
              </p>
            </div>
          </div>
          <div className="ptr-contact__form-col">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
