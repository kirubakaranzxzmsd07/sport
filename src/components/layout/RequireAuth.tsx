import type { ReactNode } from 'react'
import { Link, Navigate, useLocation } from 'react-router'
import { Lock } from 'lucide-react'
import { EmptyState } from '@/components/feedback/EmptyState'
import { ErrorState } from '@/components/feedback/ErrorState'
import { PageSkeleton } from '@/components/feedback/Skeletons'
import { buttonStyles } from '@/components/ui/buttonStyles'
import { useMe } from '@/hooks/useAuth'

// Sends guests to sign in and keeps customers out of admin pages.
// The backend checks the same rules on every request; this only shapes the screens.
export function RequireAuth({ role, children }: { role?: 'admin'; children: ReactNode }) {
  const { data: user, isPending, isError, error, refetch } = useMe()
  const location = useLocation()

  if (isPending) return <PageSkeleton />
  if (isError) return <ErrorState error={error} onRetry={() => refetch()} />
  if (!user) return <Navigate to={`/login?next=${encodeURIComponent(location.pathname + location.search)}`} replace />
  if (role && user.role !== role) {
    return (
      <EmptyState
        icon={Lock}
        title="You don't have access to this page."
        page
        action={
          <Link to="/" className={buttonStyles()}>
            Back to the store
          </Link>
        }
      />
    )
  }
  return children
}
