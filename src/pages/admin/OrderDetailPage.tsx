import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { ArrowLeft } from 'lucide-react'
import { getAdminOrder, updateOrderStatus } from '@/api/admin'
import { AdminHeader } from '@/components/admin/AdminUi'
import { ErrorState, FormError } from '@/components/feedback/ErrorState'
import { TableSkeleton } from '@/components/feedback/Skeletons'
import { OrderDetails, StatusBadge } from '@/components/orders/OrderDetails'
import { Button } from '@/components/ui/Button'
import { Select } from '@/components/ui/Select'
import { Seo } from '@/components/ui/Seo'
import { useUi } from '@/store/shop'
import type { Order, OrderStatus } from '@/types'
import { formatDate } from '@/utils/format'
import { STATUS_OPTIONS } from '@/utils/orders'

export default function OrderDetailPage() {
  const { id = '' } = useParams()
  const order = useQuery({ queryKey: ['admin', 'order', id], queryFn: () => getAdminOrder(id) })

  return (
    <>
      <Seo title="Order" noindex />
      <Link to="/admin/orders" className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium hover:underline">
        <ArrowLeft className="size-4" aria-hidden="true" /> All orders
      </Link>
      {order.isPending ? (
        <TableSkeleton rows={6} columns={3} />
      ) : order.isError ? (
        <ErrorState error={order.error} onRetry={() => order.refetch()} />
      ) : (
        <OrderAdmin order={order.data} />
      )}
    </>
  )
}

function OrderAdmin({ order }: { order: Order }) {
  const queryClient = useQueryClient()
  const { toast } = useUi()
  const [status, setStatus] = useState<OrderStatus>(order.status)
  const save = useMutation({
    mutationFn: () => updateOrderStatus(order.id, status),
    onSuccess: (updated) => {
      queryClient.setQueryData(['admin', 'order', order.id], updated)
      queryClient.invalidateQueries({ queryKey: ['admin', 'orders'] })
      queryClient.invalidateQueries({ queryKey: ['admin', 'stats'] })
      toast(`${updated.number} marked as ${status}`)
    },
  })

  return (
    <>
      <AdminHeader title={order.number} text={`Placed on ${formatDate(order.createdAt)}`} actions={<StatusBadge status={order.status} />} />
      <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        <section className="border border-light-grey bg-white p-5">
          <h2 className="font-heading text-h4">Customer</h2>
          <p className="mt-3 text-sm">
            {order.customer.name}
            <br />
            {order.customer.email}
            <br />
            {order.customer.phone}
          </p>
        </section>
        <section className="grid content-start gap-4 border border-light-grey bg-white p-5">
          <h2 className="font-heading text-h4">Update status</h2>
          <div className="flex flex-wrap items-end gap-3">
            <Select label="Order status" value={status} onChange={(e) => setStatus(e.target.value as OrderStatus)} className="min-w-48 flex-1">
              {STATUS_OPTIONS.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </Select>
            <Button size="field" loading={save.isPending} disabled={status === order.status} onClick={() => save.mutate()}>
              Save
            </Button>
          </div>
          {save.isError && <FormError error={save.error} />}
        </section>
      </div>
      <OrderDetails order={order} />
    </>
  )
}
