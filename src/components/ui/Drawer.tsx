import type { ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, m } from 'motion/react'
import { X } from 'lucide-react'
import { useDialog } from '@/hooks/useDialog'
import { cn } from '@/utils/cn'
import { Button } from './Button'

type DrawerProps = {
  open: boolean
  onClose: () => void
  title: string
  side?: 'left' | 'right'
  footer?: ReactNode
  children: ReactNode
}

export function Drawer({ open, onClose, title, side = 'right', footer, children }: DrawerProps) {
  const ref = useDialog(open, onClose)
  const offset = side === 'right' ? '100%' : '-100%'

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-40">
          <m.div
            className="absolute inset-0 bg-charcoal/60"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          />
          <m.div
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-label={title}
            tabIndex={-1}
            className={cn('absolute inset-y-0 flex w-[min(28rem,100%)] flex-col bg-white shadow-lg', side === 'right' ? 'right-0' : 'left-0')}
            initial={{ x: offset }}
            animate={{ x: 0 }}
            exit={{ x: offset }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex h-16 shrink-0 items-center justify-between border-b border-light-grey pr-2 pl-5">
              <h2 className="font-heading text-h4">{title}</h2>
              <Button variant="ghost" size="icon" onClick={onClose} aria-label="Close">
                <X className="size-5" aria-hidden="true" />
              </Button>
            </div>
            <div className="flex-1 overflow-y-auto">{children}</div>
            {footer && <div className="shrink-0 border-t border-light-grey p-5">{footer}</div>}
          </m.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
