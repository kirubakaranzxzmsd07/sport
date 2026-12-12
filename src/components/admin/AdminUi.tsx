import type { ComponentProps, ReactNode } from 'react'
import { cn } from '@/utils/cn'

export function AdminHeader({ title, text, actions }: { title: string; text?: string; actions?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4 md:mb-8">
      <div>
        <h1 className="font-heading text-h2">{title}</h1>
        {text && <p className="mt-1 text-muted">{text}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-3">{actions}</div>}
    </div>
  )
}

export function StatCard({ label, value, note }: { label: string; value: string; note?: ReactNode }) {
  return (
    <div className="border border-light-grey bg-white p-5">
      <p className="text-sm text-muted">{label}</p>
      <p className="mt-3 font-heading text-h2">{value}</p>
      {note && <p className="mt-2 text-sm text-muted">{note}</p>}
    </div>
  )
}

export function Panel({ title, action, children, className }: { title: string; action?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={cn('border border-light-grey bg-white', className)}>
      <div className="flex items-center justify-between gap-4 border-b border-light-grey px-5 py-4">
        <h2 className="font-heading text-h4">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  )
}

// Tables scroll sideways on small screens instead of squashing their columns
export function Table({ children, className, bare = false }: { children: ReactNode; className?: string; bare?: boolean }) {
  return (
    <div className={cn('relative overflow-x-auto bg-white', !bare && 'border border-light-grey')}>
      <table className={cn('w-full min-w-[40rem] text-sm', className)}>{children}</table>
    </div>
  )
}

export function Th({ className, ...props }: ComponentProps<'th'>) {
  return <th scope="col" className={cn('border-b border-light-grey px-4 py-3 text-left text-xs font-medium text-muted', className)} {...props} />
}

export function Td({ className, ...props }: ComponentProps<'td'>) {
  return <td className={cn('border-b border-light-grey px-4 py-3 align-middle', className)} {...props} />
}
