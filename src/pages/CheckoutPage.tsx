import { useState } from 'react'
import { FormProvider, useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link, useNavigate } from 'react-router'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { ShoppingBag } from 'lucide-react'
import { z } from 'zod'
import { USE_MOCK } from '@/api/client'
import { createOrder, getQuote, verifyPayment } from '@/api/shop'
import { AddressFields } from '@/components/checkout/AddressFields'
import { CouponField, OrderSummary } from '@/components/checkout/OrderSummary'
import { EmptyState } from '@/components/feedback/EmptyState'
import { FormError } from '@/components/feedback/ErrorState'
import { PageSkeleton } from '@/components/feedback/Skeletons'
import { Button } from '@/components/ui/Button'
import { buttonStyles } from '@/components/ui/buttonStyles'
import { Choice } from '@/components/ui/Choice'
import { Container } from '@/components/ui/Container'
import { Input } from '@/components/ui/Input'
import { Modal } from '@/components/ui/Modal'
import { Seo } from '@/components/ui/Seo'
import { useMe } from '@/hooks/useAuth'
import { useCart } from '@/store/shop'
import type { Order, User } from '@/types'
import { formatPrice } from '@/utils/format'
import { POLICY } from '@/utils/site'
import { addressSchema, emailField } from '@/utils/validation'

const schema = addressSchema.extend({
  email: emailField,
  shippingMethod: z.enum(['standard', 'express']),
  payment: z.enum(['online', 'cod']),
})
type CheckoutValues = z.infer<typeof schema>

export default function CheckoutPage() {
  const cart = useCart()
  const me = useMe()

  if (cart.items.length === 0) {
    return (
      <Container>
        <Seo title="Checkout" noindex />
        <EmptyState
          icon={ShoppingBag}
          title="Your cart is empty."
        page
          text="Add something to your cart before checking out."
          action={
            <Link to="/shop" className={buttonStyles()}>
              Start shopping
            </Link>
          }
        />
      </Container>
    )
  }
  if (me.isPending) return <PageSkeleton />
  return <CheckoutForm user={me.data ?? null} />
}

