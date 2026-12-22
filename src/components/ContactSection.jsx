import { useState } from 'react';
import { Instagram, MessageCircle, Phone, Send } from 'lucide-react';
import lightLogo from '../assets/nyn-logo-light.jpg';
import { BRAND, createWhatsAppUrl } from '../data/siteData';

const EVENT_OPTIONS = [
  'Wedding Planning',
  'Birthday Decorations',
  'Baby Shower',
  'Naming Ceremony',
  'Corporate Events',
  'Other Celebration',
];

export default function ContactSection() {
  const [form, setForm] = useState({
    name: '',
    eventType: 'Wedding Planning',
    eventDate: '',
    notes: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const parts = [
      `Hello NYN Events,`,
      form.name ? `My name is ${form.name.trim()}.` : '',
      `I am interested in your ${form.eventType} services.`,
      form.eventDate ? `Tentative event date: ${form.eventDate}.` : '',
      form.notes.trim() ? `Details: ${form.notes.trim()}` : '',
      `I would love to discuss my event.`,
    ].filter(Boolean);

    const url = createWhatsAppUrl(parts.join(' '));
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const directWaUrl = createWhatsAppUrl(
    'Hello NYN Events, I would like to connect with you about an upcoming celebration.'
  );

  return (
    <section id="contact" className="contact" aria-labelledby="contact-heading">
      <div className="container">
        <div className="contact__grid">
          <div className="reveal">
            <img
              src={lightLogo}
              alt="NYN Events Official Logo"
              className="contact__logo"
              loading="lazy"
            />
            <span className="eyebrow">Contact Us</span>
            <h2 id="contact-heading" className="contact__brand-name">
              NYN EVENTS
            </h2>
            <p className="contact__brand-tagline">AN AFFAIR TO REMEMBER!</p>

            <div className="contact__details">
              <a
                href={`tel:+91${BRAND.phoneDisplay}`}
                className="contact__row"
              >
                <span className="contact__row-icon" aria-hidden="true">
                  <Phone size={18} strokeWidth={1.6} />
                </span>
                <span>
                  <span className="contact__row-label">Contact Number</span>
                  <span className="contact__row-value">
                    {BRAND.phoneDisplay}
                  </span>
                </span>
              </a>

              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact__row"
              >
                <span className="contact__row-icon" aria-hidden="true">
                  <Instagram size={18} strokeWidth={1.6} />
                </span>
                <span>
                  <span className="contact__row-label">Instagram</span>
                  <span className="contact__row-value">
                    {BRAND.instagramHandle}
                  </span>
                </span>
              </a>
            </div>

            <a
              href={directWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--midnight"
            >
              <MessageCircle size={16} strokeWidth={1.8} />
              Connect on WhatsApp
            </a>
          </div>

          <div
            className="enquiry-card reveal"
            style={{ '--reveal-delay': '120ms' }}
          >
            <h3 className="enquiry-card__title">Share Your Event Vision</h3>
            <p className="enquiry-card__sub">
              Send a quick note below to open WhatsApp with your event details
              ready to go.
            </p>

            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="form-field">
                  <label htmlFor="enquiry-name">Your Name</label>
                  <input
                    id="enquiry-name"
                    name="name"
                    type="text"
                    placeholder="Enter your name"
                    value={form.name}
                    onChange={handleChange}
                    autoComplete="name"
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="enquiry-type">Event Type</label>
                  <select
                    id="enquiry-type"
                    name="eventType"
                    value={form.eventType}
                    onChange={handleChange}
                  >
                    {EVENT_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-field form-field--full">
                  <label htmlFor="enquiry-date">Preferred Date (Optional)</label>
                  <input
                    id="enquiry-date"
                    name="eventDate"
                    type="date"
                    value={form.eventDate}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-field form-field--full">
                  <label htmlFor="enquiry-notes">Tell Us About Your Event</label>
                  <textarea
                    id="enquiry-notes"
                    name="notes"
                    placeholder="Venue, theme ideas, guest vibe, or anything you have in mind..."
                    value={form.notes}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <button type="submit" className="btn btn--primary enquiry-card__submit">
                <Send size={15} strokeWidth={1.8} />
                Send Enquiry via WhatsApp
              </button>
              <p className="enquiry-card__hint">
                Opens WhatsApp chat directly with {BRAND.phoneFormatted}
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
