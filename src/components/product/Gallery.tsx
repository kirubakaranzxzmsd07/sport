import { useState } from 'react'
import { AnimatePresence, m } from 'motion/react'
import type { Product } from '@/types'
import { cn } from '@/utils/cn'
import { ProductImage } from './ProductImage'

export function Gallery({ product, colorHex }: { product: Product; colorHex: string }) {
  const [view, setView] = useState(0)
  const views = product.images.length > 1 ? product.images.map((_, i) => i) : [0, 1, 2, 3]
  const image = { kind: product.kind, images: product.images, name: product.name, colorHex }

  return (
    <div className="flex flex-col-reverse gap-3 lg:flex-row">
      <div className="flex gap-3 lg:flex-col" role="group" aria-label="Product images">
        {views.map((v) => (
          <button
            key={v}
            type="button"
            onClick={() => setView(v)}
            aria-pressed={view === v}
            aria-label={`Show image ${v + 1} of ${views.length}`}
            className={cn('w-16 shrink-0 cursor-pointer overflow-hidden border-2 lg:w-20', view === v ? 'border-charcoal' : 'border-transparent hover:border-steel')}
          >
            <ProductImage {...image} view={v} decorative sizes="80px" className="aspect-[4/5]" />
          </button>
        ))}
      </div>
      <div className="relative aspect-[4/5] flex-1 overflow-hidden bg-light-grey">
        <AnimatePresence initial={false}>
          <m.div
            key={view}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <ProductImage {...image} view={view} priority={view === 0} sizes="(min-width: 1024px) 50vw, 100vw" />
          </m.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
