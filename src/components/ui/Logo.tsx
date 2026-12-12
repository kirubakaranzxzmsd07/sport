import { cn } from '@/utils/cn'
import { SITE_NAME } from '@/utils/site'

export function Logo({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 font-heading text-2xl leading-none font-bold tracking-tight uppercase',
        className,
      )}
    >
      <span aria-hidden="true" className="h-[0.9em] w-[0.35em] -skew-x-16 bg-orange" />
      {SITE_NAME}
    </span>
  )
}
