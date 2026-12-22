import heroBallroom from '../assets/hero-ballroom.jpg';
import aboutDetail from '../assets/about-detail.jpg';
import serviceWedding from '../assets/service-wedding.jpg';
import serviceBirthday from '../assets/service-birthday.jpg';
import serviceBabyshower from '../assets/service-babyshower.jpg';
import serviceCorporate from '../assets/service-corporate.jpg';
import galleryWeddingAisle from '../assets/gallery-wedding-aisle.jpg';
import galleryBirthdayTable from '../assets/gallery-birthday-table.jpg';
import galleryNamingCeremony from '../assets/gallery-naming-ceremony.jpg';
import galleryCorporateStage from '../assets/gallery-corporate-stage.jpg';

export const BRAND = {
  name: 'NYN Events',
  tagline: 'An Affair to Remember!',
  heroTagline: 'NYN EVENTS – AN AFFAIR TO REMEMBER!',
  phoneDisplay: '9096206031',
  phoneFormatted: '+91 90962 06031',
  whatsappNumber: '919096206031',
  instagramHandle: '@nyn.events',
  instagramUrl: 'https://www.instagram.com/nyn.events/',
};

export function createWhatsAppUrl(message) {
  const text = encodeURIComponent(
    message ||
      'Hello NYN Events, I would like to discuss planning my upcoming event.'
  );
  return `https://wa.me/${BRAND.whatsappNumber}?text=${text}`;
}

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Why Choose Us', href: '#why-us' },
  { label: 'Contact Us', href: '#contact' },
];

export const HERO_IMAGE = heroBallroom;
export const ABOUT_IMAGE = aboutDetail;

export const SERVICES = [
  {
    id: 'wedding-planning',
    number: '01',
    eyebrow: 'Bespoke Weddings',
    title: 'Wedding Planning',
    description:
      'Your wedding deserves nothing less than perfection. From beautiful themes and elegant decorations to seamless planning and coordination, we help turn your dream wedding into reality.',
    highlights: [
      'Wedding Theme Planning',
      'Venue Styling & Decoration',
      'Stage & Mandap Decoration',
      'Floral Arrangements',
      'Event Coordination',
    ],
    image: serviceWedding,
    imageAlt:
      'Luxury wedding stage and contemporary mandap setup with blush pink and ivory florals against midnight blue drapery',
    whatsappMessage:
      'Hello NYN Events, I am interested in your Wedding Planning services. I would like to discuss my event.',
    tone: 'pearl',
    reverse: false,
    caption: 'Stages, mandaps & floral architecture',
  },
  {
    id: 'birthday-decorations',
    number: '02',
    eyebrow: 'Milestone Celebrations',
    title: 'Birthday Decorations',
    description:
      'Make every birthday a celebration to remember with creative themes, stunning balloon arrangements and customized decorative setups designed especially for your special day.',
    highlights: [
      'Customized Birthday Themes',
      'Balloon Decorations',
      'Creative Backdrops',
      'Themed Decoration Setups',
      'Personalized Decorative Details',
    ],
    image: serviceBirthday,
    imageAlt:
      'Refined birthday décor installation with pearl white arch panels, midnight blue fluted accent, and blush and rose gold balloon styling',
    whatsappMessage:
      'Hello NYN Events, I am interested in your Birthday Decorations services. I would like to discuss my event.',
    tone: 'blush-soft',
    reverse: true,
    caption: 'Bespoke backdrops & sculptural balloons',
  },
  {
    id: 'baby-showers',
    number: '03',
    eyebrow: 'Precious Beginnings',
    title: 'Baby Showers & Naming Ceremony',
    description:
      'Celebrate beautiful beginnings with thoughtfully designed baby showers and naming ceremonies. We create elegant, memorable setups that make every special moment even more beautiful.',
    highlights: [
      'Baby Shower Themes',
      'Floral Decorations',
      'Customized Backdrops',
      'Naming Ceremony Setups',
      'Personalized Event Décor',
    ],
    image: serviceBabyshower,
    imageAlt:
      'Airy luxury baby shower lounge with pearl white and blush pink draped canopy, delicate floral clouds, and rose gold accents',
    whatsappMessage:
      'Hello NYN Events, I am interested in your Baby Showers & Naming Ceremony services. I would like to discuss my event.',
    tone: 'pearl',
    reverse: false,
    caption: 'Soft palettes & heartfelt welcome styling',
  },
  {
    id: 'corporate-events',
    number: '04',
    eyebrow: 'Refined Hospitality',
    title: 'Corporate Events',
    description:
      'Make your corporate occasions stand out with professional event planning, sophisticated venue styling and seamless coordination.',
    highlights: [
      'Corporate Event Planning',
      'Professional Venue Styling',
      'Stage & Event Decoration',
      'Corporate Celebrations',
      'Event Coordination',
    ],
    image: serviceCorporate,
    imageAlt:
      'Sophisticated corporate gala banquet hall dressed in midnight blue velvet linens, rose gold chargers, and sculptural white orchid centerpieces',
    whatsappMessage:
      'Hello NYN Events, I am interested in your Corporate Events services. I would like to discuss my event.',
    tone: 'midnight',
    reverse: true,
    caption: 'Galas, conferences & executive styling',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    id: 'concepts',
    index: '01',
    title: 'Creative & Customized Concepts',
    description:
      'Every celebration begins with your story. We translate your vision into original themes, harmonious palettes, and thoughtfully curated décor concepts.',
    icon: 'sparkles',
  },
  {
    id: 'detail',
    index: '02',
    title: 'Attention to Every Detail',
    description:
      'From the texture of a table linen to the placement of every floral stem and candle, we care deeply about the subtle touches that elevate an occasion.',
    icon: 'eye',
  },
  {
    id: 'styling',
    index: '03',
    title: 'Beautiful Event Styling',
    description:
      'Balanced proportions, refined materials, and cohesive lighting come together to craft photogenic spaces that feel effortless and timeless.',
    icon: 'palette',
  },
  {
    id: 'coordination',
    index: '04',
    title: 'Professional Coordination',
    description:
      'Calm, structured planning and on-site orchestration keep timelines aligned so you can stay completely present with the people who matter most.',
    icon: 'compass',
  },
  {
    id: 'memories',
    index: '05',
    title: 'Memorable Experiences',
    description:
      'We design atmospheres meant to linger long after the last toast — celebrations that feel deeply personal to you and unforgettable for your guests.',
    icon: 'heart',
  },
];

