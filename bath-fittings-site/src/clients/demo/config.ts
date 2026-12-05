import type { ClientConfig } from '@/clients/types'

export const siteConfig = {
  id: 'demo',
  brandName: 'Aurelia Baths',
  logo: {
    text: 'AURELIA',
  },
  tagline: 'Crafted for modern living.',
  currency: {
    locale: 'en-IN',
    code: 'INR',
  },
  hero: {
    eyebrow: 'CRAFTED FOR MODERN LIVING',
    headlineLine1: 'THE ART OF',
    headlineLine2: 'EVERYDAY WATER',
    description: 'Precision-engineered bath fittings designed for the modern home.',
    stages: [
      {
        title: 'Precision',
        text: 'Every contour machined to tolerances measured in microns.',
      },
      {
        title: 'Finish',
        text: 'Multi-layer PVD coating for a mirror surface that endures.',
      },
      {
        title: 'Flow',
        text: 'Engineered waterways for whisper-quiet, consistent delivery.',
      },
    ],
  },
  about: {
    heroStatement: 'Precision, Purpose, Permanence.',
    heroText:
      'We design and manufacture architectural bathroom fittings that balance elemental simplicity with uncompromising engineering — objects made to endure, built to inspire calm.',
    sections: [
      {
        title: 'Our Story',
        text: 'Founded on the belief that everyday rituals deserve extraordinary objects, Aurelia Baths began as a small studio exploring the intersection of engineering precision and organic material beauty. What started as a single basin mixer prototype has grown into a complete architectural tapware collection trusted by designers and homeowners across the country.',
        image: 'placeholder-1.jpg',
      },
      {
        title: 'Craftsmanship',
        text: 'Every piece is machined from solid billets of brass and stainless steel — never hollow stampings. Our artisans hand-finish each surface through a sequence of abrasive, polishing, and protective coating stages that can take up to forty-eight hours per unit. The result is a tactile weight and warmth that mass production cannot replicate.',
        image: 'placeholder-2.jpg',
      },
      {
        title: 'Materials & Technology',
        text: 'We source certified lead-free brass, 304-grade stainless steel, and advanced ceramic disc cartridges rated for 500,000 open-close cycles. Finishes are applied using physical vapour deposition (PVD) for scratch and corrosion resistance that far exceeds conventional electroplating, ensuring decades of daily use without degradation.',
        image: 'placeholder-3.jpg',
      },
      {
        title: 'Brand Values',
        text: 'Simplicity over ornamentation. Durability over disposability. Silence over noise. These principles guide every design decision — from the geometry of a spout profile to the damping curve of a lever. We believe the best fittings are the ones you stop noticing, because they simply work, beautifully, every single day.',
        image: 'placeholder-4.jpg',
      },
    ],
  },
  contact: {
    email: 'hello@aureliabaths.com',
    phone: '+91 98765 43210',
    whatsapp: '+91 98765 43210',
    address: '123 Design District, Mumbai, India',
    hours: [
      'Monday – Friday: 10:00 AM – 7:00 PM',
      'Saturday: 10:00 AM – 5:00 PM',
      'Sunday: Closed',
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
    { label: 'Pinterest', url: 'https://pinterest.com' },
  ],
} satisfies ClientConfig
