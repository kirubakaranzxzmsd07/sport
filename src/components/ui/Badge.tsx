import type { ReactNode } from 'react'
import { cn } from '@/utils/cn'

const tones = {
  sale: 'bg-orange text-charcoal',
  new: 'bg-charcoal text-white',
  soft: 'bg-muted-orange text-charcoal',
  neutral: 'bg-light-grey text-charcoal',
}

type BadgeProps = {
  tone?: keyof typeof tones
  className?: string
  children: ReactNode
}

export function Badge({ tone = 'neutral', className, children }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex h-6 items-center rounded-sm px-2 font-heading text-eyebrow uppercase',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}
