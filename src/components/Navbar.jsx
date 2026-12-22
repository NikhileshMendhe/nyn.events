import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import darkLogo from '../assets/nyn-logo-dark.png';
import lightLogo from '../assets/nyn-logo-light.jpg';
import { BRAND, NAV_LINKS, createWhatsAppUrl } from '../data/siteData';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('#home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48);

      const sections = NAV_LINKS.map((link) =>
        document.querySelector(link.href)
      ).filter(Boolean);

      const scrollPos = window.scrollY + 140;
      for (let i = sections.length - 1; i >= 0; i -= 1) {
        if (sections[i].offsetTop <= scrollPos) {
          setActiveHref(`#${sections[i].id}`);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const planEventUrl = createWhatsAppUrl(
    'Hello NYN Events, I would like to plan an upcoming event and discuss your services.'
  );

  return (
    <>
      <header className={`navbar ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="navbar__inner">
          <a
            href="#home"
            className="navbar__brand"
            aria-label={`${BRAND.name} — Home`}
          >
            <span className="navbar__logo-wrap">
              {scrolled ? (
                <img
                  src={lightLogo}
                  alt="NYN Events Logo"
                  className="navbar__logo navbar__logo--light"
                />
              ) : (
                <img
                  src={darkLogo}
                  alt="NYN Events Crest Logo"
                  className="navbar__logo"
                />
              )}
            </span>
          </a>

          <nav aria-label="Primary navigation">
            <ul className="navbar__links">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`navbar__link ${
                      activeHref === link.href ? 'is-active' : ''
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a
            href={planEventUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn navbar__cta"
          >
            Plan Your Event
          </a>

          <button
            type="button"
            className="navbar__toggle"
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={26} strokeWidth={1.6} />
          </button>
        </div>
      </header>

      <div
        className={`mobile-drawer ${menuOpen ? 'is-open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <div
          className="mobile-drawer__backdrop"
          onClick={() => setMenuOpen(false)}
        />
        <aside className="mobile-drawer__panel" aria-label="Mobile menu">
          <div>
            <div className="mobile-drawer__head">
              <img
                src={darkLogo}
                alt="NYN Events"
                style={{ height: 56, width: 'auto', objectFit: 'contain' }}
              />
              <button
                type="button"
                className="mobile-drawer__close"
                aria-label="Close navigation menu"
                onClick={() => setMenuOpen(false)}
              >
                <X size={26} strokeWidth={1.6} />
              </button>
            </div>

            <ul className="mobile-drawer__nav">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="mobile-drawer__link"
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="mobile-drawer__footer">
            <a
              href={planEventUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary"
              onClick={() => setMenuOpen(false)}
            >
              Plan Your Event
            </a>
            <div className="mobile-drawer__meta">
              <a href={`tel:+91${BRAND.phoneDisplay}`}>
                Call: {BRAND.phoneFormatted}
              </a>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram: {BRAND.instagramHandle}
              </a>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
