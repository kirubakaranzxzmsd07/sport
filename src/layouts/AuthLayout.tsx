import { Link } from 'react-router'
import { ProductArt } from '@/components/product/ProductArt'
import { Logo } from '@/components/ui/Logo'
import { SITE_NAME } from '@/utils/site'
import { PageFade, SkipLink } from './StoreLayout'

export default function AuthLayout() {
  return (
    <div className="grid grid-cols-1 min-h-svh lg:grid-cols-2">
      <SkipLink />
      <header className="surface-dark relative hidden overflow-hidden p-12 lg:flex lg:flex-col lg:justify-between">
        <Link to="/" aria-label={`${SITE_NAME} home`} className="relative z-10 self-start">
          <Logo />
        </Link>
        <p className="relative z-10 font-heading text-display uppercase">
          Train.
          <br />
          Play.
          <br />
          Repeat.
        </p>
        <div className="absolute -right-32 -bottom-10 w-[85%] -skew-x-12 bg-orange" aria-hidden="true">
          <ProductArt kind="shoe" color="#f1f1ee" bare className="skew-x-12" />
        </div>
      </header>
      <main id="main" className="flex flex-col px-4 py-6 md:px-10">
        <Link to="/" aria-label={`${SITE_NAME} home`} className="self-start lg:hidden">
          <Logo />
        </Link>
        <div className="mx-auto w-full max-w-md flex-1 py-10 lg:flex lg:flex-col lg:justify-center">
          <PageFade />
        </div>
      </main>
    </div>
  )
}
