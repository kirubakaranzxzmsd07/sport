import { useEffect, useState, type RefObject } from 'react'
import { createPortal } from 'react-dom'
import { m } from 'motion/react'
import { FLY_EVENT, type FlyStart } from '@/utils/flyToCart'

type Flight = FlyStart & { id: number; dx: number; dy: number }

// A dot in the product's colour arcs from the Add to cart button to the cart icon
export function CartFly({ target, onLand }: { target: RefObject<HTMLElement | null>; onLand: () => void }) {
  const [flights, setFlights] = useState<Flight[]>([])

  useEffect(() => {
    function start(e: Event) {
      const from = (e as CustomEvent<FlyStart>).detail
      const to = target.current?.getBoundingClientRect()
      if (!to) return
      const dx = to.left + to.width / 2 - from.x
      const dy = to.top + to.height / 2 - from.y
      setFlights((list) => [...list, { ...from, id: performance.now(), dx, dy }])
    }
    window.addEventListener(FLY_EVENT, start)
    return () => window.removeEventListener(FLY_EVENT, start)
  }, [target])

  return createPortal(
    flights.map((f) => (
      <m.span
        key={f.id}
        aria-hidden="true"
        className="pointer-events-none fixed z-[100] -mt-3 -ml-3 size-6 rounded-full border-2 border-white shadow-lg"
        style={{ left: f.x, top: f.y, backgroundColor: f.color }}
        initial={{ x: 0, y: 0, scale: 0.6 }}
        animate={{ x: [0, f.dx * 0.4, f.dx], y: [0, Math.min(f.dy, 0) - 90, f.dy], scale: [0.6, 1.2, 0.5] }}
        transition={{ duration: 0.7, ease: 'easeInOut' }}
        onAnimationComplete={() => {
          setFlights((list) => list.filter((x) => x.id !== f.id))
          onLand()
        }}
      />
    )),
    document.body,
  )
}
