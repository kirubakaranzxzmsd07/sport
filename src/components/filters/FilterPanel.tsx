import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { X } from 'lucide-react'
import { Choice } from '@/components/ui/Choice'
import type { Category, ProductList } from '@/types'
import { cn } from '@/utils/cn'
import { PRICES } from '@/utils/site'

export type Filters = {
  brand: string[]
  size: string[]
  color: string[]
  minPrice?: number
  maxPrice?: number
  inStock: boolean
  sale: boolean
}

type FilterPanelProps = {
  filters: Filters
  facets?: ProductList['facets']
  categories?: Category[]
  activeCategory?: string
  onToggle: (key: 'brand' | 'size' | 'color', value: string) => void
  onChange: (changes: Record<string, string | undefined>) => void
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <fieldset className="border-b border-light-grey py-5 first:pt-0">
      <legend className="float-left mb-3 w-full font-heading text-sm font-semibold">{title}</legend>
      <div className="clear-left">{children}</div>
    </fieldset>
  )
}

export function FilterPanel({ filters, facets, categories, activeCategory, onToggle, onChange }: FilterPanelProps) {
  const price = PRICES.findIndex((p) => p.min === filters.minPrice && p.max === filters.maxPrice)

  return (
    <div>
      {categories && (
        <nav aria-label="Categories" className="border-b border-light-grey pb-5">
          <h2 className="mb-3 font-heading text-sm font-semibold">Category</h2>
          <ul className="space-y-1 text-sm">
            <li>
              <Link to="/shop" className={cn('block py-1 hover:underline', !activeCategory && 'font-semibold')} aria-current={!activeCategory ? 'page' : undefined}>
                All products
              </Link>
            </li>
            {categories.map((c) => (
              <li key={c.slug}>
                <Link to={`/shop/${c.slug}`} className={cn('block py-1 hover:underline', activeCategory === c.slug && 'font-semibold')} aria-current={activeCategory === c.slug ? 'page' : undefined}>
                  {c.name} <span className="text-muted">({c.productCount})</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <div className="pt-5">
        <Group title="Price">
          {PRICES.map((p, i) => (
            <Choice
              key={p.label}
              type="radio"
              name="price"
              label={p.label}
              checked={price === i}
              onChange={() => onChange({ minPrice: p.min?.toString(), maxPrice: p.max?.toString() })}
            />
          ))}
          {price >= 0 && (
            <button type="button" onClick={() => onChange({ minPrice: undefined, maxPrice: undefined })} className="mt-1 flex cursor-pointer items-center gap-1 text-sm underline">
              <X className="size-3.5" aria-hidden="true" /> Any price
            </button>
          )}
        </Group>

        {facets && facets.brands.length > 1 && (
          <Group title="Brand">
            {facets.brands.map((b) => (
              <Choice key={b} label={b} checked={filters.brand.includes(b)} onChange={() => onToggle('brand', b)} />
            ))}
          </Group>
        )}

        {activeCategory && facets && facets.sizes.length > 1 && (
          <Group title="Size">
            <div className="flex flex-wrap gap-2">
              {facets.sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  aria-pressed={filters.size.includes(s)}
                  onClick={() => onToggle('size', s)}
                  className={cn(
                    'h-9 min-w-12 cursor-pointer rounded-sm border px-2.5 text-sm transition-colors',
                    filters.size.includes(s) ? 'border-charcoal bg-charcoal text-white' : 'border-steel hover:border-charcoal',
                  )}
                >
                  {s}
                </button>
              ))}
            </div>
          </Group>
        )}

        {facets && facets.colors.length > 1 && (
          <Group title="Colour">
            <div className="flex flex-wrap gap-2.5">
              {facets.colors.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  title={c.name}
                  aria-pressed={filters.color.includes(c.name)}
                  onClick={() => onToggle('color', c.name)}
                  className={cn(
                    'size-8 cursor-pointer rounded-full border border-steel ring-offset-2 transition',
                    filters.color.includes(c.name) && 'ring-2 ring-charcoal',
                  )}
                  style={{ backgroundColor: c.hex }}
                >
                  <span className="sr-only">{c.name}</span>
                </button>
              ))}
            </div>
          </Group>
        )}

        <Group title="Availability and offers">
          <Choice label="In stock only" checked={filters.inStock} onChange={(e) => onChange({ inStock: e.target.checked ? 'true' : undefined })} />
          <Choice label="On sale" checked={filters.sale} onChange={(e) => onChange({ sale: e.target.checked ? 'true' : undefined })} />
        </Group>
      </div>
    </div>
  )
}

type Chip = { label: string; remove: () => void }

export function ActiveFilters({ chips, onClear }: { chips: Chip[]; onClear: () => void }) {
  if (!chips.length) return null
  return (
    <div className="mb-6 flex flex-wrap items-center gap-2">
      <h2 className="sr-only">Active filters</h2>
      {chips.map((chip) => (
        <button
          key={chip.label}
          type="button"
          onClick={chip.remove}
          className="flex h-9 cursor-pointer items-center gap-1.5 rounded-sm bg-white px-3 text-sm shadow-sm ring-1 ring-light-grey transition hover:ring-charcoal"
        >
          {chip.label}
          <X className="size-3.5" aria-hidden="true" />
          <span className="sr-only">Remove filter</span>
        </button>
      ))}
      <button type="button" onClick={onClear} className="ml-1 h-9 cursor-pointer px-1 text-sm font-semibold underline underline-offset-4">
        Clear all
      </button>
    </div>
  )
}
