import { Link } from 'react-router'
import { AnimatePresence, m } from 'motion/react'
import { ShoppingBag } from 'lucide-react'
import { EmptyState } from '@/components/feedback/EmptyState'
import { buttonStyles } from '@/components/ui/buttonStyles'
import { Drawer } from '@/components/ui/Drawer'
import { useCart, useUi } from '@/store/shop'
import { cn } from '@/utils/cn'
import { formatPrice } from '@/utils/format'
import { CartLine } from './CartLine'
import { FreeShippingNote } from './CartSummary'

export function CartDrawer() {
  const { cartOpen, setCartOpen } = useUi()
  const cart = useCart()
  const close = () => setCartOpen(false)

  const footer = cart.items.length > 0 && (
    <div className="grid gap-4">
      <div className="flex justify-between text-base font-semibold">
        <span>Subtotal</span>
        <span className="tabular-nums">{formatPrice(cart.subtotal)}</span>
      </div>
      <p className="-mt-2 text-sm text-muted">Delivery and coupons are added at checkout.</p>
      <Link to="/checkout" onClick={close} className={cn(buttonStyles('primary', 'lg'), 'w-full')}>
        Checkout
      </Link>
      <Link to="/cart" onClick={close} className={cn(buttonStyles('outline'), 'w-full')}>
        View cart
      </Link>
    </div>
  )

  return (
    <Drawer open={cartOpen} onClose={close} title={`Cart (${cart.count})`} footer={footer}>
      {cart.items.length > 0 ? (
        <>
          <div className="border-b border-light-grey px-5 py-4">
            <FreeShippingNote subtotal={cart.subtotal} />
          </div>
          <ul className="divide-y divide-light-grey px-5">
            <AnimatePresence initial={false}>
              {cart.items.map((item) => (
                <m.li key={item.key} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.25, ease: 'easeOut' }} className="overflow-hidden">
                  <CartLine item={item} compact onNavigate={close} />
                </m.li>
              ))}
            </AnimatePresence>
          </ul>
        </>
      ) : (
        <EmptyState
          icon={ShoppingBag}
          title="Your cart is empty."
          text="Browse the latest gear and add your favourites here."
          action={
            <Link to="/shop" onClick={close} className={buttonStyles()}>
              Start shopping
            </Link>
          }
        />
      )}
    </Drawer>
  )
}
