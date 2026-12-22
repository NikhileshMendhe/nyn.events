import { MessageCircle } from 'lucide-react';
import { SERVICES, createWhatsAppUrl } from '../data/siteData';

export default function ServicesSection() {
  return (
    <section id="services" aria-labelledby="services-heading">
      <div className="services-header">
        <div className="container reveal">
          <span className="eyebrow eyebrow--center">Our Services</span>
          <h2 id="services-heading" className="display-heading services-header__title">
            Signature Celebrations, Thoughtfully Crafted
          </h2>
          <p className="services-header__desc">
            Every occasion carries its own rhythm, palette, and story. Explore
            our four dedicated event verticals — each tailored completely to
            your vision.
          </p>

          <nav className="services-nav" aria-label="Jump to service">
            {SERVICES.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="services-nav__link"
              >
                {service.number}. {service.title}
              </a>
            ))}
          </nav>
        </div>
      </div>

      {SERVICES.map((service) => {
        const isMidnight = service.tone === 'midnight';
        const enquiryUrl = createWhatsAppUrl(service.whatsappMessage);

        return (
          <article
            key={service.id}
            id={service.id}
            className={`service-band service-band--${service.tone} ${
              service.reverse ? 'service-band--reverse' : ''
            }`}
          >
            <div className="container">
              <div className="service-band__grid">
                <div className="service-band__media reveal">
                  <div className="service-band__frame">
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      loading="lazy"
                    />
                  </div>
                  <div className="service-band__caption">
                    <span>{service.caption}</span>
                    <span>No. {service.number}</span>
                  </div>
                </div>

                <div
                  className="service-band__body reveal"
                  style={{ '--reveal-delay': '120ms' }}
                >
                  <p className="service-band__index" aria-hidden="true">
                    {service.number}
                  </p>
                  <span className="eyebrow">{service.eyebrow}</span>
                  <h3 className="service-band__title">{service.title}</h3>
                  <p className="service-band__desc">{service.description}</p>

                  <ul className="service-band__list">
                    {service.highlights.map((item) => (
                      <li key={item} className="service-band__list-item">
                        <span
                          className="service-band__diamond"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={enquiryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`btn ${
                      isMidnight ? 'btn--primary' : 'btn--midnight'
                    }`}
                  >
                    <MessageCircle size={16} strokeWidth={1.8} />
                    Enquire on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </section>
  );
}
