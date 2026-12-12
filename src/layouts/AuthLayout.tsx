import { Link } from 'react-router'
import { ProductArt } from '@/components/product/ProductArt'
import { Logo } from '@/components/ui/Logo'
import { Photo } from '@/components/ui/Photo'
import { SITE_NAME } from '@/utils/site'
import { sitePhoto } from '@/utils/sitePhotos'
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
        <Photo
          src={sitePhoto('signin')}
          sizes="50vw"
          priority
          className="absolute inset-0 size-full"
          fallback={
            <div className="absolute -right-32 -bottom-10 w-[85%] -skew-x-12 bg-orange" aria-hidden="true">
              <ProductArt kind="shoe" color="#f1f1ee" bare className="skew-x-12" />
            </div>
          }
        />
        <div className="absolute inset-0 bg-linear-to-t from-charcoal via-charcoal/30 to-charcoal/50" aria-hidden="true" />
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
