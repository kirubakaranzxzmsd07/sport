import { Link } from 'react-router'
import { ArrowUpRight } from 'lucide-react'
import { ErrorState } from '@/components/feedback/ErrorState'
import { ProductArt } from '@/components/product/ProductArt'
import { Container } from '@/components/ui/Container'
import { Photo } from '@/components/ui/Photo'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Skeleton } from '@/components/ui/Skeleton'
import { useCategories } from '@/hooks/useProducts'
import { cn } from '@/utils/cn'
import { sitePhoto } from '@/utils/sitePhotos'

const TILE_COLOURS = ['#f05a28', '#f1f1ee', '#e2c48a', '#2f5fd0', '#2a8c8c', '#1d1f21']
// First and last tiles are wide, so six sports fill two even rows on desktop and four on phones
const isWide = (i: number, count: number) => i === 0 || i === count - 1
const tile = (i: number, count: number) =>
  cn('relative overflow-hidden bg-light-grey', isWide(i, count) ? 'col-span-2 aspect-[16/10] md:aspect-auto' : 'aspect-[4/5]')

export function CategoryGrid() {
  const { data, isPending, isError, error, refetch } = useCategories()

  return (
    <section className="py-14 md:py-20">
      <Container>
        <SectionHeading eyebrow="Shop by sport" title="Find your game" link={{ to: '/shop', label: 'All products' }} />
        {isError ? (
          <ErrorState error={error} onRetry={() => refetch()} compact />
        ) : (
          <Reveal>
            <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {isPending
                ? Array.from({ length: 6 }, (_, i) => (
                    <li key={i} className={tile(i, 6)}>
                      <Skeleton className="absolute inset-0 rounded-none" />
                    </li>
                  ))
                : data.map((category, i) => (
                    <li key={category.slug} className={tile(i, data.length)}>
                      <Link to={`/shop/${category.slug}`} className="group absolute inset-0 block overflow-hidden">
                        <Photo
                          src={sitePhoto(`category-${category.slug}`)}
                          sizes={isWide(i, data.length) ? '(min-width: 768px) 50vw, 100vw' : '(min-width: 768px) 25vw, 50vw'}
                          className="absolute inset-0 size-full transition-transform duration-700 ease-out group-hover:scale-105"
                          fallback={
                            <ProductArt
                              kind={category.kind}
                              color={TILE_COLOURS[i % TILE_COLOURS.length]}
                              fit="meet"
                              className="absolute inset-0 size-full transition-transform duration-500 ease-out group-hover:scale-105"
                            />
                          }
                        />
                        <span className="absolute inset-0 bg-linear-to-t from-charcoal/85 via-charcoal/15 to-transparent" aria-hidden="true" />
                        <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4 text-white md:p-5">
                          <span>
                            <span className="block font-heading text-h3 uppercase md:text-h2">{category.name}</span>
                            <span className="text-xs text-light-grey">{category.productCount} products</span>
                          </span>
                          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-orange text-charcoal transition-transform duration-300 group-hover:rotate-45">
                            <ArrowUpRight className="size-5" aria-hidden="true" />
                          </span>
                        </span>
                      </Link>
                    </li>
                  ))}
            </ul>
          </Reveal>
        )}
      </Container>
    </section>
  )
}
