import type { ComponentProps } from 'react'
import { cn } from '@/utils/cn'

// Page width and side padding shared by every section
export function Container({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn('mx-auto w-full max-w-page px-4 md:px-6 lg:px-10', className)} {...props} />
}
