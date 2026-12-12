import type { ReactNode } from 'react'
import { useId } from 'react'
import { CircleAlert } from 'lucide-react'
import type { Colour } from '@/types'
import { cn } from '@/utils/cn'

const focusRing = 'peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-orange'

type ColorSwatchesProps = {
  colors: Colour[]
  value: string
  onChange: (name: string) => void
  isAvailable: (name: string) => boolean
}

export function ColorSwatches({ colors, value, onChange, isAvailable }: ColorSwatchesProps) {
  const name = useId()
  return (
    <fieldset>
      <legend className="text-sm font-medium">
        Colour: <span className="font-normal text-muted">{value}</span>
      </legend>
      <div className="mt-3 flex flex-wrap gap-3">
        {colors.map((c) => (
          <label key={c.name} className="cursor-pointer" title={c.name}>
            <input type="radio" name={name} value={c.name} checked={value === c.name} onChange={() => onChange(c.name)} className="peer sr-only" />
            <span
              className={cn('block size-10 rounded-full border border-steel ring-offset-2 peer-checked:ring-2 peer-checked:ring-charcoal', focusRing)}
              style={{ backgroundColor: c.hex }}
            />
            <span className="sr-only">
              {c.name}
              {!isAvailable(c.name) && ' (sold out)'}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

type SizeSelectorProps = {
  sizes: string[]
  value: string
  onChange: (size: string) => void
  stockOf: (size: string) => number
  error?: string
  action?: ReactNode // shown at the right of the Size label, e.g. the size guide
}

// Sold-out sizes can't be picked, so an unavailable variant never reaches the cart
export function SizeSelector({ sizes, value, onChange, stockOf, error, action }: SizeSelectorProps) {
  const id = useId()
  return (
    <fieldset aria-describedby={error ? `${id}-error` : undefined} className="relative">
      <legend className="text-sm font-medium">
        Size{value && <span className="font-normal text-muted">: {value}</span>}
      </legend>
      {action && <div className="absolute -top-0.5 right-0">{action}</div>}
      <div className="mt-3 flex flex-wrap gap-2">
        {sizes.map((size) => {
          const soldOut = stockOf(size) === 0
          return (
            <label key={size} className={soldOut ? 'cursor-not-allowed' : 'cursor-pointer'}>
              <input type="radio" name={id} value={size} checked={value === size} disabled={soldOut} onChange={() => onChange(size)} className="peer sr-only" />
              <span
                className={cn(
                  'flex h-11 min-w-16 items-center justify-center rounded-sm border px-3 text-sm transition-colors',
                  'peer-checked:border-charcoal peer-checked:bg-charcoal peer-checked:text-white',
                  focusRing,
                  soldOut ? 'border-light-grey text-muted line-through' : 'border-steel hover:border-charcoal',
                )}
              >
                {size}
                {soldOut && <span className="sr-only"> (sold out)</span>}
              </span>
            </label>
          )
        })}
      </div>
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-3 flex gap-1.5 text-sm">
          <CircleAlert className="mt-0.5 size-4 shrink-0 text-error" aria-hidden="true" />
          {error}
        </p>
      )}
    </fieldset>
  )
}

// Stock comes from the backend, so "Only 3 left" is a real number, never invented urgency
export function StockStatus({ stock, soldOut }: { stock?: number; soldOut: boolean }) {
  const [dot, text] = soldOut
    ? ['bg-error', 'Out of stock in this colour']
    : stock === undefined
      ? ['bg-success', 'In stock. Select a size']
      : stock === 0
        ? ['bg-error', 'Out of stock']
        : stock <= 5
          ? ['bg-warning', `Only ${stock} left`]
          : ['bg-success', 'In stock']
  return (
    <p className="flex items-center gap-2 text-sm">
      <span className={cn('size-2 shrink-0 rounded-full', dot)} aria-hidden="true" />
      {text}
    </p>
  )
}
