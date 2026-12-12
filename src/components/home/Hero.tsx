import type { PointerEvent } from 'react'
import { Link } from 'react-router'
import { m, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { ProductArt } from '@/components/product/ProductArt'
import { buttonStyles } from '@/components/ui/buttonStyles'
import { Container } from '@/components/ui/Container'
import { sitePhoto } from '@/utils/sitePhotos'

const ease = [0.22, 1, 0.36, 1] as const
const photo = sitePhoto('hero')

// Campaign hero. Drop src/assets/site/hero.jpg in to show a photo instead of the drawn shoe.
export function Hero() {
  const reduce = useReducedMotion()
  // The picture drifts slightly with the pointer
  const px = useSpring(useMotionValue(0), { stiffness: 120, damping: 20 })
  const py = useSpring(useMotionValue(0), { stiffness: 120, damping: 20 })
  const artX = useTransform(px, (v) => v * 24)
  const artY = useTransform(py, (v) => v * 16)

  function onPointerMove(e: PointerEvent) {
    if (reduce || e.pointerType !== 'mouse') return
    px.set(e.clientX / window.innerWidth - 0.5)
    py.set(e.clientY / window.innerHeight - 0.5)
  }

  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, ease, delay },
  })

  return (
    <section className="surface-dark relative overflow-hidden" onPointerMove={onPointerMove}>
      {/* Speed lines behind everything */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.07]" aria-hidden="true">
        <div className="absolute top-[18%] -left-20 h-px w-[60%] bg-white" />
        <div className="absolute top-[46%] -left-10 h-0.5 w-[45%] bg-white" />
        <div className="absolute top-[74%] -left-24 h-px w-[70%] bg-white" />
      </div>

      <Container className="grid grid-cols-1 items-center gap-10 pt-12 md:pt-16 lg:min-h-[min(84svh,780px)] lg:grid-cols-12 lg:py-16">
        <div className="relative z-10 lg:col-span-6">
          <m.p {...rise(0)} className="font-heading text-eyebrow text-orange uppercase">
            New season · Every sport
          </m.p>
          <h1 className="mt-5 font-heading text-display uppercase">
            <m.span {...rise(0.08)} className="block">
              Gear up.
            </m.span>
            <m.span {...rise(0.16)} className="block text-orange">
              Play hard.
            </m.span>
          </h1>
          <m.p {...rise(0.24)} className="mt-6 max-w-md text-lg text-light-grey">
            Footwear, apparel and equipment for running, football, cricket, badminton and training.
          </m.p>
          <m.div {...rise(0.32)} className="mt-10 flex flex-wrap gap-3">
            <Link to="/shop" className={`${buttonStyles('primary', 'lg')} group`}>
              Shop now <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
            <Link to="/shop?sort=newest" className={buttonStyles('outline', 'lg')}>
              Explore collection
            </Link>
          </m.div>
        </div>

        <m.div
          className="relative -mx-4 h-80 md:-mx-6 md:h-[26rem] lg:col-span-6 lg:mx-0 lg:h-full lg:min-h-[32rem]"
          initial={reduce ? false : { clipPath: 'inset(0 0 0 100%)' }}
          animate={{ clipPath: 'inset(0 0 0 0%)' }}
          transition={{ duration: 0.9, ease, delay: 0.1 }}
        >
          {photo ? (
            <img src={photo} alt="" fetchPriority="high" className="absolute inset-0 size-full object-cover" />
          ) : (
            <>
              <div className="absolute inset-y-0 right-[-20%] left-[12%] -skew-x-12 bg-orange" aria-hidden="true" />
              <div className="absolute inset-y-[12%] right-[2%] left-[30%] -skew-x-12 border-2 border-charcoal/20" aria-hidden="true" />
              <m.div className="absolute inset-0" style={{ x: artX, y: artY }}>
                <m.div
                  className="size-full"
                  animate={reduce ? undefined : { y: [0, -14, 0], rotate: [-6, -4, -6] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <ProductArt kind="shoe" color="#f1f1ee" bare label="Running shoe" className="m-auto h-full w-full scale-110" />
                </m.div>
              </m.div>
            </>
          )}
        </m.div>
      </Container>
    </section>
  )
}
