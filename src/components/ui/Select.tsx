import { useId, type ComponentProps } from 'react'
import { ChevronDown, CircleAlert } from 'lucide-react'
import { cn } from '@/utils/cn'

type SelectProps = ComponentProps<'select'> & {
  label: string
  error?: string
  hideLabel?: boolean
}

export function Select({ label, error, hideLabel = false, id, className, children, ...props }: SelectProps) {
  const autoId = useId()
  const selectId = id ?? autoId

  return (
    <div className={cn('grid content-start gap-1.5', className)}>
      <label htmlFor={selectId} className={cn('text-sm font-medium', hideLabel && 'sr-only')}>
        {label}
      </label>
      <div className="relative">
        <select
          id={selectId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${selectId}-note` : undefined}
          className={cn(
            'h-12 w-full cursor-pointer appearance-none rounded-sm border bg-white pr-10 pl-4 text-base text-charcoal',
            error ? 'border-error inset-ring inset-ring-error' : 'border-steel hover:border-charcoal',
          )}
          {...props}
        >
          {children}
        </select>
        <ChevronDown className="pointer-events-none absolute top-1/2 right-3 size-5 -translate-y-1/2 text-charcoal" aria-hidden="true" />
      </div>
      {error && (
        <p id={`${selectId}-note`} className="flex gap-1.5 text-sm">
          <CircleAlert className="mt-0.5 size-4 shrink-0 text-error" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  )
}
