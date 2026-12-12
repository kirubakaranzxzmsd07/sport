import { Container } from '@/components/ui/Container'
import { Skeleton } from '@/components/ui/Skeleton'
import { cn } from '@/utils/cn'

// Each skeleton matches the size of the content it stands in for, so nothing jumps when data arrives

export function ProductCardSkeleton() {
  return (
    <div className="bg-white">
      <Skeleton className="aspect-[4/5] w-full rounded-none" />
      <div className="p-3 md:p-4">
        <Skeleton className="h-3 w-1/3" />
        <Skeleton className="mt-2 h-4 w-4/5" />
        <Skeleton className="mt-3 h-5 w-1/3" />
        <Skeleton className="mt-3 h-3 w-1/4" />
      </div>
    </div>
  )
}

export function ProductGridSkeleton({ count = 8, className }: { count?: number; className?: string }) {
  return (
    <div role="status" className={cn('grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4', className)}>
      <span className="sr-only">Loading products</span>
      {Array.from({ length: count }, (_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  )
}

export function GallerySkeleton() {
  return (
    <div className="flex flex-col-reverse gap-3 lg:flex-row">
      <div className="flex gap-3 lg:flex-col">
        {Array.from({ length: 4 }, (_, i) => (
          <Skeleton key={i} className="aspect-[4/5] w-16 rounded-none lg:w-20" />
        ))}
      </div>
      <Skeleton className="aspect-[4/5] flex-1 rounded-none" />
    </div>
  )
}

export function ProductDetailSkeleton() {
  return (
    <Container role="status" className="py-6 md:py-10">
      <span className="sr-only">Loading product</span>
      <Skeleton className="h-4 w-56" />
      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <GallerySkeleton />
        </div>
        <div className="lg:col-span-5">
          <Skeleton className="h-3 w-20" />
          <Skeleton className="mt-3 h-9 w-4/5" />
          <Skeleton className="mt-5 h-7 w-40" />
          <Skeleton className="mt-10 h-4 w-24" />
          <div className="mt-3 flex gap-2">
            {Array.from({ length: 3 }, (_, i) => (
              <Skeleton key={i} className="size-10 rounded-full" />
            ))}
          </div>
          <Skeleton className="mt-8 h-4 w-16" />
          <div className="mt-3 grid grid-cols-4 gap-2">
            {Array.from({ length: 6 }, (_, i) => (
              <Skeleton key={i} className="h-11" />
            ))}
          </div>
          <Skeleton className="mt-8 h-14 w-full" />
          <Skeleton className="mt-3 h-14 w-full" />
        </div>
      </div>
    </Container>
  )
}

export function CartSkeleton({ rows = 3 }: { rows?: number }) {
  return (
    <ul role="status" className="divide-y divide-light-grey">
      <span className="sr-only">Loading</span>
      {Array.from({ length: rows }, (_, i) => (
        <li key={i} className="flex gap-4 py-5">
          <Skeleton className="aspect-[4/5] w-20 shrink-0 rounded-none" />
          <div className="flex-1">
            <Skeleton className="h-3 w-1/4" />
            <Skeleton className="mt-2 h-4 w-3/5" />
            <Skeleton className="mt-2 h-3 w-1/3" />
            <Skeleton className="mt-5 h-10 w-28" />
          </div>
        </li>
      ))}
    </ul>
  )
}

export function StatCardSkeleton() {
  return (
    <div className="border border-light-grey bg-white p-5">
      <Skeleton className="h-3 w-24" />
      <Skeleton className="mt-4 h-9 w-32" />
      <Skeleton className="mt-3 h-3 w-20" />
    </div>
  )
}

export function TableSkeleton({ rows = 6, columns = 5 }: { rows?: number; columns?: number }) {
  return (
    <div role="status" className="border border-light-grey bg-white">
      <span className="sr-only">Loading</span>
      {Array.from({ length: rows }, (_, r) => (
        <div key={r} className="flex gap-4 border-b border-light-grey p-4 last:border-b-0">
          {Array.from({ length: columns }, (_, c) => (
            <Skeleton key={c} className={cn('h-4', c === 0 ? 'w-1/4' : 'flex-1')} />
          ))}
        </div>
      ))}
    </div>
  )
}

export function PageSkeleton() {
  return (
    <Container role="status" className="py-10">
      <span className="sr-only">Loading</span>
      <Skeleton className="h-4 w-40" />
      <Skeleton className="mt-6 h-10 w-72" />
      <ProductGridSkeleton count={4} className="mt-10" />
    </Container>
  )
}

// Shown while a whole layout (checkout, sign in, admin) is still downloading
export function ShellSkeleton() {
  return (
    <div role="status" className="min-h-svh">
      <span className="sr-only">Loading</span>
      <div className="h-16 border-b border-light-grey bg-white" />
      <Container className="py-10">
        <Skeleton className="h-10 w-64" />
        <Skeleton className="mt-8 h-72 w-full rounded-none" />
      </Container>
    </div>
  )
}
