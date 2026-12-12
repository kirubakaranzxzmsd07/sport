import { Link } from 'react-router'
import { m, useReducedMotion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { ProductArt } from '@/components/product/ProductArt'
import { buttonStyles } from '@/components/ui/buttonStyles'
import { Container } from '@/components/ui/Container'

// Campaign graphic for now. When campaign photography is ready, put an <img> with
// loading="eager" and fetchPriority="high" in the art panel: it is the largest thing on the page.
export function Hero() {
  const reduce = useReducedMotion()

  return (
    <section className="surface-dark relative overflow-hidden">
      <Container className="grid grid-cols-1 items-center gap-10 pt-12 md:pt-16 lg:min-h-[min(82svh,760px)] lg:grid-cols-12 lg:py-16">
        <div className="relative z-10 lg:col-span-6">
          <p className="font-heading text-eyebrow text-orange uppercase">New season · Every sport</p>
          <h1 className="mt-5 font-heading text-display uppercase">
            Gear up.
            <br />
            Play hard.
          </h1>
          <p className="mt-6 max-w-md text-lg text-light-grey">
            Footwear, apparel and equipment for running, football, cricket, badminton and training.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link to="/shop" className={buttonStyles('primary', 'lg')}>
              Shop now <ArrowRight className="size-5" aria-hidden="true" />
            </Link>
            <Link to="/shop?sort=newest" className={buttonStyles('outline', 'lg')}>
              Explore collection
            </Link>
          </div>
        </div>
        <m.div
          className="relative -mx-4 h-80 md:-mx-6 md:h-[26rem] lg:col-span-6 lg:mx-0 lg:h-full lg:min-h-[32rem]"
          initial={reduce ? false : { clipPath: 'inset(0 0 0 100%)' }}
          animate={{ clipPath: 'inset(0 0 0 0%)' }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        >
          <div className="absolute inset-y-0 right-[-20%] left-[12%] -skew-x-12 bg-orange" aria-hidden="true" />
          <ProductArt kind="shoe" color="#f1f1ee" bare label="Velocity Runner running shoe" className="absolute inset-0 m-auto h-full w-full scale-110 -rotate-6" />
        </m.div>
      </Container>
    </section>
  )
}
