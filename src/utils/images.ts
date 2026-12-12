import type { Product } from '@/types'

const isRemote = (src: string) => /^https?:\/\//.test(src)

// Image CDN URL for a given width. Most CDNs (ImageKit, Cloudinary, imgix) resize and
// convert to AVIF/WebP from URL parameters; adjust this one line to match yours.
// Local files (bundled with the app) are used as they are.
export function imageUrl(src: string, width: number) {
  return isRemote(src) ? `${src}${src.includes('?') ? '&' : '?'}w=${width}&format=auto` : src
}

export function imageSrcSet(src: string) {
  return isRemote(src) ? [400, 600, 800, 1200].map((w) => `${imageUrl(src, w)} ${w}w`).join(', ') : undefined
}

// Photos of one colour if there are any, otherwise the product's general photos
export function photosOf(product: Product, color?: string) {
  const own = product.colors.find((c) => c.name === color)?.images
  return own?.length ? own : product.images
}
