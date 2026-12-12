import { useState, type FormEvent, type ReactNode } from 'react'
import { Link } from 'react-router'
import type { UseQueryResult } from '@tanstack/react-query'
import { USE_MOCK } from '@/api/client'
import { SummaryRows } from '@/components/cart/CartSummary'
import { ErrorState } from '@/components/feedback/ErrorState'
import { ProductImage } from '@/components/product/ProductImage'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Skeleton } from '@/components/ui/Skeleton'
import type { CartItem, Quote } from '@/types'
import { errorMessage, statusOf } from '@/utils/errors'
import { formatPrice } from '@/utils/format'

type CouponProps = {
  applied?: string
  onApply: (code: string) => void
  onRemove: () => void
  pending: boolean
  error?: unknown
}

export function CouponField({ applied, onApply, onRemove, pending, error }: CouponProps) {
  const [code, setCode] = useState('')

  if (applied) {
    return (
      <div className="flex items-center justify-between rounded-sm bg-muted-orange px-3 py-2.5 text-sm">
        <span>
          Coupon <strong className="font-semibold">{applied}</strong> applied
        </span>
        <button type="button" onClick={onRemove} className="cursor-pointer font-medium underline underline-offset-4">
          Remove
        </button>
      </div>
    )
  }

  function submit(event: FormEvent) {
    event.preventDefault()
    if (code.trim()) onApply(code.trim())
  }

  return (
    <form noValidate onSubmit={submit} className="flex items-start gap-2">
      <Input
        label="Coupon code"
        className="flex-1"
        value={code}
        onChange={(e) => setCode(e.target.value.toUpperCase())}
        autoComplete="off"
        hint={USE_MOCK ? 'Sample codes: WELCOME10, PACE200' : undefined}
        error={error ? errorMessage(error) : undefined}
      />
      <Button type="submit" variant="outline" size="field" loading={pending} className="mt-[27px]">
        Apply
      </Button>
    </form>
  )
}

type OrderSummaryProps = { items: CartItem[]; quote: UseQueryResult<Quote>; coupon: ReactNode }

export function OrderSummary({ items, quote, coupon }: OrderSummaryProps) {
  const count = items.reduce((n, i) => n + i.quantity, 0)

  return (
    <div className="grid gap-6 bg-white p-5 md:p-6">
      <h2 className="font-heading text-h3">Order summary</h2>
      <ul className="divide-y divide-light-grey">
        {items.map((item) => (
          <li key={item.key} className="flex items-center gap-3 py-3">
            <div className="relative w-14 shrink-0">
              <ProductImage kind={item.kind} images={item.image ? [item.image] : []} name={item.name} colorHex={item.colorHex} decorative sizes="56px" className="aspect-[4/5]" />
              <span className="absolute -top-2 -right-2 grid size-5 place-items-center rounded-full bg-charcoal text-xs font-semibold text-white">
                {item.quantity}
              </span>
            </div>
            <div className="min-w-0 flex-1 text-sm">
              <p className="truncate font-medium">{item.name}</p>
              <p className="text-muted">
                {item.color} · {item.size}
              </p>
            </div>
            <p className="text-sm font-medium tabular-nums">{formatPrice(item.price * item.quantity)}</p>
          </li>
        ))}
      </ul>
      {coupon}
      {quote.isPending ? (
        <div role="status" className="grid gap-3">
          <span className="sr-only">Working out your total</span>
          {Array.from({ length: 4 }, (_, i) => (
            <Skeleton key={i} className="h-4" />
          ))}
        </div>
      ) : quote.isError ? (
        statusOf(quote.error) === 409 ? (
          <div role="alert" className="border-l-4 border-error p-3 text-sm">
            <p>{errorMessage(quote.error)}</p>
            <Link to="/cart" className="mt-2 inline-block font-semibold underline underline-offset-4">
              Update cart
            </Link>
          </div>
        ) : (
          <ErrorState error={quote.error} onRetry={() => quote.refetch()} compact />
        )
      ) : (
        <SummaryRows count={count} {...quote.data} />
      )}
    </div>
  )
}
