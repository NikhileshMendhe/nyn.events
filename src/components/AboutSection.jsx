import lightLogo from '../assets/nyn-logo-light.jpg';
import { ABOUT_IMAGE, createWhatsAppUrl } from '../data/siteData';

export default function AboutSection() {
  const consultUrl = createWhatsAppUrl(
    'Hello NYN Events, I would love to learn more about your event planning and styling approach.'
  );

  return (
    <>
      <div className="brand-ribbon" aria-hidden="true">
        <div className="brand-ribbon__inner">
          <span className="brand-ribbon__item">
            Weddings <span className="brand-ribbon__dot" />
          </span>
          <span className="brand-ribbon__item">
            Milestone Birthdays <span className="brand-ribbon__dot" />
          </span>
          <span className="brand-ribbon__item">
            Baby Showers &amp; Naming Ceremonies{' '}
            <span className="brand-ribbon__dot" />
          </span>
          <span className="brand-ribbon__item">Corporate Events</span>
        </div>
      </div>

      <section id="about" className="about">
        <div className="container">
          <div className="about__grid">
            <div className="about__visual reveal">
              <div className="about__offset-border" aria-hidden="true" />
              <div className="about__image-frame">
                <img
                  src={ABOUT_IMAGE}
                  alt="Editorial close-up of a luxury place setting with midnight blue linen, pearl porcelain, rose gold cutlery, blush silk ribbon, and garden roses"
                  loading="lazy"
                />
              </div>
              <div className="about__seal" aria-hidden="true">
                <img src={lightLogo} alt="" />
              </div>
            </div>

            <div className="about__content reveal" style={{ '--reveal-delay': '120ms' }}>
              <span className="eyebrow">About NYN Events</span>

              <h2 className="display-heading about__title">
                WE TURN YOUR DREAMS INTO CELEBRATIONS
              </h2>

              <p className="about__lead">
                An affair to remember — thoughtfully imagined, exquisitely
                styled, and orchestrated with quiet precision.
              </p>

              <p className="about__text">
                At NYN Events, we believe every celebration deserves to be
                extraordinary. From intimate gatherings to grand celebrations,
                we bring creativity, thoughtful planning and attention to every
                detail to make your special occasions truly memorable.
              </p>

              <div className="about__pillars">
                <div>
                  <p className="about__pillar-label">Bespoke</p>
                  <p className="about__pillar-sub">Curated Concepts</p>
                </div>
                <div>
                  <p className="about__pillar-label">Refined</p>
                  <p className="about__pillar-sub">Event Styling</p>
                </div>
                <div>
                  <p className="about__pillar-label">Seamless</p>
                  <p className="about__pillar-sub">Coordination</p>
                </div>
              </div>

              <a
                href={consultUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--midnight"
              >
                Start a Conversation
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
