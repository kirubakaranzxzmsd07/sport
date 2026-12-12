import type { ComponentProps, ReactNode } from 'react'
import { cn } from '@/utils/cn'

type ChoiceProps = ComponentProps<'input'> & {
  label: ReactNode
  hint?: ReactNode
  card?: boolean // bordered option, used for delivery and payment choices
}

// Native checkbox or radio with its label, so keyboard and screen readers work as expected
export function Choice({ label, hint, card = false, type = 'checkbox', className, ...props }: ChoiceProps) {
  return (
    <label
      className={cn(
        'flex cursor-pointer items-start gap-3 text-sm',
        card
          ? 'rounded-sm border border-steel bg-white p-4 transition-colors hover:border-charcoal has-[:checked]:border-charcoal has-[:checked]:inset-ring has-[:checked]:inset-ring-charcoal'
          : 'py-1.5',
        className,
      )}
    >
      <input type={type} className="mt-0.5 size-4 shrink-0 cursor-pointer accent-orange" {...props} />
      <span className="min-w-0 flex-1">
        <span className={cn('block', card && 'font-semibold')}>{label}</span>
        {hint && <span className="mt-1 block text-muted">{hint}</span>}
      </span>
    </label>
  )
}
