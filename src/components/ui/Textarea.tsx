import { useId, type ComponentProps } from 'react'
import { CircleAlert } from 'lucide-react'
import { cn } from '@/utils/cn'

type TextareaProps = ComponentProps<'textarea'> & { label: string; error?: string }

export function Textarea({ label, error, id, className, ...props }: TextareaProps) {
  const autoId = useId()
  const fieldId = id ?? autoId

  return (
    <div className={cn('grid content-start gap-1.5', className)}>
      <label htmlFor={fieldId} className="text-sm font-medium">
        {label}
      </label>
      <textarea
        id={fieldId}
        rows={4}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${fieldId}-note` : undefined}
        className={cn(
          'w-full rounded-sm border bg-white px-4 py-3 text-base text-charcoal',
          error ? 'border-error inset-ring inset-ring-error' : 'border-steel hover:border-charcoal',
        )}
        {...props}
      />
      {error && (
        <p id={`${fieldId}-note`} className="flex gap-1.5 text-sm">
          <CircleAlert className="mt-0.5 size-4 shrink-0 text-error" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  )
}
