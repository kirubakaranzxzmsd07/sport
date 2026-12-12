import { ErrorState } from '@/components/feedback/ErrorState'
import { ProductGridSkeleton } from '@/components/feedback/Skeletons'
import { ProductGrid, ProductRail } from '@/components/product/ProductGrid'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { useProducts } from '@/hooks/useProducts'
import type { ProductQuery } from '@/types'

type ProductSectionProps = {
  eyebrow: string
  title: string
  query: ProductQuery
  link: { to: string; label: string }
  layout?: 'rail' | 'grid'
}

// A homepage row of products with its own loading, error and empty handling
export function ProductSection({ eyebrow, title, query, link, layout = 'rail' }: ProductSectionProps) {
  const { data, isPending, isError, error, refetch } = useProducts(query)
  if (data && data.items.length === 0) return null

  return (
    <section className="py-10 md:py-14">
      <Container>
        <SectionHeading eyebrow={eyebrow} title={title} link={link} />
        {isPending ? (
          <ProductGridSkeleton count={4} className="md:grid-cols-4 xl:grid-cols-4" />
        ) : isError ? (
          <ErrorState error={error} onRetry={() => refetch()} compact />
        ) : (
          <Reveal>
            {layout === 'grid' ? <ProductGrid products={data.items} className="md:grid-cols-4" /> : <ProductRail products={data.items} />}
          </Reveal>
        )}
      </Container>
    </section>
  )
}
