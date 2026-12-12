import { Link, useSearchParams } from 'react-router'
import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { getAdminOrders } from '@/api/admin'
import { AdminHeader, Table, Td, Th } from '@/components/admin/AdminUi'
import { EmptyState } from '@/components/feedback/EmptyState'
import { ErrorState } from '@/components/feedback/ErrorState'
import { TableSkeleton } from '@/components/feedback/Skeletons'
import { StatusBadge } from '@/components/orders/OrderDetails'
import { Seo } from '@/components/ui/Seo'
import { cn } from '@/utils/cn'
import { formatDate, formatPrice } from '@/utils/format'
import { paymentLabel, STATUS_OPTIONS } from '@/utils/orders'

export default function OrdersPage() {
  const [params, setParams] = useSearchParams()
  const status = params.get('status') ?? ''
  const orders = useQuery({ queryKey: ['admin', 'orders', status], queryFn: () => getAdminOrders(status), placeholderData: keepPreviousData })
  const tabs = [{ value: '', label: 'All' }, ...STATUS_OPTIONS]

  return (
    <>
      <Seo title="Orders" noindex />
      <AdminHeader title="Orders" text="Every order, newest first. Open one to update its status." />
      <div role="group" aria-label="Filter by status" className="mb-4 flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <button
            key={tab.value}
            type="button"
            aria-pressed={status === tab.value}
            onClick={() => setParams(tab.value ? { status: tab.value } : {})}
            className={cn(
              'h-9 cursor-pointer rounded-sm border px-3 text-sm font-medium transition-colors',
              status === tab.value ? 'border-charcoal bg-charcoal text-white' : 'border-steel bg-white hover:border-charcoal',
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {orders.isPending ? (
        <TableSkeleton rows={8} columns={6} />
      ) : orders.isError ? (
        <ErrorState error={orders.error} onRetry={() => orders.refetch()} />
      ) : orders.data.length === 0 ? (
        <EmptyState title="No orders with this status." />
      ) : (
        <div className={cn('transition-opacity', orders.isPlaceholderData && 'opacity-60')}>
          <Table className="min-w-[52rem]">
            <thead>
              <tr>
                <Th>Order</Th>
                <Th>Date</Th>
                <Th>Customer</Th>
                <Th className="text-right">Items</Th>
                <Th>Payment</Th>
                <Th>Status</Th>
                <Th className="text-right">Total</Th>
              </tr>
            </thead>
            <tbody>
              {orders.data.map((o) => (
                <tr key={o.id}>
                  <Td>
                    <Link to={`/admin/orders/${o.id}`} className="font-semibold underline-offset-4 hover:underline">
                      {o.number}
                    </Link>
                  </Td>
                  <Td className="text-muted">{formatDate(o.createdAt)}</Td>
                  <Td>
                    {o.customer.name}
                    <span className="block text-xs text-muted">{o.customer.email}</span>
                  </Td>
                  <Td className="text-right tabular-nums">{o.items.reduce((n, i) => n + i.quantity, 0)}</Td>
                  <Td>{paymentLabel(o)}</Td>
                  <Td>
                    <StatusBadge status={o.status} />
                  </Td>
                  <Td className="text-right tabular-nums">{formatPrice(o.total)}</Td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      )}
    </>
  )
}
