import { Minus, Plus } from 'lucide-react'
import { MAX_QUANTITY } from '@/utils/site'

type QuantityInputProps = {
  value: number
  onChange: (value: number) => void
  max?: number
  label: string
}

export function QuantityInput({ value, onChange, max = MAX_QUANTITY, label }: QuantityInputProps) {
  const button = 'grid size-11 cursor-pointer place-items-center transition-colors hover:bg-off-white disabled:cursor-not-allowed disabled:opacity-40'

  return (
    <div role="group" aria-label={label} className="inline-flex h-11 items-center rounded-sm border border-steel bg-white">
      <button type="button" className={button} onClick={() => onChange(value - 1)} disabled={value <= 1} aria-label="Decrease quantity">
        <Minus className="size-4" aria-hidden="true" />
      </button>
      <output aria-live="polite" className="w-8 text-center font-medium tabular-nums">
        {value}
      </output>
      <button type="button" className={button} onClick={() => onChange(value + 1)} disabled={value >= max} aria-label="Increase quantity">
        <Plus className="size-4" aria-hidden="true" />
      </button>
    </div>
  )
}
