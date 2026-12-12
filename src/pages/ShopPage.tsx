import { useEffect, useEffectEvent, useState } from 'react'
import { useParams, useSearchParams } from 'react-router'
import { Search, SlidersHorizontal } from 'lucide-react'
import { EmptyState } from '@/components/feedback/EmptyState'
import { ErrorState } from '@/components/feedback/ErrorState'
import { ProductGridSkeleton } from '@/components/feedback/Skeletons'
import { ActiveFilters, FilterPanel, type Filters } from '@/components/filters/FilterPanel'
import { ProductArt } from '@/components/product/ProductArt'
import { ProductGrid } from '@/components/product/ProductGrid'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Drawer } from '@/components/ui/Drawer'
import { Pagination } from '@/components/ui/Pagination'
import { Photo } from '@/components/ui/Photo'
import { Select } from '@/components/ui/Select'
import { Seo } from '@/components/ui/Seo'
import { useDebounce } from '@/hooks/useDebounce'
import { useCategories, useProducts } from '@/hooks/useProducts'
import type { SortOption } from '@/types'
import { cn } from '@/utils/cn'
import { sitePhoto } from '@/utils/sitePhotos'
import { PRICES } from '@/utils/site'

const SORTS: { value: SortOption; label: string }[] = [
  { value: 'popular', label: 'Most popular' },
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
]

const toNumber = (value: string | null) => (value ? Number(value) : undefined)

