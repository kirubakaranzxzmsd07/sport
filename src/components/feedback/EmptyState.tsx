import type { ReactNode } from 'react'
import { PackageSearch, type LucideIcon } from 'lucide-react'

type EmptyStateProps = {
  icon?: LucideIcon
  title: string
  text?: string
  action?: ReactNode
  page?: boolean // true when it is the whole page, so the title becomes the h1
}

export function EmptyState({ icon: Icon = PackageSearch, title, text, action, page = false }: EmptyStateProps) {
  const Heading = page ? 'h1' : 'h2'
  return (
    <div className="flex flex-col items-center px-4 py-16 text-center md:py-24">
      <Icon className="size-10 text-steel" strokeWidth={1.5} aria-hidden="true" />
      <Heading className="mt-5 font-heading text-h3">{title}</Heading>
      {text && <p className="mt-2 max-w-sm text-muted">{text}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  )
}
