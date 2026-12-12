import { Link } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import { AlertTriangle, IndianRupee, ShoppingBag, Users } from 'lucide-react'
import { getStats } from '@/api/admin'
import { AdminHeader, Panel, StatCard, Table, Td, Th } from '@/components/admin/AdminUi'
import { BarList } from '@/components/admin/BarList'
import { SalesChart } from '@/components/admin/SalesChart'
import { ErrorState } from '@/components/feedback/ErrorState'
import { StatCardSkeleton, TableSkeleton } from '@/components/feedback/Skeletons'
import { StatusBadge } from '@/components/orders/OrderDetails'
import { Seo } from '@/components/ui/Seo'
import { Skeleton } from '@/components/ui/Skeleton'
import { cn } from '@/utils/cn'
import { formatDate, formatPrice } from '@/utils/format'
import { STATUS } from '@/utils/orders'

// Every figure here comes from the API. Nothing is estimated on this page.
export default function OverviewPage() {
  const stats = useQuery({ queryKey: ['admin', 'stats'], queryFn: getStats })

  if (stats.isPending) {
    return (
      <div role="status">
        <span className="sr-only">Loading dashboard</span>
        <Skeleton className="mb-8 h-10 w-48" />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }, (_, i) => (
            <StatCardSkeleton key={i} />
          ))}
        </div>
        <Skeleton className="mt-6 h-80 w-full rounded-none" />
        <div className="mt-6">
          <TableSkeleton />
        </div>
      </div>
    )
  }
  if (stats.isError) return <ErrorState error={stats.error} onRetry={() => stats.refetch()} />

  const s = stats.data
  const week = s.salesByDay.slice(7).reduce((n, d) => n + d.total, 0)
  const lastWeek = s.salesByDay.slice(0, 7).reduce((n, d) => n + d.total, 0)
  const change = lastWeek ? Math.round(((week - lastWeek) / lastWeek) * 100) : null

  return (
    <>
      <Seo title="Admin overview" noindex />
      <AdminHeader title="Overview" text="Sales, orders and stock at a glance." />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total sales"
          icon={IndianRupee}
          value={formatPrice(s.totalSales)}
          note={
            <>
              Last 7 days {formatPrice(week)}
              {change !== null && ` (${change >= 0 ? '+' : '−'}${Math.abs(change)}% vs the 7 days before)`}
            </>
          }
        />
        <StatCard label="Total orders" icon={ShoppingBag} value={s.totalOrders.toLocaleString('en-IN')} note="Including cancelled orders" />
        <StatCard label="Total customers" icon={Users} value={s.totalCustomers.toLocaleString('en-IN')} note="Registered accounts" />
        <StatCard
          label="Low-stock variants"
          icon={AlertTriangle}
          value={s.lowStockCount.toLocaleString('en-IN')}
          note={
            <Link to="/admin/inventory" className="font-medium text-charcoal underline underline-offset-4">
              Review inventory
            </Link>
          }
        />
      </div>

      <Panel title="Sales, last 14 days" className="mt-6">
        <div className="p-5">
          <SalesChart data={s.salesByDay} />
        </div>
      </Panel>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Panel title="Best sellers">
          {s.topProducts.length === 0 ? (
            <p className="p-5 text-sm text-muted">No sales yet.</p>
          ) : (
            <BarList
              label="Units sold by product"
              rows={s.topProducts.map((p) => ({ label: p.name, value: p.units, display: `${p.units} sold · ${formatPrice(p.revenue)}` }))}
            />
          )}
        </Panel>
        <Panel title="Orders by status">
          <BarList
            label="Number of orders by status"
            rows={s.ordersByStatus.map((o) => ({ label: STATUS[o.status].label, value: o.count, display: o.count.toLocaleString('en-IN') }))}
          />
        </Panel>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="xl:col-span-8">
          <Panel
            title="Recent orders"
            action={
              <Link to="/admin/orders" className="text-sm font-medium underline underline-offset-4">
                All orders
              </Link>
            }
          >
            <Table bare>
                <thead>
                  <tr>
                    <Th>Order</Th>
                    <Th>Customer</Th>
                    <Th>Date</Th>
                    <Th>Status</Th>
                    <Th className="text-right">Total</Th>
                  </tr>
                </thead>
                <tbody>
                  {s.recentOrders.map((o) => (
                    <tr key={o.id}>
                      <Td>
                        <Link to={`/admin/orders/${o.id}`} className="font-semibold underline-offset-4 hover:underline">
                          {o.number}
                        </Link>
                      </Td>
                      <Td>{o.customer.name}</Td>
                      <Td className="text-muted">{formatDate(o.createdAt)}</Td>
                      <Td>
                        <StatusBadge status={o.status} />
                      </Td>
                      <Td className="text-right tabular-nums">{formatPrice(o.total)}</Td>
                    </tr>
                  ))}
                </tbody>
            </Table>
          </Panel>
        </div>
        <div className="xl:col-span-4">
          <Panel
            title="Low stock"
            action={
              <Link to="/admin/inventory" className="text-sm font-medium underline underline-offset-4">
                Inventory
              </Link>
            }
          >
            {s.lowStock.length === 0 ? (
              <p className="p-5 text-sm text-muted">Everything is well stocked.</p>
            ) : (
              <ul className="divide-y divide-light-grey">
                {s.lowStock.map((item) => (
                  <li key={item.sku} className="flex items-center justify-between gap-4 px-5 py-3 text-sm">
                    <div className="min-w-0">
                      <p className="truncate font-medium">{item.product}</p>
                      <p className="text-muted">
                        {item.color} · {item.size}
                      </p>
                    </div>
                    <p className="flex shrink-0 items-center gap-2 tabular-nums">
                      <span className={cn('size-2 rounded-full', item.stock === 0 ? 'bg-error' : 'bg-warning')} aria-hidden="true" />
                      {item.stock === 0 ? 'Out of stock' : `${item.stock} left`}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </Panel>
        </div>
      </div>
    </>
  )
}
