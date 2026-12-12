import { cn } from '@/utils/cn'
import { discountPercent, formatPrice } from '@/utils/format'

type PriceProps = {
  amount: number
  originalPrice?: number // only pass when the product is really discounted
  size?: 'md' | 'lg'
  showDiscount?: boolean
  className?: string
}

export function Price({ amount, originalPrice, size = 'md', showDiscount = true, className }: PriceProps) {
  const onSale = originalPrice !== undefined && originalPrice > amount

  return (
    <p className={cn('flex flex-wrap items-baseline gap-x-2 gap-y-1 tabular-nums', className)}>
      <span className={cn('font-semibold', size === 'lg' ? 'text-h3' : 'text-base')}>
        {onSale && <span className="sr-only">Sale price </span>}
        {formatPrice(amount)}
      </span>
      {onSale && (
        <>
          <s className="text-sm text-muted">
            <span className="sr-only">Original price </span>
            {formatPrice(originalPrice)}
          </s>
          {showDiscount && (
            <span className="rounded-sm bg-muted-orange px-1.5 text-sm font-semibold">
              {discountPercent(amount, originalPrice)}% off
            </span>
          )}
        </>
      )}
    </p>
  )
}
