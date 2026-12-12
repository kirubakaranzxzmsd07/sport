import type { Product } from '@/types'

const isUnsplash = (src: string) => src.startsWith('https://images.unsplash.com/')
const isRemote = (src: string) => /^https?:\/\//.test(src)

// Image URL at a given width. Unsplash photos are resized by Unsplash itself.
// For your own image CDN (ImageKit, Cloudinary, imgix) adjust the second line to its URL format.
// Local files (bundled with the app) are used as they are.
export function imageUrl(src: string, width: number) {
  if (isUnsplash(src)) return `${src}?w=${width}&q=75&auto=format&fit=crop`
  return isRemote(src) ? `${src}${src.includes('?') ? '&' : '?'}w=${width}&format=auto` : src
}

export function imageSrcSet(src: string, widths = [400, 800, 1200, 1600]) {
  return isRemote(src) ? widths.map((w) => `${imageUrl(src, w)} ${w}w`).join(', ') : undefined
}

// Photos of one colour if there are any, otherwise the product's general photos
export function photosOf(product: Product, color?: string) {
  const own = product.colors.find((c) => c.name === color)?.images
  return own?.length ? own : product.images
}
