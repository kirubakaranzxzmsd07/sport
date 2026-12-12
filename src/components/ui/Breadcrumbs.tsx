import { Link } from 'react-router'
import { ChevronRight } from 'lucide-react'
import { SITE_URL } from '@/utils/site'
import { JsonLd } from './Seo'

type Crumb = { label: string; to?: string }

// Visible trail plus BreadcrumbList structured data for search engines
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((crumb, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: crumb.label,
      item: crumb.to ? `${SITE_URL}${crumb.to}` : undefined,
    })),
  }

  return (
    <nav aria-label="Breadcrumb" className="text-sm text-muted">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((crumb, i) => (
          <li key={crumb.label} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight className="size-3.5" aria-hidden="true" />}
            {crumb.to ? (
              <Link to={crumb.to} className="hover:text-charcoal hover:underline">
                {crumb.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-charcoal">
                {crumb.label}
              </span>
            )}
          </li>
        ))}
      </ol>
      <JsonLd data={data} />
    </nav>
  )
}
