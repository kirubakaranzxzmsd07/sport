import { lazy, Suspense } from 'react'
import { CategoryGrid } from '@/components/home/CategoryGrid'
import { Hero } from '@/components/home/Hero'
import { ProductSection } from '@/components/home/ProductSection'
import { PromoBanner } from '@/components/home/PromoBanner'
import { Ticker } from '@/components/home/Ticker'
import { ValueProps } from '@/components/home/ValueProps'
import { Seo } from '@/components/ui/Seo'

// Below the fold, and it brings the form library, so it loads after the rest of the page
const Newsletter = lazy(() => import('@/components/home/Newsletter'))

export default function HomePage() {
  return (
    <>
      <Seo description="Running, football, cricket, badminton and training gear: footwear, apparel and equipment, delivered across India." />
      <Hero />
      <Ticker />
      <CategoryGrid />
      <ProductSection eyebrow="Handpicked" title="Featured" query={{ featured: true, pageSize: 8 }} link={{ to: '/shop', label: 'Shop all' }} />
      <ProductSection eyebrow="Most popular" title="Best sellers" layout="grid" query={{ sort: 'popular', pageSize: 4 }} link={{ to: '/shop?sort=popular', label: 'View all' }} />
      <PromoBanner
        sport="football"
        eyebrow="Football"
        title="Built for match day"
        text="Firm-ground boots, match balls and club jerseys for weekend leagues."
        art="boot"
      />
      <ProductSection eyebrow="Just landed" title="New arrivals" query={{ sort: 'newest', pageSize: 8 }} link={{ to: '/shop?sort=newest', label: 'View all' }} />
      <PromoBanner
        sport="cricket"
        eyebrow="Cricket"
        title="Ready for the new season"
        text="English and Kashmir willow bats, leather balls and practice tees."
        art="bat"
        reverse
      />
      <ValueProps />
      <Suspense fallback={<div className="surface-dark h-96" />}>
        <Newsletter />
      </Suspense>
    </>
  )
}
