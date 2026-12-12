import { useRef } from 'react'
import { m } from 'motion/react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import type { Product } from '@/types'
import { cn } from '@/utils/cn'
import { ProductCard } from './ProductCard'

export function ProductGrid({ products, className }: { products: Product[]; className?: string }) {
  return (
    <ul className={cn('grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4', className)}>
      {products.map((p, i) => (
        // Cards rise in one after another when the list changes (new page, filter or sort)
        <m.li
          key={p.id}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: Math.min(i, 8) * 0.04, ease: 'easeOut' }}
        >
          <ProductCard product={p} priority={i < 2} />
        </m.li>
      ))}
    </ul>
  )
}

// Sideways list that snaps to each card; arrow buttons on desktop, swipe on touch screens
export function ProductRail({ products }: { products: Product[] }) {
  const ref = useRef<HTMLUListElement>(null)

  function scroll(direction: 1 | -1) {
    const list = ref.current
    if (!list) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    list.scrollBy({ left: direction * list.clientWidth * 0.8, behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <div>
      <ul ref={ref} className="relative -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] md:-mx-6 md:px-6 lg:mx-0 lg:px-0">
        {products.map((p) => (
          <li key={p.id} className="w-[46%] shrink-0 snap-start md:w-[31%] lg:w-[23.6%]">
            <ProductCard product={p} />
          </li>
        ))}
      </ul>
      <div className="mt-6 hidden justify-end gap-2 lg:flex">
        <Button variant="outline" size="icon" onClick={() => scroll(-1)} aria-label="Scroll left">
          <ArrowLeft className="size-5" aria-hidden="true" />
        </Button>
        <Button variant="outline" size="icon" onClick={() => scroll(1)} aria-label="Scroll right">
          <ArrowRight className="size-5" aria-hidden="true" />
        </Button>
      </div>
    </div>
  )
}
