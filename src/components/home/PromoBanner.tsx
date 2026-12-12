import { Link } from 'react-router'
import { ProductArt } from '@/components/product/ProductArt'
import { buttonStyles } from '@/components/ui/buttonStyles'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'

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
          <div className="relative min-h-72 bg-orange md:min-h-96" aria-hidden="true">
            <ProductArt kind="ball" color="#f1f1ee" bare className="absolute top-[8%] right-[4%] w-[52%]" />
            <ProductArt kind="boot" color="#1d1f21" bare className="absolute bottom-[-6%] left-[2%] w-[78%] -rotate-12" />
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
