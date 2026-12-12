import { Link, useParams } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import { ArrowLeft } from 'lucide-react'
import { getOrder } from '@/api/shop'
import { ErrorState } from '@/components/feedback/ErrorState'
import { TableSkeleton } from '@/components/feedback/Skeletons'
import { OrderDetails, StatusBadge, StatusTimeline } from '@/components/orders/OrderDetails'
import { Seo } from '@/components/ui/Seo'
import { formatDate } from '@/utils/format'

export default function OrderDetailPage() {
  const { id = '' } = useParams()
  const order = useQuery({ queryKey: ['orders', id], queryFn: () => getOrder(id) })

  return (
    <section>
      <Seo title="Order details" noindex />
      <Link to="/account/orders" className="inline-flex items-center gap-1.5 text-sm font-medium hover:underline">
        <ArrowLeft className="size-4" aria-hidden="true" /> All orders
      </Link>
      {order.isPending ? (
        <div className="mt-6">
          <TableSkeleton rows={4} columns={3} />
        </div>
      ) : order.isError ? (
        <ErrorState error={order.error} onRetry={() => order.refetch()} />
      ) : (
        <>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <h2 className="font-heading text-h3">{order.data.number}</h2>
            <StatusBadge status={order.data.status} />
          </div>
          <p className="mt-1 text-sm text-muted">Placed on {formatDate(order.data.createdAt)}</p>
          <div className="mt-6 max-w-xl">
            <StatusTimeline status={order.data.status} />
          </div>
          <div className="mt-8">
            <OrderDetails order={order.data} />
          </div>
        </>
      )}
    </section>
  )
}
