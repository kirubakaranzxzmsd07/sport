import type { Product } from '@/types'
import { slugify } from '@/utils/format'

// Product photos for the sample data. Drop files into src/assets/products named
// <product-slug>-<colour>-<n>.jpg (photos of one colour) or <product-slug>-<n>.jpg (any colour).
const files = import.meta.glob<string>('/src/assets/products/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' })

const all = Object.entries(files)
  .map(([path, url]) => ({ name: path.split('/').pop()!.replace(/\.\w+$/, '').toLowerCase(), url }))
  .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }))

const photos = (prefix: string) =>
  all.filter((f) => f.name.startsWith(prefix) && /^\d+$/.test(f.name.slice(prefix.length))).map((f) => f.url)

function withPhotos(product: Product): Product {
  return {
    ...product,
    images: photos(`${product.slug}-`),
    colors: product.colors.map((c) => ({ ...c, images: photos(`${product.slug}-${slugify(c.name)}-`) })),
  }
}

// Adds photos to every product in an API response (one product, a list, or a page of items)
export function addPhotos(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(addPhotos)
  if (value && typeof value === 'object') {
    const v = value as Record<string, unknown>
    if ('variants' in v && 'slug' in v) return withPhotos(v as Product)
    if (Array.isArray(v.items)) return { ...v, items: v.items.map(addPhotos) }
  }
  return value
}
