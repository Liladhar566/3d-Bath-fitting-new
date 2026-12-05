// HOW TO ADD A PRODUCT: 1) put the image in public/clients/luxe/products/ 2) copy a block below and edit it 3) save. To remove: delete the block, or add hidden: true.

import { defineProduct } from '@/data/defineProduct'
import type { Product } from '@/clients/types'
import type { CategoryName } from './categories'

export const products: Product[] = [
  /* ── Sculpted Basins ── */
  defineProduct<CategoryName>({
    name: 'Kanso Fluted Stone Basin',
    category: 'Sculpted Basins',
    price: 28500,
    image: 'kanso-basin.jpg',
    description:
      'Hand-carved travertine vessel basin featuring crisp vertical fluting and a honed matte interior.',
    featured: true,
    specs: {
      Material: 'Honed Italian Travertine',
      Dimensions: '440 x 440 x 145 mm',
      Mounting: 'Countertop Vessel',
    },
  }),
  defineProduct<CategoryName>({
    name: 'Sora Monolith Pedestal Basin',
    category: 'Sculpted Basins',
    price: 46000,
    image: 'sora-pedestal.jpg',
    description:
      'Floor-standing cylindrical monolith with concealed waste routing and velvety mineral resin finish.',
    featured: true,
    specs: {
      Material: 'Mineral Composite Stone',
      Height: '850 mm',
      Drain: 'Concealed Integrated',
    },
  }),

  /* ── Architectural Mixers ── */
  defineProduct<CategoryName>({
    name: 'Vespera Champagne Wall Mixer',
    category: 'Architectural Mixers',
    price: 18900,
    image: 'vespera-mixer.jpg',
    description:
      'Recessed two-piece wall mixer milled from solid brass with a knurled cylindrical handle.',
    featured: true,
    specs: {
      Material: 'Solid Forged Brass',
      Finish: 'Champagne Brushed PVD',
      'Spout Projection': '195 mm',
    },
  }),
  defineProduct<CategoryName>({
    name: 'Atelier Floor-Mount Tub Filler',
    category: 'Architectural Mixers',
    price: 39500,
    image: 'atelier-filler.jpg',
    description:
      'Freestanding bath filler pairing a sweeping laminar spout with an integrated knurled hand-wand.',
    featured: false,
    specs: {
      Material: 'Solid Brass',
      Finish: 'Smoked Gunmetal',
      'Flow Rate': '21 L/min',
    },
  }),

  /* ── Wellness Showers ── */
  defineProduct<CategoryName>({
    name: 'Aether Flush Ceiling Canopy',
    category: 'Wellness Showers',
    price: 54000,
    image: 'aether-canopy.jpg',
    description:
      'Architectural 500 mm recessed ceiling shower panel with dual rainfall and laminar cascade modes.',
    featured: true,
    specs: {
      Dimensions: '500 x 500 mm',
      Material: '316L Marine Stainless Steel',
      Modes: 'Rainfall + Laminar Cascade',
    },
  }),
  defineProduct<CategoryName>({
    name: 'Solstice Thermostatic Body Jet Trio',
    category: 'Wellness Showers',
    price: 22500,
    image: 'solstice-jets.jpg',
    description:
      'Precision-aimed flush brass hydrotherapy jets engineered for custom walk-in steam enclosures.',
    featured: false,
    specs: {
      'Set Count': '3 Recessed Jets',
      Finish: 'Champagne Brushed PVD',
      'Pressure Range': '1.5 – 5.0 Bar',
    },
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
