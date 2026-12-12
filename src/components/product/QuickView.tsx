import { useState } from 'react'
import { Link } from 'react-router'
import { AnimatePresence, m } from 'motion/react'
import { Modal } from '@/components/ui/Modal'
import { Price } from '@/components/ui/Price'
import type { Product } from '@/types'
import { photosOf } from '@/utils/images'
import { BuyBox } from './BuyBox'
import { ProductImage } from './ProductImage'

export function QuickView({ product, open, onClose }: { product: Product; open: boolean; onClose: () => void }) {
  const [color, setColor] = useState(product.colors[0].name)
  const hex = product.colors.find((c) => c.name === color)?.hex ?? product.colors[0].hex

  return (
    <Modal open={open} onClose={onClose} title={product.name} wide>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
        <div className="relative aspect-[4/5] overflow-hidden bg-light-grey">
          <AnimatePresence initial={false}>
            <m.div
              key={hex}
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProductImage kind={product.kind} images={photosOf(product, color)} name={product.name} colorHex={hex} sizes="(min-width: 768px) 400px, 100vw" />
            </m.div>
          </AnimatePresence>
        </div>
        <div>
          <p className="font-heading text-eyebrow text-muted uppercase">{product.brand}</p>
          <Price amount={product.price} originalPrice={product.originalPrice} size="lg" className="mt-2" />
          <div className="mt-6">
            <BuyBox product={product} color={color} onColorChange={setColor} compact onAdded={onClose} />
          </div>
          <Link to={`/products/${product.slug}`} onClick={onClose} className="link-underline mt-6 inline-block pb-1 text-sm font-semibold">
            View full details
          </Link>
        </div>
      </div>
    </Modal>
  )
}
