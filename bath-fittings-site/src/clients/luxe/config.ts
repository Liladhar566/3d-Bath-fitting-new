import type { ClientConfig } from '@/clients/types'

export const siteConfig = {
  id: 'luxe',
  brandName: 'Luxe Bath Studio',
  logo: {
    text: 'LUXE STUDIO',
  },
  tagline: 'Monolithic form for serene sanctuaries.',
  theme: {
    ivory: '#F4F1EC',
    charcoal: '#151921',
    charcoalSoft: '#252B36',
    metal: '#757B84',
    bronze: '#B88D56',
    line: '#DCD6CC',
  },
  currency: {
    locale: 'en-IN',
    code: 'INR',
  },
  hero: {
    eyebrow: 'ARCHITECTURAL SANCTUARIES',
    headlineLine1: 'SCULPTED IN',
    headlineLine2: 'QUIET BRASS',
    description:
      'Bespoke monolithic basins, precision mixers, and spa-grade showers for discerning residences.',
    stages: [
      {
        title: 'Form',
        text: 'Cast and CNC-milled silhouettes with seamless architectural joints.',
      },
      {
        title: 'Patina',
        text: 'Champagne brushed brass and obsidian PVD finishes built to age gracefully.',
      },
      {
        title: 'Serenity',
        text: 'Acoustic-damped aerators that turn water flow into calm stillness.',
      },
    ],
  },
  about: {
    heroStatement: 'Material Honesty, Quiet Luxury.',
    heroText:
      'Luxe Bath Studio collaborates with interior architects and boutique hospitality spaces to craft enduring fixtures in stone, brass, and tempered steel.',
    sections: [
      {
        title: 'Studio Ethos',
        text: 'Every Luxe Bath Studio fixture starts as a study in proportion and restraint. We eliminate visual clutter so raw material texture and water movement take centre stage in private retreats.',
        image: 'studio-ethos.jpg',
      },
      {
        title: 'Foundry & Milling',
        text: 'Our brassware is forged from solid billets and finished on five-axis centres before receiving hand-brushed satin textures by master metalworkers.',
        image: 'foundry-milling.jpg',
      },
      {
        title: 'Architectural Finishes',
        text: 'From Champagne Brushed Brass to Smoked Gunmetal, each finish is sealed through multi-stage vacuum deposition for unmatched resistance to humidity and mineral wear.',
        image: 'finishes.jpg',
      },
    ],
  },
  contact: {
    email: 'concierge@luxebathstudio.com',
    phone: '+91 98200 11223',
    whatsapp: '+91 98200 11223',
    address: '42 Kala Ghoda Arts Precinct, Fort, Mumbai, India',
    hours: [
      'Tuesday – Saturday: 11:00 AM – 7:30 PM',
      'Sunday: By Private Appointment',
      'Monday: Closed',
    ],
  },
  // googleFormUrl = the form's .../formResponse URL; fields = the entry.XXXXXXX ids
  enquiry: {
    googleFormUrl: '',
    fields: {
      name: '',
      phone: '',
      email: '',
      product: '',
      message: '',
    },
  },
  social: [
    { label: 'Instagram', url: 'https://instagram.com' },
    { label: 'LinkedIn', url: 'https://linkedin.com' },
  ],
} satisfies ClientConfig