function CheckoutForm({ user }: { user: User | null }) {
  const cart = useCart()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const saved = user?.addresses[0]
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      email: user?.email ?? '',
      name: saved?.name ?? user?.name ?? '',
      phone: saved?.phone ?? user?.phone ?? '',
      line1: saved?.line1 ?? '',
      line2: saved?.line2 ?? '',
      city: saved?.city ?? '',
      state: saved?.state ?? '',
      pincode: saved?.pincode ?? '',
      shippingMethod: 'standard' as const,
      payment: 'online' as const,
    },
  })
  const [shippingMethod, payment] = useWatch({ control: form.control, name: ['shippingMethod', 'payment'] })
  const [coupon, setCoupon] = useState<string>()
  const [paying, setPaying] = useState<Order | null>(null)
  // One key per checkout: if "Place order" is sent twice, the backend returns the first order
  const [idempotencyKey] = useState(() => crypto.randomUUID())
  const items = cart.items.map((i) => ({ productId: i.productId, color: i.color, size: i.size, quantity: i.quantity }))

  const quote = useQuery({
    queryKey: ['quote', items, coupon, shippingMethod],
    queryFn: () => getQuote({ items, coupon, shippingMethod }),
  })
  const applyCoupon = useMutation({
    mutationFn: (code: string) => getQuote({ items, coupon: code, shippingMethod }),
    onSuccess: (q) => setCoupon(q.coupon),
  })

  function finish(order: Order) {
    navigate(`/order-confirmed/${order.id}`, { state: { order } })
    cart.clear()
    queryClient.invalidateQueries({ queryKey: ['orders'] })
  }

  const placeOrder = useMutation({
    mutationFn: (v: CheckoutValues) =>
      createOrder(
        {
          customer: { name: v.name, email: v.email, phone: v.phone },
          address: { name: v.name, phone: v.phone, line1: v.line1, line2: v.line2, city: v.city, state: v.state, pincode: v.pincode },
          shippingMethod: v.shippingMethod,
          payment: v.payment,
          coupon,
          items,
        },
        idempotencyKey,
      ),
    onSuccess: (order) => (order.payment.status === 'pending' ? setPaying(order) : finish(order)),
  })

  // In the live store, open the payment gateway's checkout here (for example Razorpay) and
  // let the backend verify its signature. Card and UPI details never pass through this app.
  const pay = useMutation({ mutationFn: (order: Order) => verifyPayment(order.id), onSuccess: finish })

  const total = quote.data ? formatPrice(quote.data.total) : '…'
  const placeLabel = payment === 'cod' ? 'Place order' : 'Continue to payment'

  return (
    <Container className="pt-8 pb-32 md:pt-12 lg:pb-16">
      <Seo title="Checkout" noindex />
      <h1 className="font-heading text-h1">Checkout</h1>
      {!user && (
        <p className="mt-2 text-muted">
          Checking out as a guest.{' '}
          <Link to="/login?next=/checkout" className="font-semibold text-charcoal underline underline-offset-4">
            Sign in
          </Link>{' '}
          for faster checkout.
        </p>
      )}

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <FormProvider {...form}>
          <form id="checkout-form" noValidate onSubmit={form.handleSubmit((v) => placeOrder.mutate(v))} className="grid content-start gap-10 lg:col-span-7">
            <section aria-labelledby="contact-title">
              <h2 id="contact-title" className="font-heading text-h3">
                Contact
              </h2>
              <Input
                className="mt-5"
                label="Email"
                type="email"
                autoComplete="email"
                hint="For your order confirmation"
                {...form.register('email')}
                error={form.formState.errors.email?.message}
              />
            </section>

            <section aria-labelledby="address-title">
              <h2 id="address-title" className="mb-5 font-heading text-h3">
                Delivery address
              </h2>
              <AddressFields />
            </section>

            <fieldset>
              <legend className="mb-5 font-heading text-h3">Delivery method</legend>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                <Choice
                  card
                  type="radio"
                  value="standard"
                  {...form.register('shippingMethod')}
                  label={`Standard · ${quote.data && shippingMethod === 'standard' ? (quote.data.shipping ? formatPrice(quote.data.shipping) : 'Free') : `Free over ${formatPrice(POLICY.freeShippingFrom)}`}`}
                  hint={`Arrives in ${POLICY.deliveryDays}`}
                />
                <Choice
                  card
                  type="radio"
                  value="express"
                  {...form.register('shippingMethod')}
                  label={`Express · ${formatPrice(POLICY.expressFee)}`}
                  hint={`Arrives in ${POLICY.expressDays}`}
                />
              </div>
            </fieldset>

            <fieldset>
              <legend className="mb-5 font-heading text-h3">Payment</legend>
              <div className="grid gap-3">
                <Choice
                  card
                  type="radio"
                  value="online"
                  {...form.register('payment')}
                  label="UPI, card or net banking"
                  hint="Paid securely on our payment gateway. We never see or store your card details."
                />
                <Choice card type="radio" value="cod" {...form.register('payment')} label="Cash on Delivery" hint="Pay in cash or by UPI when your order arrives." />
              </div>
            </fieldset>

            {placeOrder.isError && <FormError error={placeOrder.error} />}
            <Button type="submit" size="lg" loading={placeOrder.isPending} disabled={!quote.data} className="hidden lg:flex">
              {placeLabel} · {total}
            </Button>
          </form>
        </FormProvider>

        <aside className="lg:col-span-5" aria-label="Order summary">
          <div className="lg:sticky lg:top-6">
            <OrderSummary
              items={cart.items}
              quote={quote}
              coupon={
                <CouponField
                  applied={coupon}
                  onApply={(code) => applyCoupon.mutate(code)}
                  onRemove={() => {
                    setCoupon(undefined)
                    applyCoupon.reset()
                  }}
                  pending={applyCoupon.isPending}
                  error={applyCoupon.error}
                />
              }
            />
          </div>
        </aside>
      </div>

      {/* Thumb-friendly bar on phones */}
      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-light-grey bg-white p-4 lg:hidden">
        <div className="flex items-center gap-4">
          <div>
            <p className="text-xs text-muted">Total</p>
            <p className="font-semibold tabular-nums">{total}</p>
          </div>
          <Button type="submit" form="checkout-form" size="lg" className="flex-1" loading={placeOrder.isPending} disabled={!quote.data}>
            {placeLabel}
          </Button>
        </div>
      </div>

      <Modal open={paying !== null} onClose={() => setPaying(null)} title="Secure payment">
        {paying && (
          <div className="grid gap-5">
            <p>
              Order {paying.number} · <strong className="font-semibold">{formatPrice(paying.total)}</strong>
            </p>
            {USE_MOCK && (
              <p className="border-l-4 border-info bg-off-white p-3 text-sm">
                Sample payment. In the live store this step opens the payment gateway's secure page, so card and UPI details never reach this site.
              </p>
            )}
            {pay.isError && <FormError error={pay.error} />}
            <Button size="lg" loading={pay.isPending} onClick={() => pay.mutate(paying)}>
              Pay {formatPrice(paying.total)}
            </Button>
            <Button variant="ghost" onClick={() => setPaying(null)}>
              Cancel
            </Button>
          </div>
        )}
      </Modal>
    </Container>
  )
}
