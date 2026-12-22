import { ArrowRight } from 'lucide-react';
import { BRAND, HERO_IMAGE, createWhatsAppUrl } from '../data/siteData';

export default function HeroSection() {
  const planUrl = createWhatsAppUrl(
    'Hello NYN Events, I would like to plan my event. Let us discuss my vision and dates!'
  );

  return (
    <section id="home" className="hero" aria-label="Introduction">
      <div className="hero__bg">
        <img
          src={HERO_IMAGE}
          alt="Luxury candlelit ballroom reception dressed in midnight blue velvet, rose gold accents, and blush pink floral centerpieces"
          className="hero__image"
          fetchPriority="high"
        />
        <div className="hero__overlay" />
      </div>

      <div className="hero__frame" aria-hidden="true" />

      <div className="hero__content">
        <div className="hero__crest-row">
          <span className="hero__rule" aria-hidden="true" />
          <p className="hero__tagline">{BRAND.heroTagline}</p>
        </div>

        <h1 className="hero__title">YOU DREAM IT, WE DESIGN IT!</h1>

        <p className="hero__subtitle">
          Creating Beautiful Celebrations. Crafting Unforgettable Memories.
        </p>

        <div className="hero__actions">
          <a href="#services" className="btn btn--primary">
            Explore Our Services
            <ArrowRight size={15} strokeWidth={1.8} />
          </a>
          <a
            href={planUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--outline-light"
          >
            Plan Your Event
          </a>
        </div>
      </div>

      <a href="#about" className="hero__scroll" aria-label="Scroll to About Us">
        <span>Scroll</span>
        <span className="hero__scroll-line" aria-hidden="true" />
      </a>
    </section>
  );
}
