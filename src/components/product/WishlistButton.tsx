import { m } from 'motion/react'
import { Heart } from 'lucide-react'
import { useUi, useWishlist } from '@/store/shop'
import type { Product } from '@/types'
import { cn } from '@/utils/cn'

export function WishlistButton({ product, className }: { product: Product; className?: string }) {
  const { has, toggle } = useWishlist()
  const { toast } = useUi()
  const saved = has(product.id)

  function onClick() {
    const nowSaved = toggle(product.id)
    toast(nowSaved ? `Saved ${product.name} to your wishlist` : `Removed ${product.name} from your wishlist`)
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={saved}
      aria-label={`Save ${product.name} to wishlist`}
      className={cn('grid size-10 cursor-pointer place-items-center rounded-full bg-white shadow-sm transition-colors hover:bg-off-white', className)}
    >
      <m.span
        key={String(saved)}
        initial={{ scale: saved ? 0.5 : 1 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 500, damping: 14 }}
        className="grid place-items-center"
      >
        <Heart className={cn('size-5', saved && 'fill-orange text-orange')} strokeWidth={1.75} aria-hidden="true" />
      </m.span>
    </button>
  )
}
