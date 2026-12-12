import { useState, type KeyboardEvent, type MouseEvent } from 'react'
import { AnimatePresence, m, type PanInfo } from 'motion/react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { Product } from '@/types'
import { cn } from '@/utils/cn'
import { photosOf } from '@/utils/images'
import { ProductImage } from './ProductImage'

// Slide in from the side we're moving to; a colour change (direction 0) fades and settles instead
const slide = {
  enter: (dir: number) => (dir ? { x: `${dir * 100}%`, opacity: 1 } : { opacity: 0, scale: 0.96 }),
  center: { x: 0, opacity: 1, scale: 1 },
  exit: (dir: number) => (dir ? { x: `${dir * -100}%`, opacity: 1 } : { opacity: 0, scale: 1.02 }),
}

const canHoverZoom = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches

export function Gallery({ product, color, colorHex }: { product: Product; color: string; colorHex: string }) {
  const [[view, dir], setView] = useState([0, 0])
  const [zoom, setZoom] = useState<string | null>(null) // transform origin while zoomed, e.g. "40% 60%"
  const photos = photosOf(product, color)
  const count = photos.length > 1 ? photos.length : photos.length === 1 ? 1 : 4 // drawn art has 4 views
  const image = { kind: product.kind, images: photos, name: product.name, colorHex }

  // A new colour starts again from the first picture
  const [shownColor, setShownColor] = useState(color)
  if (shownColor !== color) {
    setShownColor(color)
    setView([0, 0])
  }

  const go = (next: number) => setView([(next + count) % count, next > view ? 1 : -1])

  function onDragEnd(_: unknown, info: PanInfo) {
    if (info.offset.x < -60 || info.velocity.x < -400) go(view + 1)
    else if (info.offset.x > 60 || info.velocity.x > 400) go(view - 1)
  }

  function onMouseMove(e: MouseEvent<HTMLDivElement>) {
    if (!canHoverZoom()) return
    const box = e.currentTarget.getBoundingClientRect()
    setZoom(`${((e.clientX - box.left) / box.width) * 100}% ${((e.clientY - box.top) / box.height) * 100}%`)
  }

  function onKeyDown(e: KeyboardEvent) {
    if (e.key === 'ArrowRight') go(view + 1)
    if (e.key === 'ArrowLeft') go(view - 1)
  }

  return (
    <div className="flex flex-col-reverse gap-3 lg:flex-row">
      <div className="hidden gap-3 md:flex lg:flex-col" role="group" aria-label="Product images">
        {Array.from({ length: count }, (_, v) => (
          <button
            key={v}
            type="button"
            onClick={() => setView([v, v > view ? 1 : -1])}
            aria-pressed={view === v}
            aria-label={`Show image ${v + 1} of ${count}`}
            className={cn(
              'w-16 shrink-0 cursor-pointer overflow-hidden border-2 transition-colors lg:w-20',
              view === v ? 'border-charcoal' : 'border-transparent hover:border-steel',
            )}
          >
            <ProductImage {...image} view={v} decorative sizes="80px" className="aspect-[4/5]" />
          </button>
        ))}
      </div>

      <div
        className="group relative aspect-[4/5] flex-1 overflow-hidden bg-light-grey"
        role="region"
        aria-roledescription="carousel"
        aria-label={`${product.name} images`}
        tabIndex={0}
        onKeyDown={onKeyDown}
        onMouseMove={onMouseMove}
        onMouseLeave={() => setZoom(null)}
      >
        <AnimatePresence initial={false} custom={dir}>
          <m.div
            key={`${colorHex}-${view}`}
            custom={dir}
            variants={slide}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            drag={count > 1 && !zoom ? 'x' : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.25}
            onDragEnd={onDragEnd}
            className={cn('absolute inset-0 touch-pan-y', zoom ? 'cursor-zoom-in' : count > 1 && 'cursor-grab active:cursor-grabbing')}
          >
            <div
              className="size-full transition-transform duration-300 ease-out"
              style={zoom ? { transform: 'scale(1.8)', transformOrigin: zoom } : undefined}
            >
              <ProductImage {...image} view={view} priority={view === 0} sizes="(min-width: 1024px) 50vw, 100vw" />
            </div>
          </m.div>
        </AnimatePresence>

        {count > 1 && (
          <>
            <ArrowButton side="left" onClick={() => go(view - 1)} />
            <ArrowButton side="right" onClick={() => go(view + 1)} />
            <div className="absolute inset-x-0 bottom-4 flex justify-center gap-1.5" aria-hidden="true">
              {Array.from({ length: count }, (_, v) => (
                <span key={v} className={cn('h-1.5 rounded-full bg-charcoal transition-all duration-300', v === view ? 'w-6' : 'w-1.5 opacity-30')} />
              ))}
            </div>
          </>
        )}
        <p className="sr-only" aria-live="polite">
          Image {view + 1} of {count}
        </p>
      </div>
    </div>
  )
}

function ArrowButton({ side, onClick }: { side: 'left' | 'right'; onClick: () => void }) {
  const Icon = side === 'left' ? ChevronLeft : ChevronRight
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={side === 'left' ? 'Previous image' : 'Next image'}
      className={cn(
        'absolute top-1/2 z-10 grid size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/90 shadow-sm transition duration-200 hover:bg-white focus-visible:opacity-100 lg:opacity-0 lg:group-hover:opacity-100',
        side === 'left' ? 'left-3' : 'right-3',
      )}
    >
      <Icon className="size-5" aria-hidden="true" />
    </button>
  )
}
