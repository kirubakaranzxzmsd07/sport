import { Link } from 'react-router'
import { ProductImage } from '@/components/product/ProductImage'
import { QuantityInput } from '@/components/ui/QuantityInput'
import { useCart, useUi } from '@/store/shop'
import type { CartItem } from '@/types'
import { cn } from '@/utils/cn'
import { formatPrice } from '@/utils/format'

export function CartLine({ item, compact = false, onNavigate }: { item: CartItem; compact?: boolean; onNavigate?: () => void }) {
  const { setQuantity, remove } = useCart()
  const { toast } = useUi()
  const href = `/products/${item.slug}`

  return (
    <div className="flex gap-4 py-5">
      <Link to={href} onClick={onNavigate} tabIndex={-1} aria-hidden="true" className={cn('shrink-0 overflow-hidden', compact ? 'w-20' : 'w-24 md:w-28')}>
        <ProductImage kind={item.kind} images={item.image ? [item.image] : []} name={item.name} colorHex={item.colorHex} decorative sizes="112px" className="aspect-[4/5]" />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs text-muted">{item.brand}</p>
            <Link to={href} onClick={onNavigate} className="font-medium hover:underline">
              {item.name}
            </Link>
            <p className="mt-1 text-sm text-muted">
              {item.color} · {item.size}
            </p>
          </div>
          <p className="shrink-0 text-right font-semibold tabular-nums">{formatPrice(item.price * item.quantity)}</p>
        </div>
        <div className="mt-auto flex items-center justify-between gap-3 pt-3">
          <QuantityInput value={item.quantity} onChange={(q) => setQuantity(item.key, q)} label={`Quantity of ${item.name}`} />
          <button
            type="button"
            onClick={() => {
              remove(item.key)
              toast(`Removed ${item.name} from your cart`)
            }}
            className="min-h-11 cursor-pointer px-2 text-sm font-medium underline-offset-4 hover:underline"
          >
            Remove<span className="sr-only"> {item.name}</span>
          </button>
        </div>
      </div>
    </div>
  )
}
