import { useState } from 'react'
import type { ProductKind } from '@/types'
import { cn } from '@/utils/cn'
import { imageSrcSet, imageUrl } from '@/utils/images'
import { ProductArt } from './ProductArt'

type ProductImageProps = {
  kind: ProductKind
  images: string[]
  name: string
  colorHex: string
  view?: number
  priority?: boolean // true only for the main above-the-fold image
  sizes?: string
  decorative?: boolean
  contain?: boolean // whole picture, no background, instead of filling the box (full-screen view)
  className?: string
}

// A real photo when the product has one (responsive sizes, lazy unless it's the main image),
// otherwise, or if the photo fails to load, the drawn placeholder art
export function ProductImage({
  kind,
  images,
  name,
  colorHex,
  view = 0,
  priority = false,
  sizes = '(min-width: 1024px) 25vw, 50vw',
  decorative = false,
  contain = false,
  className,
}: ProductImageProps) {
  const [failed, setFailed] = useState('')
  const src = images[view] ?? images[0]
  const alt = decorative ? '' : name

  if (!src || src === failed) {
    return <ProductArt kind={kind} color={colorHex} view={view} label={alt} fit={contain ? 'meet' : 'slice'} bare={contain} className={cn('size-full', className)} />
  }

  return (
    <img
      src={imageUrl(src, 800)}
      srcSet={imageSrcSet(src)}
      sizes={sizes}
      width={800}
      height={1000}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      draggable={false}
      onError={() => setFailed(src)}
      className={cn('size-full bg-light-grey', contain ? 'object-contain' : 'object-cover', className)}
    />
  )
}
