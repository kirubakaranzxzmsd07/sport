import { Check } from 'lucide-react'
import { SummaryRows } from '@/components/cart/CartSummary'
import { ProductImage } from '@/components/product/ProductImage'
import type { Order, OrderStatus } from '@/types'
import { cn } from '@/utils/cn'
import { formatPrice } from '@/utils/format'
import { paymentLabel, STATUS } from '@/utils/orders'

export function StatusBadge({ status }: { status: OrderStatus }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-sm bg-white px-2 py-1 text-xs font-semibold ring-1 ring-light-grey">
      <span className={cn('size-2 rounded-full', STATUS[status].dot)} aria-hidden="true" />
      {STATUS[status].label}
    </span>
  )
}

const STEPS: OrderStatus[] = ['placed', 'packed', 'shipped', 'delivered']

export function StatusTimeline({ status }: { status: OrderStatus }) {
  if (status === 'cancelled') return <p className="border-l-4 border-error bg-white p-3 text-sm">This order was cancelled.</p>
  const current = STEPS.indexOf(status)
  return (
    <ol className="grid grid-cols-4 gap-2">
      {STEPS.map((step, i) => (
        <li key={step} className="grid gap-2 text-xs md:text-sm">
          <span className={cn('h-1.5 rounded-full', i <= current ? 'bg-orange' : 'bg-light-grey')} aria-hidden="true" />
          <span className={cn('flex items-center gap-1', i <= current ? 'font-semibold' : 'text-muted')}>
            {i <= current && <Check className="size-3.5" aria-hidden="true" />}
            {STATUS[step].label}
            <span className="sr-only">{i <= current ? ' (done)' : ' (to come)'}</span>
          </span>
        </li>
      ))}
    </ol>
  )
}

export function OrderDetails({ order }: { order: Order }) {
  const count = order.items.reduce((n, i) => n + i.quantity, 0)
  const { address } = order

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <section className="lg:col-span-7" aria-labelledby="items-title">
        <h2 id="items-title" className="font-heading text-h4">
          Items
        </h2>
        <ul className="mt-3 divide-y divide-light-grey border-y border-light-grey">
          {order.items.map((item, i) => (
            <li key={`${item.productId}-${i}`} className="flex gap-4 py-4">
              <div className="w-16 shrink-0">
                <ProductImage kind={item.kind} images={[]} name={item.name} colorHex={item.colorHex} decorative sizes="64px" className="aspect-[4/5]" />
              </div>
              <div className="min-w-0 flex-1 text-sm">
                <p className="text-xs text-muted">{item.brand}</p>
                <p className="font-medium">{item.name}</p>
                <p className="mt-1 text-muted">
                  {item.color} · {item.size} · Qty {item.quantity}
                </p>
              </div>
              <p className="text-sm font-semibold tabular-nums">{formatPrice(item.price * item.quantity)}</p>
            </li>
          ))}
        </ul>
      </section>
      <div className="grid content-start gap-6 lg:col-span-5">
        <section className="bg-white p-5" aria-labelledby="payment-title">
          <h2 id="payment-title" className="mb-4 font-heading text-h4">
            Payment
          </h2>
          <SummaryRows count={count} {...order} />
          <p className="mt-4 text-sm text-muted">{paymentLabel(order)}</p>
        </section>
        <section className="bg-white p-5" aria-labelledby="address-title">
          <h2 id="address-title" className="font-heading text-h4">
            Delivery address
          </h2>
          <address className="mt-3 text-sm not-italic">
            {address.name}
            <br />
            {address.line1}
            {address.line2 && (
              <>
                <br />
                {address.line2}
              </>
            )}
            <br />
            {address.city}, {address.state} {address.pincode}
            <br />
            {address.phone}
          </address>
          <p className="mt-3 text-sm text-muted">{order.shippingMethod === 'express' ? 'Express delivery' : 'Standard delivery'}</p>
        </section>
      </div>
    </div>
  )
}
