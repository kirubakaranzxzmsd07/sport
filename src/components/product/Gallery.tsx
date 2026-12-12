import { useState, type KeyboardEvent, type MouseEvent } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, m, type PanInfo } from 'motion/react'
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { useDialog } from '@/hooks/useDialog'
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
  const [full, setFull] = useState(false)
  const dialogRef = useDialog(full, () => setFull(false))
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

  // The main picture with swipe, arrows and dots. Used in the page and in the full-screen view.
  const viewer = (large: boolean) => (
    <div
      className={cn('group relative overflow-hidden', large ? 'size-full bg-off-white' : 'aspect-[4/5] flex-1 bg-light-grey')}
      role="region"
      aria-roledescription="carousel"
      aria-label={`${product.name} images`}
      tabIndex={large ? -1 : 0}
      onKeyDown={large ? undefined : onKeyDown}
      onMouseMove={large ? undefined : onMouseMove}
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
          drag={count > 1 && !(zoom && !large) ? 'x' : false}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.25}
          onDragEnd={onDragEnd}
          onTap={large ? undefined : () => setFull(true)}
          className={cn('absolute inset-0 touch-pan-y', large ? 'cursor-grab active:cursor-grabbing' : 'cursor-zoom-in')}
        >
          <div
            className="size-full transition-transform duration-300 ease-out"
            style={zoom && !large ? { transform: 'scale(1.8)', transformOrigin: zoom } : undefined}
          >
            <ProductImage {...image} view={view} priority={view === 0 && !large} contain={large} sizes={large ? '100vw' : '(min-width: 1024px) 50vw, 100vw'} />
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
      {!large && (
        <button
          type="button"
          onClick={() => setFull(true)}
          aria-label="View images full screen"
          className="absolute top-3 right-3 z-10 grid size-10 cursor-pointer place-items-center rounded-full bg-white/90 shadow-sm transition hover:bg-white"
        >
          <Maximize2 className="size-4" aria-hidden="true" />
        </button>
      )}
      <p className="sr-only" aria-live="polite">
        Image {view + 1} of {count}
      </p>
    </div>
  )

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
      {viewer(false)}

      {createPortal(
        <AnimatePresence>
          {full && (
            <m.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-label={`${product.name}: all images`}
              tabIndex={-1}
              onKeyDown={onKeyDown}
              className="fixed inset-0 z-50 flex flex-col bg-white"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex h-14 shrink-0 items-center justify-between border-b border-light-grey pr-2 pl-5">
                <p className="truncate font-heading text-h4">{product.name}</p>
                <Button variant="ghost" size="icon" onClick={() => setFull(false)} aria-label="Close full screen">
                  <X className="size-5" aria-hidden="true" />
                </Button>
              </div>
              <div className="min-h-0 flex-1">{viewer(true)}</div>
            </m.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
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
