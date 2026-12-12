import { useState, type ReactNode } from 'react'
import { cn } from '@/utils/cn'
import { imageSrcSet, imageUrl } from '@/utils/images'

type PhotoProps = {
  src?: string
  alt?: string // empty for photos that are only decoration
  sizes?: string
  priority?: boolean // true only for the photo at the top of the page
  className?: string
  fallback?: ReactNode // shown when there is no photo or it fails to load
}

export function Photo({ src, alt = '', sizes = '100vw', priority = false, className, fallback = null }: PhotoProps) {
  const [failed, setFailed] = useState('')
  if (!src || failed === src) return <>{fallback}</>

  return (
    <img
      src={imageUrl(src, 1200)}
      srcSet={imageSrcSet(src)}
      sizes={sizes}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      draggable={false}
      onError={() => setFailed(src)}
      className={cn('object-cover', className)}
    />
  )
}
