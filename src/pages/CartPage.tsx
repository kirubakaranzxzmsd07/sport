import { Link } from 'react-router'
import { AnimatePresence, m } from 'motion/react'
import { ShoppingBag } from 'lucide-react'
import { CartLine } from '@/components/cart/CartLine'
import { FreeShippingNote, SummaryRows } from '@/components/cart/CartSummary'
import { EmptyState } from '@/components/feedback/EmptyState'
import { buttonStyles } from '@/components/ui/buttonStyles'
import { Container } from '@/components/ui/Container'
import { Seo } from '@/components/ui/Seo'
import { useCart } from '@/store/shop'
import { cn } from '@/utils/cn'
import { POLICY } from '@/utils/site'

export default function CartPage() {
  const cart = useCart()

  if (cart.items.length === 0) {
    return (
      <Container>
        <Seo title="Cart" noindex />
        <EmptyState
          icon={ShoppingBag}
          title="Your cart is empty."
        page
          text="Browse the latest gear and add your favourites here."
          action={
            <Link to="/shop" className={buttonStyles()}>
              Start shopping
            </Link>
          }
        />
      </Container>
    )
  }

  // An estimate for display only; the backend works out the final total at checkout
  const shipping = cart.subtotal >= POLICY.freeShippingFrom ? 0 : POLICY.shippingFee

  return (
    <Container className="py-8 md:py-12">
      <Seo title="Cart" noindex />
      <h1 className="font-heading text-h1">Your cart</h1>
      <p className="mt-2 text-muted">
        {cart.count} {cart.count === 1 ? 'item' : 'items'}
      </p>
      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <ul className="divide-y divide-light-grey border-y border-light-grey lg:col-span-8">
          <AnimatePresence initial={false}>
            {cart.items.map((item) => (
              <m.li key={item.key} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.25, ease: 'easeOut' }} className="overflow-hidden">
                <CartLine item={item} />
              </m.li>
            ))}
          </AnimatePresence>
        </ul>
        <aside className="lg:col-span-4" aria-labelledby="summary-title">
          <div className="grid gap-6 bg-white p-6 lg:sticky lg:top-24">
            <h2 id="summary-title" className="font-heading text-h3">
              Order summary
            </h2>
            <FreeShippingNote subtotal={cart.subtotal} />
            <SummaryRows count={cart.count} mrp={cart.mrp} discount={cart.mrp - cart.subtotal} shipping={shipping} total={cart.subtotal + shipping} />
            <Link to="/checkout" className={cn(buttonStyles('primary', 'lg'), 'w-full')}>
              Checkout
            </Link>
            <p className="text-xs text-muted">Coupons can be added at checkout. The final total is confirmed there.</p>
          </div>
        </aside>
      </div>
    </Container>
  )
}
