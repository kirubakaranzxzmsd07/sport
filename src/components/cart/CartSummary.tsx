import { formatPrice } from '@/utils/format'
import { POLICY } from '@/utils/site'

type SummaryProps = {
  count: number
  mrp: number
  discount: number
  couponDiscount?: number
  coupon?: string
  shipping?: number // undefined until the backend has worked it out
  total: number
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-muted">{label}</dt>
      <dd className="tabular-nums">{value}</dd>
    </div>
  )
}

export function SummaryRows({ count, mrp, discount, couponDiscount = 0, coupon, shipping, total }: SummaryProps) {
  const saved = discount + couponDiscount
  return (
    <div>
      <dl className="space-y-3 text-sm">
        <Row label={`Price (${count} ${count === 1 ? 'item' : 'items'})`} value={formatPrice(mrp)} />
        {discount > 0 && <Row label="Discount" value={`−${formatPrice(discount)}`} />}
        {couponDiscount > 0 && <Row label={`Coupon ${coupon ?? ''}`} value={`−${formatPrice(couponDiscount)}`} />}
        <Row label="Delivery" value={shipping === undefined ? 'At checkout' : shipping === 0 ? 'Free' : formatPrice(shipping)} />
        <div className="flex justify-between gap-4 border-t border-light-grey pt-4 text-base font-semibold">
          <dt>Total</dt>
          <dd className="tabular-nums">{formatPrice(total)}</dd>
        </div>
      </dl>
      {saved > 0 && (
        <p className="mt-4 rounded-sm bg-muted-orange px-3 py-2 text-sm font-medium">You save {formatPrice(saved)} on this order</p>
      )}
    </div>
  )
}

export function FreeShippingNote({ subtotal }: { subtotal: number }) {
  const left = POLICY.freeShippingFrom - subtotal
  return (
    <div className="text-sm">
      <p>
        {left > 0 ? (
          <>
            Add <strong className="font-semibold">{formatPrice(left)}</strong> more for free delivery
          </>
        ) : (
          'Your order gets free delivery'
        )}
      </p>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-light-grey" aria-hidden="true">
        <div className="h-full bg-orange transition-[width] duration-500 ease-out" style={{ width: `${Math.min(100, (subtotal / POLICY.freeShippingFrom) * 100)}%` }} />
      </div>
    </div>
  )
}
