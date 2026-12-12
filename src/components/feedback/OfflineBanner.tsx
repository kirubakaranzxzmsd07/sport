import { WifiOff } from 'lucide-react'
import { useOnlineStatus } from '@/hooks/useOnlineStatus'
import { MESSAGES } from '@/utils/errors'

export function OfflineBanner() {
  const online = useOnlineStatus()
  if (online) return null
  return (
    <p role="status" className="flex items-center justify-center gap-2 bg-warning px-4 py-2 text-center text-sm font-medium text-charcoal">
      <WifiOff className="size-4 shrink-0" aria-hidden="true" />
      {MESSAGES.network}
    </p>
  )
}
