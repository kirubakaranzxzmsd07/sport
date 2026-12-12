import { useRef } from 'react'
import { Link } from 'react-router'
import { m, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ProductArt } from '@/components/product/ProductArt'
import { buttonStyles } from '@/components/ui/buttonStyles'
import { Container } from '@/components/ui/Container'
import { Photo } from '@/components/ui/Photo'
import { Reveal } from '@/components/ui/Reveal'
import type { ProductKind } from '@/types'
import { cn } from '@/utils/cn'
import { sitePhoto } from '@/utils/sitePhotos'

type PromoBannerProps = {
  sport: string // category slug, also picks the photo promo-<sport>
  eyebrow: string
  title: string
  text: string
  art: ProductKind // drawn fallback when there is no photo
  reverse?: boolean
}

// Text panel beside a photo; the photo drifts a little as the page scrolls
export function PromoBanner({ sport, eyebrow, title, text, art, reverse = false }: PromoBannerProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])

  return (
    <section className="py-10 md:py-14">
      <Container>
        <Reveal className="grid grid-cols-1 overflow-hidden md:grid-cols-2">
          <div className={cn('surface-dark flex flex-col justify-center p-8 md:p-12 lg:p-16', reverse && 'md:order-2')}>
            <p className="font-heading text-eyebrow text-orange uppercase">{eyebrow}</p>
            <h2 className="mt-4 font-heading text-h1 uppercase">{title}</h2>
            <p className="mt-4 max-w-sm text-lg text-light-grey">{text}</p>
            <Link to={`/shop/${sport}`} className={`${buttonStyles('primary', 'lg')} mt-8 self-start`}>
              Shop {sport}
            </Link>
          </div>
          <div ref={ref} className="group relative min-h-72 overflow-hidden bg-orange md:min-h-[28rem]" aria-hidden="true">
            <m.div className="absolute inset-x-0 -inset-y-[10%]" style={reduce ? undefined : { y }}>
              <Photo
                src={sitePhoto(`promo-${sport}`)}
                sizes="(min-width: 768px) 50vw, 100vw"
                className="size-full transition-transform duration-1000 ease-out group-hover:scale-105"
                fallback={<ProductArt kind={art} color="#f1f1ee" bare className="absolute inset-[15%] transition-transform duration-700 ease-out group-hover:-rotate-6" />}
              />
            </m.div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
