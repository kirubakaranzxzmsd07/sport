import { Fragment, type ReactNode } from 'react'
import { Link } from 'react-router'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/utils/cn'
import { buttonStyles } from './buttonStyles'

type PaginationProps = { page: number; pages: number; hrefFor: (page: number) => string }

// Real links (?page=2) so search engines can follow them
export function Pagination({ page, pages, hrefFor }: PaginationProps) {
  if (pages <= 1) return null
  const numbers = Array.from({ length: pages }, (_, i) => i + 1).filter(
    (n) => n === 1 || n === pages || Math.abs(n - page) <= 1,
  )
  const arrow = (target: number, label: string, icon: ReactNode) =>
    target < 1 || target > pages ? (
      <span className={cn(buttonStyles('outline', 'icon'), 'pointer-events-none opacity-40')} aria-hidden="true">
        {icon}
      </span>
    ) : (
      <Link to={hrefFor(target)} className={buttonStyles('outline', 'icon')} aria-label={label}>
        {icon}
      </Link>
    )

  return (
    <nav aria-label="Pagination" className="flex items-center justify-center gap-2">
      {arrow(page - 1, 'Previous page', <ChevronLeft className="size-5" aria-hidden="true" />)}
      {numbers.map((n, i) => (
        <Fragment key={n}>
          {i > 0 && n - numbers[i - 1] > 1 && <span aria-hidden="true">…</span>}
          <Link
            to={hrefFor(n)}
            aria-label={`Page ${n}`}
            aria-current={n === page ? 'page' : undefined}
            className={buttonStyles(n === page ? 'secondary' : 'ghost', 'icon')}
          >
            {n}
          </Link>
        </Fragment>
      ))}
      {arrow(page + 1, 'Next page', <ChevronRight className="size-5" aria-hidden="true" />)}
    </nav>
  )
}
