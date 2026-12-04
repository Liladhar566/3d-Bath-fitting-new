export const categoryNames = [
  'Faucets',
  'Basin Mixers',
  'Showers',
  'Bath Fittings',
  'Accessories',
] as const

export type CategoryName = (typeof categoryNames)[number]

export const categories: { name: string; slug: string }[] = [
  { name: 'All', slug: 'all' },
  { name: 'Faucets', slug: 'faucets' },
  { name: 'Basin Mixers', slug: 'basin-mixers' },
  { name: 'Showers', slug: 'showers' },
  { name: 'Bath Fittings', slug: 'bath-fittings' },
  { name: 'Accessories', slug: 'accessories' },
]
