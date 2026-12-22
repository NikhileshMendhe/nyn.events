import { MessageCircle } from 'lucide-react';
import { createWhatsAppUrl } from '../data/siteData';

export default function CtaSection() {
  const ctaUrl = createWhatsAppUrl(
    'Hello NYN Events, I have an event in mind and would love to bring my vision to life with your team!'
  );

  return (
    <section className="cta-band" aria-labelledby="cta-heading">
      <div className="cta-band__border" aria-hidden="true" />
      <div className="cta-band__content reveal">
        <span className="eyebrow eyebrow--center" style={{ color: 'var(--blush)' }}>
          Begin Planning
        </span>
        <h2 id="cta-heading" className="cta-band__title">
          LET&apos;S MAKE YOUR NEXT CELEBRATION UNFORGETTABLE!
        </h2>
        <p className="cta-band__subtitle">
          Have an event in mind? Let&apos;s bring your vision to life.
        </p>
        <a
          href={ctaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn--primary"
        >
          <MessageCircle size={17} strokeWidth={1.8} />
          CHAT WITH US ON WHATSAPP
        </a>
      </div>
    </section>
  );
}
