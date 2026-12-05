import type { CategoryName } from '@client/categories'
import type { Product } from '@/clients/types'
import { clientAsset } from '@/clients/assets'
import { siteConfig } from '@client/config'

export type ProductInput<TCategory extends string = CategoryName> = {
  name: string
  category: TCategory
  price?: number // omitted -> "Price on request"
  image: string // bare filename -> "/clients/<id>/products/<file>"; values starting with "/" or "http" used as-is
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
  if (!path) return ''
  if (path.startsWith('/') || path.startsWith('http://') || path.startsWith('https://')) {
    return path
  }
  return clientAsset(`products/${path}`)
}

export function defineProduct<TCategory extends string = CategoryName>(
  input: ProductInput<TCategory>
): Product {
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
