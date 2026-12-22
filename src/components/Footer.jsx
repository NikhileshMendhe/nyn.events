import { Instagram, MessageCircle, Phone } from 'lucide-react';
import darkLogo from '../assets/nyn-logo-dark.png';
import {
  BRAND,
  NAV_LINKS,
  SERVICES,
  createWhatsAppUrl,
} from '../data/siteData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <img
              src={darkLogo}
              alt="NYN Events — An Affair to Remember"
              className="footer__logo"
              loading="lazy"
            />
            <p className="footer__about">
              NYN Events crafts bespoke weddings, milestone birthdays, baby
              showers, naming ceremonies, and corporate celebrations designed to
              be remembered.
            </p>
          </div>

          <div>
            <h3 className="footer__heading">Navigation</h3>
            <ul className="footer__list">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="footer__link">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer__heading">Our Services</h3>
            <ul className="footer__list">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a href={`#${service.id}`} className="footer__link">
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer__heading">Get in Touch</h3>
            <ul className="footer__list">
              <li>
                <a
                  href={`tel:+91${BRAND.phoneDisplay}`}
                  className="footer__link"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}
                >
                  <Phone size={14} strokeWidth={1.6} />
                  {BRAND.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={createWhatsAppUrl(
                    'Hello NYN Events, I would like to discuss my upcoming event.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__link"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}
                >
                  <MessageCircle size={14} strokeWidth={1.6} />
                  WhatsApp Enquiry
                </a>
              </li>
              <li>
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__link"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}
                >
                  <Instagram size={14} strokeWidth={1.6} />
                  {BRAND.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            © {year} {BRAND.name}. All rights reserved.
          </p>
          <p className="accent-italic" style={{ color: 'var(--blush)', fontSize: '0.96rem' }}>
            {BRAND.heroTagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
