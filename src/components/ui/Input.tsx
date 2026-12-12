import { useId, type ComponentProps } from 'react'
import { CircleAlert } from 'lucide-react'
import { cn } from '@/utils/cn'

type InputProps = ComponentProps<'input'> & {
  label: string
  hint?: string
  error?: string
}

// Works with React Hook Form: <Input label="Email" {...register('email')} error={errors.email?.message} />
export function Input({ label, hint, error, id, className, ...props }: InputProps) {
  const autoId = useId()
  const inputId = id ?? autoId
  const noteId = `${inputId}-note`
  const note = error ?? hint

  return (
    <div className={cn('grid content-start gap-1.5', className)}>
      <label htmlFor={inputId} className="text-sm font-medium">
        {label}
        {props.required && <span aria-hidden="true"> *</span>}
      </label>
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={note ? noteId : undefined}
        className={cn(
          'h-12 w-full rounded-sm border bg-white px-4 text-base text-charcoal transition-colors duration-150 placeholder:text-muted',
          'disabled:cursor-not-allowed disabled:bg-off-white disabled:text-muted',
          error ? 'border-error inset-ring inset-ring-error' : 'border-steel hover:border-charcoal',
        )}
        {...props}
      />
      {note && (
        <p id={noteId} className={cn('flex gap-1.5 text-sm', !error && 'text-muted on-dark:text-light-grey')}>
          {error && <CircleAlert className="mt-0.5 size-4 shrink-0 text-error" aria-hidden="true" />}
          {note}
        </p>
      )}
    </div>
  )
}
