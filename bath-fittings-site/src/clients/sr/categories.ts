export const categoryNames = [
  'Faucets',
  'Basin Mixers',
  'Showers',
  'Bath Fittings',
  'Accessories',
] as const

export type CategoryName = (typeof categoryNames)[number]

export const categories: { name: string; slug: string; image?: string }[] = [
  { name: 'All', slug: 'all' },
  { name: 'Faucets', slug: 'faucets', image: 'placeholder-1.jpg' },
  { name: 'Basin Mixers', slug: 'basin-mixers', image: 'placeholder-2.jpg' },
  { name: 'Showers', slug: 'showers', image: 'placeholder-3.jpg' },
  { name: 'Bath Fittings', slug: 'bath-fittings', image: 'placeholder-4.jpg' },
  { name: 'Accessories', slug: 'accessories', image: 'placeholder-5.jpg' },
]
