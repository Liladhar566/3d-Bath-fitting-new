import { products } from '@/data/products'
import type { Product } from '@/data/products'

function getVisibleProducts(): Product[] {
  return products.filter((p) => !p.hidden)
}

export function getAllProducts(): Product[] {
  return getVisibleProducts()
}

export function getProductBySlug(slug: string): Product | undefined {
  return getVisibleProducts().find((p) => p.slug === slug)
}

export function getFeaturedProducts(): Product[] {
  return getVisibleProducts().filter((p) => p.featured)
}

export function getProductsByCategory(category: string): Product[] {
  if (category.toLowerCase() === 'all') {
    return getVisibleProducts()
  }
  return getVisibleProducts().filter(
    (p) => p.category.toLowerCase() === category.toLowerCase()
  )
}
