import { Suspense, useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import { m } from 'motion/react'
import { ErrorBoundary } from '@/components/feedback/ErrorBoundary'
import { OfflineBanner } from '@/components/feedback/OfflineBanner'
import { PageSkeleton } from '@/components/feedback/Skeletons'
import { BackToTop } from '@/components/layout/BackToTop'
import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { formatPrice } from '@/utils/format'
import { POLICY } from '@/utils/site'

export function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-60 focus:rounded-sm focus:bg-white focus:px-4 focus:py-3 focus:font-semibold focus:shadow-md"
    >
      Skip to content
    </a>
  )
}

// Pages fade in when you move between them. The first page shows at once, so nothing delays it.
let firstPage = true

export function PageFade() {
  const { pathname } = useLocation()
  useEffect(() => {
    firstPage = false
  }, [])
  return (
    <ErrorBoundary key={pathname}>
      <Suspense fallback={<PageSkeleton />}>
        <m.div initial={firstPage ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
          <Outlet />
        </m.div>
      </Suspense>
    </ErrorBoundary>
  )
}

export function StoreLayout() {
  return (
    <div className="flex min-h-svh flex-col">
      <SkipLink />
      <OfflineBanner />
      <aside aria-label="Store offers" className="surface-dark px-4 py-2 text-center text-xs font-medium">
        Free delivery on orders over {formatPrice(POLICY.freeShippingFrom)} · {POLICY.returnDays}-day returns
      </aside>
      <Header />
      <main id="main" className="flex-1">
        <PageFade />
      </main>
      <Footer />
      <BackToTop />
    </div>
  )
}
