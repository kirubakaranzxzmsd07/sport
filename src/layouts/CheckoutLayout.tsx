import { Link } from 'react-router'
import { Lock } from 'lucide-react'
import { OfflineBanner } from '@/components/feedback/OfflineBanner'
import { Container } from '@/components/ui/Container'
import { Logo } from '@/components/ui/Logo'
import { SITE_NAME } from '@/utils/site'
import { PageFade, SkipLink } from './StoreLayout'

// A quiet header with no menu, so nothing pulls people away from finishing their order
export default function CheckoutLayout() {
  return (
    <div className="flex min-h-svh flex-col">
      <SkipLink />
      <OfflineBanner />
      <header className="border-b border-light-grey bg-white">
        <Container className="flex h-16 items-center justify-between">
          <Link to="/" aria-label={`${SITE_NAME} home`}>
            <Logo />
          </Link>
          <p className="flex items-center gap-2 text-sm font-medium">
            <Lock className="size-4" aria-hidden="true" />
            Secure checkout
          </p>
        </Container>
      </header>
      <main id="main" className="flex-1">
        <PageFade />
      </main>
    </div>
  )
}
