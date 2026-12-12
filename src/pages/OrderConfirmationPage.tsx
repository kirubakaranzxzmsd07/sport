import { Link, useLocation, useParams } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import { CircleCheck } from 'lucide-react'
import { getOrder } from '@/api/shop'
import { EmptyState } from '@/components/feedback/EmptyState'
import { PageSkeleton } from '@/components/feedback/Skeletons'
import { OrderDetails } from '@/components/orders/OrderDetails'
import { buttonStyles } from '@/components/ui/buttonStyles'
import { Container } from '@/components/ui/Container'
import { Seo } from '@/components/ui/Seo'
import { useMe } from '@/hooks/useAuth'
import type { Order } from '@/types'

export default function OrderConfirmationPage() {
  const { id = '' } = useParams()
  const passed = (useLocation().state as { order?: Order } | null)?.order
  const me = useMe()
  // Coming from checkout we already have the order; signed-in users can also reload this page
  const fetched = useQuery({ queryKey: ['orders', id], queryFn: () => getOrder(id), enabled: !passed && Boolean(me.data) })
  const order = passed ?? fetched.data

  if (!order) {
    if (me.isPending || fetched.isLoading) return <PageSkeleton />
    return (
      <EmptyState
        icon={CircleCheck}
        title="Your order is placed."
        page
        text="We've emailed you the order details."
        action={
          <Link to="/shop" className={buttonStyles()}>
            Continue shopping
          </Link>
        }
      />
    )
  }

  return (
    <Container className="py-10 md:py-16">
      <Seo title="Order confirmed" noindex />
      <div className="max-w-2xl">
        <CircleCheck className="size-12 text-orange" strokeWidth={1.5} aria-hidden="true" />
        <h1 className="mt-5 font-heading text-h1">Thank you, {order.customer.name.split(' ')[0]}</h1>
        <p className="mt-3 text-lg">
          Order <strong className="font-semibold">{order.number}</strong> is confirmed. We've sent the details to {order.customer.email}.
        </p>
      </div>
      <div className="mt-10">
        <OrderDetails order={order} />
      </div>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link to="/shop" className={buttonStyles()}>
          Continue shopping
        </Link>
        {me.data && (
          <Link to="/account/orders" className={buttonStyles('outline')}>
            View my orders
          </Link>
        )}
      </div>
    </Container>
  )
}
