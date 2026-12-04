// HOW TO ADD A PRODUCT: 1) put the image in public/products/ 2) copy a block below and edit it 3) save. To remove: delete the block, or add hidden: true.

import { defineProduct } from './defineProduct'

export interface Product {
  id: string
  slug: string
  name: string
  category: string
  price?: string
  image: string
  description: string
  featured?: boolean
  model?: string
  gallery?: string[]
  specifications?: { label: string; value: string }[]
  hidden?: boolean
}

export const products: Product[] = [
  /* ── Faucets ── */
  defineProduct({
    name: 'Aura Single-Lever Faucet',
    category: 'Faucets',
    price: 7499,
    image: 'basin.jpg',
    description:
      'A sculptural single-lever faucet with a ceramic disc cartridge and a whisper-quiet flow.',
    featured: true,
    model: '/models/aura-faucet.glb',
    gallery: [
      'placeholder-1.jpg',
      'placeholder-1b.jpg',
    ],
    specs: {
      Material: 'Solid Brass',
      Finish: 'Brushed Nickel',
      Cartridge: '40 mm Ceramic Disc',
    },
  }),
  defineProduct({
    name: 'Cascade Wall-Mounted Faucet',
    category: 'Faucets',
    price: 9299,
    image: 'placeholder-2.jpg',
    description:
      'Clean wall-mounted geometry that pairs effortlessly with vessel and undermount basins.',
    featured: false,
  }),

  /* ── Basin Mixers ── */
  defineProduct({
    name: 'Elara Basin Mixer',
    category: 'Basin Mixers',
    price: 8999,
    image: 'placeholder-3.jpg',
    description:
      'Precision-balanced hot-and-cold mixing with a slender, tapered spout for modern vanities.',
    featured: true,
    specs: {
      Material: 'Brass with Chrome Plate',
      'Spout Reach': '165 mm',
      'Flow Rate': '8.3 L/min',
    },
  }),
  defineProduct({
    name: 'Vero Tall Basin Mixer',
    category: 'Basin Mixers',
    price: 11499,
    image: 'placeholder-4.jpg',
    description:
      'An elevated profile designed for countertop basins, delivering a dramatic vertical silhouette.',
    featured: true,
    gallery: [
      'placeholder-4.jpg',
      'placeholder-4b.jpg',
    ],
  }),

  /* ── Showers ── */
  defineProduct({
    name: 'Monsoon Overhead Shower',
    category: 'Showers',
    price: 12999,
    image: 'placeholder-5.jpg',
    description:
      'A 300 mm ultra-slim rainfall head that transforms the everyday shower into a ritual.',
    featured: true,
    specs: {
      'Head Diameter': '300 mm',
      'Spray Pattern': 'Rain + Mist',
      Material: 'Stainless Steel 304',
    },
  }),
  defineProduct({
    name: 'Zen Hand Shower Set',
    category: 'Showers',
    price: 4999,
    image: 'placeholder-6.jpg',
    description:
      'Three-function hand shower with a magnetic dock and flexible stainless-steel hose.',
    featured: false,
  }),

  /* ── Bath Fittings ── */
  defineProduct({
    name: 'Luna Bath Spout',
    category: 'Bath Fittings',
    price: 6499,
    image: 'placeholder-7.jpg',
    description:
      'A curved wall-mounted spout that delivers a generous laminar flow into freestanding tubs.',
    featured: false,
  }),

  /* ── Accessories ── */
  defineProduct({
    name: 'Halo Towel Ring',
    category: 'Accessories',
    price: 2999,
    image: 'placeholder-8.jpg',
    description:
      'Minimal circular towel ring in a corrosion-resistant matte-black finish.',
    featured: true,
  }),
  defineProduct({
    name: 'Niche Robe Hook Set',
    category: 'Accessories',
    price: 3499,
    image: 'placeholder-9.jpg',
    description:
      'A pair of concealed-mount robe hooks with a squared profile and weighted feel.',
    featured: false,
  }),
]

if (import.meta.env.DEV) {
  const seen = new Set<string>()
  for (const p of products) {
    if (seen.has(p.slug)) {
      console.warn(`[products] Duplicate product slug detected: "${p.slug}"`)
    }
    seen.add(p.slug)
  }
}