// All filters live in the URL, so a filtered list can be shared, bookmarked and reloaded
export default function ShopPage() {
  const { category } = useParams()
  const [params, setParams] = useSearchParams()
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [text, setText] = useState(params.get('q') ?? '')
  const search = useDebounce(text)
  const categories = useCategories()

  const list = (key: string) => params.get(key)?.split(',').filter(Boolean) ?? []
  const filters: Filters = {
    brand: list('brand'),
    size: list('size'),
    color: list('color'),
    minPrice: toNumber(params.get('minPrice')),
    maxPrice: toNumber(params.get('maxPrice')),
    inStock: params.get('inStock') === 'true',
    sale: params.get('sale') === 'true',
  }
  const q = params.get('q') ?? ''
  const sort = (params.get('sort') as SortOption | null) ?? 'popular'
  const page = Number(params.get('page') ?? 1)
  const products = useProducts({
    ...filters,
    inStock: filters.inStock || undefined,
    sale: filters.sale || undefined,
    category,
    q: q || undefined,
    sort,
    page,
  })

  function update(changes: Record<string, string | undefined>) {
    const next = new URLSearchParams(params)
    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value)
      else next.delete(key)
    }
    if (!('page' in changes)) next.delete('page')
    setParams(next)
  }

  function toggle(key: 'brand' | 'size' | 'color', value: string) {
    const values = filters[key].includes(value) ? filters[key].filter((v) => v !== value) : [...filters[key], value]
    update({ [key]: values.join(',') || undefined })
  }

  // Search as you type, after a short pause
  const applySearch = useEffectEvent((value: string) => {
    if (value.trim() !== q) update({ q: value.trim() || undefined })
  })
  useEffect(() => applySearch(search), [search])

  // When the header search changes the URL, show the new words in this box too
  const [shownQ, setShownQ] = useState(q)
  if (q !== shownQ) {
    setShownQ(q)
    if (q !== text.trim()) setText(q)
  }

  const categoryInfo = categories.data?.find((c) => c.slug === category)
  const categoryName = categoryInfo?.name
  const banner = category ? sitePhoto(`category-${category}`) : undefined
  const title = q ? `Results for “${q}”` : (categoryName ?? (filters.sale ? 'Sale' : 'All products'))
  const priceLabel = PRICES.find((p) => p.min === filters.minPrice && p.max === filters.maxPrice)?.label
  const chips = [
    ...(['brand', 'size', 'color'] as const).flatMap((key) => filters[key].map((value) => ({ label: value, remove: () => toggle(key, value) }))),
    ...(priceLabel ? [{ label: priceLabel, remove: () => update({ minPrice: undefined, maxPrice: undefined }) }] : []),
    ...(filters.inStock ? [{ label: 'In stock', remove: () => update({ inStock: undefined }) }] : []),
    ...(filters.sale ? [{ label: 'On sale', remove: () => update({ sale: undefined }) }] : []),
  ]
  const clearAll = () => setParams(q ? new URLSearchParams({ q }) : new URLSearchParams())
  const pages = products.data ? Math.ceil(products.data.total / products.data.pageSize) : 0
  const hrefFor = (n: number) => {
    const next = new URLSearchParams(params)
    if (n > 1) next.set('page', String(n))
    else next.delete('page')
    return `?${next.toString()}`
  }

  const panel = (
    <FilterPanel
      filters={filters}
      facets={products.data?.facets}
      categories={categories.data}
      activeCategory={category}
      onToggle={toggle}
      onChange={update}
    />
  )

  return (
    <>
      <Seo title={title} description={`Shop ${categoryName ?? 'sports gear'} online: footwear, apparel and equipment.`} />
      <Container className="py-8 md:py-10">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Shop', to: categoryName ? '/shop' : undefined }, ...(categoryName ? [{ label: categoryName }] : [])]} />
        {/* Category pages open with a photo banner when there is a photo for the sport */}
        <div className={cn('mt-5', banner && 'surface-dark relative overflow-hidden px-6 pt-20 pb-6 md:px-10 md:pt-32 md:pb-8')}>
          {banner && (
            <>
              <Photo
                src={banner}
                priority
                className="absolute inset-0 size-full"
                fallback={categoryInfo && <ProductArt kind={categoryInfo.kind} color="#f1f1ee" bare fit="meet" className="absolute inset-y-0 right-0 w-1/2" />}
              />
              <div className="absolute inset-0 bg-linear-to-r from-charcoal/90 via-charcoal/55 to-charcoal/10" aria-hidden="true" />
            </>
          )}
          <h1 className={cn('relative font-heading text-h1', banner && 'uppercase')}>{title}</h1>
          <p className={cn('relative mt-2', banner ? 'text-light-grey' : 'text-muted')} aria-live="polite">
            {products.data ? `${products.data.total} ${products.data.total === 1 ? 'product' : 'products'}` : ' '}
          </p>
        </div>

        <div className="mt-8 lg:grid lg:grid-cols-[15rem_1fr] lg:gap-10 xl:grid-cols-[16rem_1fr]">
          <aside className="hidden lg:block" aria-label="Filters">
            {panel}
          </aside>

          <div className="min-w-0">
            <div className="mb-6 flex flex-wrap items-end gap-3">
              <Button variant="outline" size="field" className="lg:hidden" onClick={() => setFiltersOpen(true)}>
                <SlidersHorizontal className="size-4" aria-hidden="true" />
                Filters{chips.length > 0 && ` (${chips.length})`}
              </Button>
              <div className="relative min-w-48 flex-1">
                <label htmlFor="shop-search" className="sr-only">
                  Search in {categoryName ?? 'all products'}
                </label>
                <Search className="pointer-events-none absolute top-1/2 left-3 size-4.5 -translate-y-1/2 text-muted" aria-hidden="true" />
                <input
                  id="shop-search"
                  type="search"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder={`Search in ${categoryName ?? 'all products'}`}
                  className="h-12 w-full rounded-sm border border-steel bg-white pr-3 pl-10 text-base placeholder:text-muted hover:border-charcoal"
                />
              </div>
              <Select label="Sort by" hideLabel value={sort} onChange={(e) => update({ sort: e.target.value })} className="w-full md:w-56">
                {SORTS.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </Select>
            </div>

            <ActiveFilters chips={chips} onClear={clearAll} />

            {products.isPending ? (
              <ProductGridSkeleton count={12} className="md:grid-cols-3 xl:grid-cols-4" />
            ) : products.isError ? (
              <ErrorState error={products.error} onRetry={() => products.refetch()} />
            ) : products.data.items.length === 0 ? (
              <EmptyState
                title="No products found."
                text="Try removing a filter or searching for something else."
                action={chips.length > 0 || q ? <Button onClick={() => setParams(new URLSearchParams())}>Clear all filters</Button> : undefined}
              />
            ) : (
              <div aria-busy={products.isPlaceholderData} className={cn('transition-opacity', products.isPlaceholderData && 'opacity-60')}>
                <ProductGrid products={products.data.items} />
                <div className="mt-12">
                  <Pagination page={page} pages={pages} hrefFor={hrefFor} />
                </div>
              </div>
            )}
          </div>
        </div>
      </Container>

      <Drawer
        open={filtersOpen}
        onClose={() => setFiltersOpen(false)}
        side="left"
        title="Filters"
        footer={
          <Button size="lg" className="w-full" onClick={() => setFiltersOpen(false)}>
            Show {products.data?.total ?? ''} results
          </Button>
        }
      >
        <div className="p-5">{panel}</div>
      </Drawer>
    </>
  )
}
