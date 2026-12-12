import { Link } from 'react-router'
import { CircleAlert, RotateCw, WifiOff } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { buttonStyles } from '@/components/ui/buttonStyles'
import { cn } from '@/utils/cn'
import { errorMessage, statusOf } from '@/utils/errors'

type ErrorStateProps = { error: unknown; onRetry?: () => void; compact?: boolean }

// Network, server and session errors each get their own message and next step
export function ErrorState({ error, onRetry, compact = false }: ErrorStateProps) {
  const status = statusOf(error)
  const Icon = status === undefined ? WifiOff : CircleAlert

  return (
    <div role="alert" className={cn('flex flex-col items-center px-4 text-center', compact ? 'py-8' : 'py-16 md:py-24')}>
      <Icon className="size-10 text-error" strokeWidth={1.5} aria-hidden="true" />
      <p className="mt-5 max-w-sm font-medium">{errorMessage(error)}</p>
      {status === 401 ? (
        <Link to="/login" className={cn(buttonStyles(), 'mt-6')}>
          Sign in
        </Link>
      ) : (
        onRetry && (
          <Button variant="outline" className="mt-6" onClick={onRetry}>
            <RotateCw className="size-4" aria-hidden="true" />
            Retry
          </Button>
        )
      )}
    </div>
  )
}

// Inline message under a form, for failed submissions
export function FormError({ error }: { error: unknown }) {
  return (
    <p role="alert" className="flex gap-2 border-l-4 border-error bg-white p-3 text-sm">
      <CircleAlert className="mt-0.5 size-4 shrink-0 text-error" aria-hidden="true" />
      {errorMessage(error)}
    </p>
  )
}
