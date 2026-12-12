import { cn } from '@/utils/cn'

// Grey block with a soft shimmer. Give it the same size as the content it replaces.
export function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden="true" className={cn('skeleton rounded-sm', className)} />
}
