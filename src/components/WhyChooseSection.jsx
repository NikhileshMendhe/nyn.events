import { Compass, Eye, Heart, Palette, Sparkles } from 'lucide-react';
import { WHY_CHOOSE_ITEMS } from '../data/siteData';

const ICON_MAP = {
  sparkles: Sparkles,
  eye: Eye,
  palette: Palette,
  compass: Compass,
  heart: Heart,
};

export default function WhyChooseSection() {
  return (
    <section id="why-us" className="why-us" aria-labelledby="why-us-heading">
      <div className="container">
        <div className="why-us__header reveal">
          <div>
            <span className="eyebrow">Why Choose Us</span>
            <h2 id="why-us-heading" className="display-heading why-us__title">
              WHY MAKE NYN EVENTS YOUR CELEBRATION PARTNER?
            </h2>
          </div>
          <p className="why-us__intro">
            We bring aesthetic discipline, calm execution, and personal care to
            every gathering — creating spaces that feel timeless, cohesive, and
            effortlessly yours.
          </p>
        </div>

        <div className="why-us__grid reveal" style={{ '--reveal-delay': '100ms' }}>
          {WHY_CHOOSE_ITEMS.map((item) => {
            const Icon = ICON_MAP[item.icon] || Sparkles;
            return (
              <div key={item.id} className="why-us__item">
                <div className="why-us__top">
                  <span className="why-us__icon" aria-hidden="true">
                    <Icon size={18} strokeWidth={1.5} />
                  </span>
                  <span className="why-us__index" aria-hidden="true">
                    {item.index}
                  </span>
                </div>
                <h3 className="why-us__item-title">{item.title}</h3>
                <p className="why-us__item-desc">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
