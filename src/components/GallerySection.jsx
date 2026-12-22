import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, MessageCircle, X } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  createWhatsAppUrl,
} from '../data/siteData';

export default function GallerySection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedIndex, setSelectedIndex] = useState(null);

  const visibleItems =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const activeItem =
    selectedIndex !== null ? visibleItems[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev + 1) % visibleItems.length);
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex(
          (prev) => (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [selectedIndex, visibleItems.length]);

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    setSelectedIndex(null);
  };

  return (
    <section id="gallery" className="gallery" aria-labelledby="gallery-heading">
      <div className="container">
        <div className="gallery__header reveal">
          <span className="eyebrow eyebrow--center">Our Gallery</span>
          <h2 id="gallery-heading" className="display-heading gallery__title">
            Styling Lookbook &amp; Décor Inspiration
          </h2>
          <p className="gallery__subtitle">
            Explore curated styling directions across wedding decorations,
            birthday setups, baby showers, naming ceremonies, and corporate
            galas — ready to be customized to your venue and palette.
          </p>
          <p className="gallery__note">
            Visual inspiration concepts for planning discussions · Actual event
            portfolio available on Instagram
          </p>
        </div>

        <div
          className="gallery__filters reveal"
          role="tablist"
          aria-label="Filter gallery by event category"
        >
          {GALLERY_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              className={`gallery__filter ${
                activeCategory === category ? 'is-active' : ''
              }`}
              onClick={() => handleCategoryChange(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="gallery__masonry reveal" style={{ '--reveal-delay': '80ms' }}>
          {visibleItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className={`gallery__card gallery__card--${item.aspect}`}
              onClick={() => setSelectedIndex(idx)}
              aria-label={`View ${item.title} — ${item.category}`}
            >
              <img src={item.image} alt={`${item.title} (${item.category})`} loading="lazy" />
              <div className="gallery__card-overlay">
                <span className="gallery__card-cat">{item.category}</span>
                <span className="gallery__card-title">{item.title}</span>
                <span className="gallery__card-sub">{item.subtitle}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {activeItem && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="lightbox__dialog"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="lightbox__close"
              aria-label="Close image preview"
              onClick={() => setSelectedIndex(null)}
            >
              <X size={20} strokeWidth={1.6} />
            </button>

            <div className="lightbox__media">
              <img src={activeItem.image} alt={activeItem.title} />
            </div>

            <div className="lightbox__info">
              <div>
                <span className="eyebrow">{activeItem.category}</span>
                <h3 id="lightbox-title" className="lightbox__title">
                  {activeItem.title}
                </h3>
                <p className="lightbox__sub">{activeItem.subtitle}</p>
                <p className="lightbox__disclaimer">
                  Curated styling concept shown for inspiration. Tell us what
                  you love about this mood and NYN Events will design a bespoke
                  setup tailored to your celebration.
                </p>

                <a
                  href={createWhatsAppUrl(
                    `Hello NYN Events, I love the "${activeItem.title}" (${activeItem.category}) styling concept and would like to discuss something similar for my event.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary"
                >
                  <MessageCircle size={16} strokeWidth={1.8} />
                  Discuss This Look
                </a>
              </div>

              <div className="lightbox__controls">
                <button
                  type="button"
                  className="lightbox__icon-btn"
                  aria-label="Previous image"
                  onClick={() =>
                    setSelectedIndex(
                      (prev) =>
                        (prev - 1 + visibleItems.length) % visibleItems.length
                    )
                  }
                >
                  <ChevronLeft size={18} strokeWidth={1.6} />
                </button>
                <button
                  type="button"
                  className="lightbox__icon-btn"
                  aria-label="Next image"
                  onClick={() =>
                    setSelectedIndex((prev) => (prev + 1) % visibleItems.length)
                  }
                >
                  <ChevronRight size={18} strokeWidth={1.6} />
                </button>
                <span
                  style={{
                    marginLeft: 'auto',
                    fontSize: '0.75rem',
                    letterSpacing: '0.16em',
                    color: 'rgba(249, 246, 240, 0.72)',
                  }}
                >
                  {selectedIndex + 1} / {visibleItems.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
