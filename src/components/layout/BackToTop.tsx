import { AnimatePresence, m } from 'motion/react'
import { ArrowUp } from 'lucide-react'
import { useScrolledPast } from '@/hooks/useScrolledPast'

// Round button in the bottom corner once the visitor is well down the page
export function BackToTop() {
  const show = useScrolledPast(900)

  function toTop() {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <AnimatePresence>
      {show && (
        <m.button
          type="button"
          onClick={toTop}
          aria-label="Back to top"
          className="fixed right-4 bottom-4 z-20 grid size-12 cursor-pointer place-items-center rounded-full bg-charcoal text-white shadow-lg transition-colors hover:bg-orange hover:text-charcoal md:right-6 md:bottom-6"
          initial={{ opacity: 0, y: 16, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.8 }}
          transition={{ duration: 0.2 }}
        >
          <ArrowUp className="size-5" aria-hidden="true" />
        </m.button>
      )}
    </AnimatePresence>
  )
}
