import { useState } from 'react'
import { useNavigate } from 'react-router'
import { AnimatePresence, m } from 'motion/react'
import { Check, ShoppingBag } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { QuantityInput } from '@/components/ui/QuantityInput'
import { useCart, useUi } from '@/store/shop'
import type { Product } from '@/types'
import { flyToCart } from '@/utils/flyToCart'
import { photosOf } from '@/utils/images'
import { MAX_QUANTITY } from '@/utils/site'
import { SizeGuide } from './SizeGuide'
import { WishlistButton } from './WishlistButton'
import { ColorSwatches, SizeSelector, StockStatus } from './VariantPicker'

type BuyBoxProps = {
  product: Product
  color: string
  onColorChange: (color: string) => void
  compact?: boolean
  onAdded?: () => void
}

export function BuyBox({ product, color, onColorChange, compact = false, onAdded }: BuyBoxProps) {
  const navigate = useNavigate()
  const cart = useCart()
  const { setCartOpen, toast } = useUi()
  const [size, setSize] = useState(product.sizes.length === 1 ? product.sizes[0] : '')
  const [quantity, setQuantity] = useState(1)
  const [error, setError] = useState('')
  const [added, setAdded] = useState(false)

  const stockOf = (s: string, c = color) => product.variants.find((v) => v.color === c && v.size === s)?.stock ?? 0
  const stock = size ? stockOf(size) : undefined
  const soldOut = product.sizes.every((s) => stockOf(s) === 0)
  const hex = product.colors.find((c) => c.name === color)?.hex ?? product.colors[0].hex

  function changeColor(next: string) {
    onColorChange(next)
    setError('')
    if (size && stockOf(size, next) === 0) setSize(product.sizes.length === 1 ? product.sizes[0] : '')
  }

  function addToCart(goToCheckout: boolean, from?: Element) {
    if (!size) return setError('Select a size')
    if (!stock) return setError('This size is out of stock. Choose another size.')
    cart.add({
      key: `${product.id}-${color}-${size}`,
      productId: product.id,
      slug: product.slug,
      name: product.name,
      brand: product.brand,
      kind: product.kind,
      image: photosOf(product, color)[0],
      color,
      colorHex: hex,
      size,
      price: product.price,
      originalPrice: product.originalPrice,
      quantity: Math.min(quantity, stock),
    })
    toast(`Added ${product.name} (${color}, ${size}) to your cart`)
    onAdded?.()
    if (goToCheckout) return navigate('/checkout')
    setAdded(true)
    setTimeout(() => setAdded(false), 1800)
    // Let the dot reach the cart icon before the cart opens
    const flying = from ? flyToCart(from, hex) : false
    setTimeout(() => setCartOpen(true), flying ? 750 : 0)
  }

  return (
    <div className="grid gap-7">
      <ColorSwatches
        colors={product.colors}
        value={color}
        onChange={changeColor}
        isAvailable={(c) => product.sizes.some((s) => stockOf(s, c) > 0)}
      />
      <SizeSelector
        sizes={product.sizes}
        action={!compact && <SizeGuide sizes={product.sizes} />}
        value={size}
        stockOf={stockOf}
        error={error}
        onChange={(s) => {
          setSize(s)
          setError('')
          setQuantity(1)
        }}
      />
      <div className="flex flex-wrap items-center justify-between gap-4">
        <StockStatus stock={stock} soldOut={soldOut} />
        <QuantityInput value={quantity} onChange={setQuantity} max={Math.max(1, Math.min(MAX_QUANTITY, stock ?? MAX_QUANTITY))} label="Quantity" />
      </div>
      <div className="grid gap-3">
        <div className="flex gap-3">
          <Button size="lg" className="flex-1" onClick={(e) => addToCart(false, e.currentTarget)} disabled={soldOut}>
            <AnimatePresence mode="wait" initial={false}>
              <m.span
                key={added ? 'added' : 'add'}
                className="flex items-center gap-2"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.15 }}
              >
                {added ? <Check className="size-5" aria-hidden="true" /> : <ShoppingBag className="size-5" aria-hidden="true" />}
                {soldOut ? 'Out of stock' : added ? 'Added to cart' : 'Add to cart'}
              </m.span>
            </AnimatePresence>
          </Button>
          <WishlistButton product={product} className="size-14 rounded-sm border border-steel shadow-none" />
        </div>
        {!compact && (
          <Button size="lg" variant="secondary" onClick={() => addToCart(true)} disabled={soldOut}>
            Buy now
          </Button>
        )}
      </div>
    </div>
  )
}
