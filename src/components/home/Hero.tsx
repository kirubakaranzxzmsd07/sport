import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { AnimatePresence, m, useReducedMotion, type PanInfo } from 'motion/react'
import { ArrowRight, Pause, Play } from 'lucide-react'
import { ProductArt } from '@/components/product/ProductArt'
import { buttonStyles } from '@/components/ui/buttonStyles'
import { Container } from '@/components/ui/Container'
import { Photo } from '@/components/ui/Photo'
import type { ProductKind } from '@/types'
import { cn } from '@/utils/cn'
import { sitePhoto } from '@/utils/sitePhotos'

const SLIDES: { id: string; title: [string, string]; text: string; cta: string; art: ProductKind }[] = [
  { id: 'running', title: ['Run your', 'own pace.'], text: 'Running shoes, light kit and socks for every run, from easy miles to race day.', cta: 'Shop running', art: 'shoe' },
  { id: 'football', title: ['Own the', 'pitch.'], text: 'Boots, balls and jerseys for training nights and weekend leagues.', cta: 'Shop football', art: 'boot' },
  { id: 'cricket', title: ['Every ball', 'counts.'], text: 'Willow bats, leather balls and practice kit for the nets and beyond.', cta: 'Shop cricket', art: 'bat' },
]
const DELAY = 6500 // ms each slide stays
const ease = [0.22, 1, 0.36, 1] as const

// Full-width slideshow: photos fade and slowly zoom, text rises in, swipe or use the tabs to change.
// It pauses while the pointer or keyboard focus is on it, and never moves on its own with reduced motion.
export function Hero() {
  const reduce = useReducedMotion()
  const [[index, dir], setSlide] = useState([0, 1])
  const [paused, setPaused] = useState(false)
  const [holding, setHolding] = useState(false)
  const slide = SLIDES[index]
  const playing = !paused && !holding && !reduce

  useEffect(() => {
    if (!playing) return
    const timer = setTimeout(() => setSlide(([i]) => [(i + 1) % SLIDES.length, 1]), DELAY)
    return () => clearTimeout(timer)
  }, [index, playing])

  const go = (next: number) => setSlide([(next + SLIDES.length) % SLIDES.length, next > index ? 1 : -1])

  function onDragEnd(_: unknown, info: PanInfo) {
    if (info.offset.x < -60) go(index + 1)
    else if (info.offset.x > 60) go(index - 1)
  }

  const rise = (delay: number) => ({
    initial: { opacity: 0, y: 32 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, ease, delay },
  })

  return (
    <section
      className="surface-dark relative overflow-hidden"
      aria-roledescription="carousel"
      aria-label="Featured sports"
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHolding(true)}
      onPointerLeave={() => setHolding(false)}
      onFocus={() => setHolding(true)}
      onBlur={() => setHolding(false)}
    >
      <h1 className="sr-only">PACE: sports footwear, apparel and equipment</h1>
      <div className="relative h-[78svh] max-h-[800px] min-h-[540px]">
        <AnimatePresence initial={false} custom={dir}>
          <m.div
            key={slide.id}
            className="absolute inset-0 touch-pan-y"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9 }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.12}
            onDragEnd={onDragEnd}
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${SLIDES.length}`}
          >
            <m.div className="absolute inset-0" initial={{ scale: 1.12 }} animate={{ scale: 1 }} transition={{ duration: 9, ease: 'easeOut' }}>
              <Photo src={sitePhoto(`hero-${slide.id}`)} priority={index === 0} className="size-full" fallback={<ArtPanel kind={slide.art} />} />
            </m.div>
            <div className="absolute inset-0 bg-linear-to-r from-charcoal/95 via-charcoal/60 to-charcoal/10" aria-hidden="true" />
            <div className="absolute inset-0 bg-linear-to-t from-charcoal/80 via-transparent to-transparent" aria-hidden="true" />

            <Container className="relative flex h-full flex-col justify-center pb-28">
              <m.p {...rise(0.15)} className="font-heading text-eyebrow text-orange uppercase">
                {slide.id} · New season
              </m.p>
              <h2 className="mt-5 font-heading text-display uppercase">
                <m.span {...rise(0.22)} className="block">
                  {slide.title[0]}
                </m.span>
                <m.span {...rise(0.3)} className="block text-orange">
                  {slide.title[1]}
                </m.span>
              </h2>
              <m.p {...rise(0.38)} className="mt-6 max-w-md text-lg text-light-grey">
                {slide.text}
              </m.p>
              <m.div {...rise(0.46)} className="mt-10 flex flex-wrap gap-3">
                <Link to={`/shop/${slide.id}`} className={`${buttonStyles('primary', 'lg')} group`}>
                  {slide.cta} <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                <Link to="/shop" className={buttonStyles('outline', 'lg')}>
                  Shop all
                </Link>
              </m.div>
            </Container>
          </m.div>
        </AnimatePresence>

        <Container className="absolute inset-x-0 bottom-6 z-10 flex items-end gap-4 md:bottom-10">
          <div className="grid flex-1 grid-cols-3 gap-3 md:max-w-lg">
            {SLIDES.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => go(i)}
                aria-current={i === index}
                aria-label={`Show ${s.id}`}
                className="group cursor-pointer text-left"
              >
                <span className={cn('font-heading text-xs font-semibold tracking-wider uppercase transition-colors', i === index ? 'text-white' : 'text-light-grey group-hover:text-white')}>
                  {s.id}
                </span>
                <span className="mt-2 block h-0.5 overflow-hidden bg-white/25">
                  {i === index && (
                    <m.span
                      key={`${index}-${playing}`}
                      className="block h-full origin-left bg-orange"
                      initial={{ scaleX: playing ? 0 : 1 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: playing ? DELAY / 1000 : 0, ease: 'linear' }}
                    />
                  )}
                </span>
              </button>
            ))}
          </div>
          {!reduce && (
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
              className="grid size-10 cursor-pointer place-items-center rounded-full border border-white/40 transition-colors hover:border-white"
            >
              {paused ? <Play className="size-4" aria-hidden="true" /> : <Pause className="size-4" aria-hidden="true" />}
            </button>
          )}
        </Container>
      </div>
    </section>
  )
}

// Shown if a slide has no photo (or it can't load): the drawn product on an orange panel
function ArtPanel({ kind }: { kind: ProductKind }) {
  return (
    <div className="absolute inset-0" aria-hidden="true">
      <div className="absolute inset-y-0 right-[-15%] left-[50%] -skew-x-12 bg-orange" />
      <ProductArt kind={kind} color="#f1f1ee" bare className="absolute top-[12%] right-[2%] h-[70%] w-[50%] -rotate-6" />
    </div>
  )
}
