import { useState } from 'react'
import { Link } from 'react-router'
import { Eye } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { Price } from '@/components/ui/Price'
import type { Product } from '@/types'
import { discountPercent } from '@/utils/format'
import { ProductImage } from './ProductImage'
import { QuickView } from './QuickView'
import { WishlistButton } from './WishlistButton'

// Products added in the last 30 days get a New badge
const NEW_SINCE = Date.now() - 30 * 86_400_000

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const [quickView, setQuickView] = useState(false)
  const colour = product.colors[0]
  const discount = product.originalPrice && product.originalPrice > product.price ? discountPercent(product.price, product.originalPrice) : 0
  const isNew = new Date(product.createdAt).getTime() > NEW_SINCE
  const image = { kind: product.kind, images: product.images, name: product.name, colorHex: colour.hex }

  return (
    <article className="group relative flex h-full flex-col bg-white">
      <div className="relative aspect-[4/5] overflow-hidden">
        <ProductImage {...image} priority={priority} />
        <div className="absolute inset-0 opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100">
          <ProductImage {...image} view={1} decorative />
        </div>
        <div className="absolute top-3 left-3 flex flex-col items-start gap-1.5">
          {discount > 0 && <Badge tone="sale">−{discount}%</Badge>}
          {isNew && <Badge tone="new">New</Badge>}
        </div>
        <button
          type="button"
          onClick={() => setQuickView(true)}
          className="absolute inset-x-3 bottom-3 z-10 hidden h-10 cursor-pointer items-center justify-center gap-2 rounded-sm bg-white font-heading text-xs font-semibold tracking-wider uppercase shadow-sm transition duration-200 hover:bg-charcoal hover:text-white focus-visible:translate-y-0 focus-visible:opacity-100 lg:flex lg:translate-y-2 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100"
        >
          <Eye className="size-4" aria-hidden="true" />
          Quick view<span className="sr-only">: {product.name}</span>
        </button>
      </div>
      <WishlistButton product={product} className="absolute top-3 right-3 z-10" />
      <div className="flex flex-1 flex-col p-3 md:p-4">
        <p className="text-xs text-muted">{product.brand}</p>
        <h3 className="mt-1 line-clamp-2 text-sm font-medium md:text-base">
          <Link to={`/products/${product.slug}`} className="before:absolute before:inset-0">
            {product.name}
          </Link>
        </h3>
        <Price amount={product.price} originalPrice={product.originalPrice} showDiscount={false} className="mt-2" />
        <div className="mt-auto flex items-center gap-1.5 pt-3" aria-hidden="true">
          {product.colors.map((c) => (
            <span key={c.name} className="size-3 rounded-full border border-steel" style={{ backgroundColor: c.hex }} />
          ))}
        </div>
        <p className="sr-only">
          {product.colors.length} {product.colors.length === 1 ? 'colour' : 'colours'}: {product.colors.map((c) => c.name).join(', ')}
        </p>
      </div>
      <QuickView product={product} open={quickView} onClose={() => setQuickView(false)} />
    </article>
  )
}