export const GALLERY_CATEGORIES = [
  'All',
  'Weddings',
  'Birthdays',
  'Baby Showers',
  'Naming Ceremonies',
  'Corporate',
];

export const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    title: 'Candlelit Midnight Ballroom',
    category: 'Weddings',
    subtitle: 'Reception Tablescape Concept',
    image: heroBallroom,
    aspect: 'wide',
  },
  {
    id: 'gal-2',
    title: 'Floral Ceremony Aisle',
    category: 'Weddings',
    subtitle: 'Aisle & Floral Pillar Concept',
    image: galleryWeddingAisle,
    aspect: 'tall',
  },
  {
    id: 'gal-3',
    title: 'Sculpted Pastel Arch',
    category: 'Birthdays',
    subtitle: 'Backdrop & Balloon Styling Concept',
    image: serviceBirthday,
    aspect: 'standard',
  },
  {
    id: 'gal-4',
    title: 'Blush & Pearl Canopy Lounge',
    category: 'Baby Showers',
    subtitle: 'Baby Shower Lounge Concept',
    image: serviceBabyshower,
    aspect: 'standard',
  },
  {
    id: 'gal-5',
    title: 'Heirloom Palna Décor',
    category: 'Naming Ceremonies',
    subtitle: 'Traditional-Modern Cradle Concept',
    image: galleryNamingCeremony,
    aspect: 'square',
  },
  {
    id: 'gal-6',
    title: 'Intimate Taper Candle Soirée',
    category: 'Birthdays',
    subtitle: 'Private Dinner Table Concept',
    image: galleryBirthdayTable,
    aspect: 'tall',
  },
  {
    id: 'gal-7',
    title: 'Gilded Stage & Mandap',
    category: 'Weddings',
    subtitle: 'Floral Archway Stage Concept',
    image: serviceWedding,
    aspect: 'standard',
  },
  {
    id: 'gal-8',
    title: 'Executive Velvet Banquet',
    category: 'Corporate',
    subtitle: 'Corporate Gala Styling Concept',
    image: serviceCorporate,
    aspect: 'standard',
  },
  {
    id: 'gal-9',
    title: 'Modern Keynote Stage',
    category: 'Corporate',
    subtitle: 'Stage & Lounge Concept',
    image: galleryCorporateStage,
    aspect: 'wide',
  },
  {
    id: 'gal-10',
    title: 'Bespoke Table Stationery',
    category: 'Weddings',
    subtitle: 'Place Setting Detail Concept',
    image: aboutDetail,
    aspect: 'tall',
  },
];
