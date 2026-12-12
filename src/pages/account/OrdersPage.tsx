import { Link } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import { ChevronRight, Package } from 'lucide-react'
import { getMyOrders } from '@/api/shop'
import { EmptyState } from '@/components/feedback/EmptyState'
import { ErrorState } from '@/components/feedback/ErrorState'
import { TableSkeleton } from '@/components/feedback/Skeletons'
import { StatusBadge } from '@/components/orders/OrderDetails'
import { buttonStyles } from '@/components/ui/buttonStyles'
import { Seo } from '@/components/ui/Seo'
import { formatDate, formatPrice } from '@/utils/format'

export default function OrdersPage() {
  const orders = useQuery({ queryKey: ['orders'], queryFn: getMyOrders })

  return (
    <section aria-labelledby="orders-title">
      <Seo title="My orders" noindex />
      <h2 id="orders-title" className="font-heading text-h3">
        Orders
      </h2>
      <div className="mt-6">
        {orders.isPending ? (
          <TableSkeleton rows={3} columns={4} />
        ) : orders.isError ? (
          <ErrorState error={orders.error} onRetry={() => orders.refetch()} />
        ) : orders.data.length === 0 ? (
          <EmptyState
            icon={Package}
            title="No orders yet."
            text="When you place an order it will show up here."
            action={
              <Link to="/shop" className={buttonStyles()}>
                Start shopping
              </Link>
            }
          />
        ) : (
          <ul className="divide-y divide-light-grey border-y border-light-grey bg-white">
            {orders.data.map((order) => (
              <li key={order.id}>
                <Link to={`/account/orders/${order.id}`} className="flex items-center gap-4 p-4 transition-colors hover:bg-off-white md:p-5">
                  <div className="grid grid-cols-1 min-w-0 flex-1 gap-1 md:grid-cols-4 md:items-center md:gap-4">
                    <p className="font-semibold">{order.number}</p>
                    <p className="text-sm text-muted">{formatDate(order.createdAt)}</p>
                    <div>
                      <StatusBadge status={order.status} />
                    </div>
                    <p className="text-sm tabular-nums md:text-right">
                      {order.items.reduce((n, i) => n + i.quantity, 0)} items · <span className="font-semibold">{formatPrice(order.total)}</span>
                    </p>
                  </div>
                  <ChevronRight className="size-5 shrink-0 text-muted" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
