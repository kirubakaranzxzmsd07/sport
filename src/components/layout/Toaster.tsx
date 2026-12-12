import { createPortal } from 'react-dom'
import { AnimatePresence, m } from 'motion/react'
import { useUi } from '@/store/shop'

// Short messages like "Added to cart". The live region also reads them out to screen readers.
// It sits outside #root so it still works while a drawer or modal is open.
export function Toaster() {
  const { toasts } = useUi()

  return createPortal(
    <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-4 z-60 flex flex-col items-center gap-2 px-4 md:bottom-6">
      <AnimatePresence>
        {toasts.map((t) => (
          <m.p
            key={t.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2 }}
            className="surface-dark max-w-md rounded-md px-4 py-3 text-sm shadow-lg"
          >
            {t.message}
          </m.p>
        ))}
      </AnimatePresence>
    </div>,
    document.body,
  )
}
