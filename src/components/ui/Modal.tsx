import type { ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, m } from 'motion/react'
import { X } from 'lucide-react'
import { useDialog } from '@/hooks/useDialog'
import { cn } from '@/utils/cn'
import { Button } from './Button'

type ModalProps = {
  open: boolean
  onClose: () => void
  title: string
  wide?: boolean
  children: ReactNode
}

export function Modal({ open, onClose, title, wide = false, children }: ModalProps) {
  const ref = useDialog(open, onClose)

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 grid place-items-center p-4">
          <m.div
            className="absolute inset-0 bg-charcoal/60"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          />
          <m.div
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-label={title}
            tabIndex={-1}
            className={cn('relative max-h-[90svh] w-full overflow-y-auto rounded-lg bg-white shadow-lg', wide ? 'max-w-4xl' : 'max-w-lg')}
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="sticky top-0 z-10 flex h-14 items-center justify-between border-b border-light-grey bg-white pr-2 pl-5">
              <h2 className="truncate font-heading text-h4">{title}</h2>
              <Button variant="ghost" size="icon" onClick={onClose} aria-label="Close">
                <X className="size-5" aria-hidden="true" />
              </Button>
            </div>
            <div className="p-5 md:p-6">{children}</div>
          </m.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
