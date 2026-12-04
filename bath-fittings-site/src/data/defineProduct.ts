import type { CategoryName } from './categories'
import type { Product } from './products'
import { siteConfig } from '@/config/site'

export type ProductInput = {
  name: string
  category: CategoryName
  price?: number // omitted -> "Price on request"
  image: string // bare filename -> "/products/<file>"; values starting with "/" or "http" used as-is
  gallery?: string[] // same path rule
  description: string
  specs?: Record<string, string>
  featured?: boolean
  hidden?: boolean
  model?: string
  slug?: string
}

function slugify(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

function normalizeImagePath(path: string): string {
  if (path.startsWith('/') || path.startsWith('http://') || path.startsWith('https://')) {
    return path
  }
  return `/products/${path}`
}

export function defineProduct(input: ProductInput): Product {
  const slug = input.slug ?? slugify(input.name)
  const id = slug
  const price =
    input.price !== undefined
      ? new Intl.NumberFormat(siteConfig.currency.locale, {
          style: 'currency',
          currency: siteConfig.currency.code,
          maximumFractionDigits: 0,
        }).format(input.price)
      : 'Price on request'

  const image = normalizeImagePath(input.image)
  const gallery = input.gallery ? input.gallery.map(normalizeImagePath) : undefined
  const specifications = input.specs
    ? Object.entries(input.specs).map(([label, value]) => ({ label, value }))
    : undefined

  const product: Product = {
    id,
    slug,
    name: input.name,
    category: input.category,
    price,
    image,
    description: input.description,
    ...(input.featured !== undefined ? { featured: input.featured } : {}),
    ...(input.model !== undefined ? { model: input.model } : {}),
    ...(gallery !== undefined ? { gallery } : {}),
    ...(specifications !== undefined ? { specifications } : {}),
    ...(input.hidden !== undefined ? { hidden: input.hidden } : {}),
  }

  return product
}
