export const categoryNames = [
  'Sculpted Basins',
  'Architectural Mixers',
  'Wellness Showers',
] as const

export type CategoryName = (typeof categoryNames)[number]

export const categories: { name: string; slug: string; image?: string }[] = [
  { name: 'All', slug: 'all' },
  { name: 'Sculpted Basins', slug: 'sculpted-basins', image: 'sculpted-basins.jpg' },
  { name: 'Architectural Mixers', slug: 'architectural-mixers', image: 'architectural-mixers.jpg' },
  { name: 'Wellness Showers', slug: 'wellness-showers', image: 'wellness-showers.jpg' },
]
