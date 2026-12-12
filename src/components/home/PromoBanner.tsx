import { Link } from 'react-router'
import { ProductArt } from '@/components/product/ProductArt'
import { buttonStyles } from '@/components/ui/buttonStyles'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'
import { sitePhoto } from '@/utils/sitePhotos'

const photo = sitePhoto('promo')

export function PromoBanner() {
  return (
    <section className="py-10 md:py-14">
      <Container>
        <Reveal className="grid grid-cols-1 overflow-hidden md:grid-cols-2">
          <div className="surface-dark flex flex-col justify-center p-8 md:p-12 lg:p-16">
            <p className="font-heading text-eyebrow text-orange uppercase">Football</p>
            <h2 className="mt-4 font-heading text-h1 uppercase">Built for match day</h2>
            <p className="mt-4 max-w-sm text-lg text-light-grey">Boots, balls and jerseys for training nights and weekend leagues.</p>
            <Link to="/shop/football" className={`${buttonStyles('primary', 'lg')} mt-8 self-start`}>
              Shop football
            </Link>
          </div>
          <div className="group relative min-h-72 overflow-hidden bg-orange md:min-h-96" aria-hidden="true">
            {photo ? (
              <img src={photo} alt="" loading="lazy" className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105" />
            ) : (
              <>
                <ProductArt kind="ball" color="#f1f1ee" bare className="absolute top-[8%] right-[4%] w-[52%] transition-transform duration-700 ease-out group-hover:rotate-45" />
                <ProductArt kind="boot" color="#1d1f21" bare className="absolute bottom-[-6%] left-[2%] w-[78%] -rotate-12 transition-transform duration-500 ease-out group-hover:-translate-y-3 group-hover:-rotate-6" />
              </>
            )}
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
