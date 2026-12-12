import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { getCustomers } from '@/api/admin'
import { AdminHeader, Table, Td, Th } from '@/components/admin/AdminUi'
import { EmptyState } from '@/components/feedback/EmptyState'
import { ErrorState } from '@/components/feedback/ErrorState'
import { TableSkeleton } from '@/components/feedback/Skeletons'
import { Seo } from '@/components/ui/Seo'
import { formatDate, formatPrice } from '@/utils/format'

export default function CustomersPage() {
  const customers = useQuery({ queryKey: ['admin', 'customers'], queryFn: getCustomers })
  const [text, setText] = useState('')
  const rows = (customers.data ?? []).filter((c) => `${c.name} ${c.email}`.toLowerCase().includes(text.toLowerCase()))

  return (
    <>
      <Seo title="Customers" noindex />
      <AdminHeader title="Customers" text="Registered customers and what they've ordered." />
      <div className="mb-4 w-full max-w-sm">
        <label htmlFor="customer-search" className="sr-only">
          Search customers
        </label>
        <input
          id="customer-search"
          type="search"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Search by name or email"
          className="h-11 w-full rounded-sm border border-steel bg-white px-3 text-base placeholder:text-muted md:text-sm"
        />
      </div>
      {customers.isPending ? (
        <TableSkeleton rows={8} columns={5} />
      ) : customers.isError ? (
        <ErrorState error={customers.error} onRetry={() => customers.refetch()} />
      ) : rows.length === 0 ? (
        <EmptyState title="No customers found." />
      ) : (
        <Table>
          <thead>
            <tr>
              <Th>Name</Th>
              <Th>Email</Th>
              <Th className="text-right">Orders</Th>
              <Th className="text-right">Total spent</Th>
              <Th>Joined</Th>
            </tr>
          </thead>
          <tbody>
            {rows.map((c) => (
              <tr key={c.id}>
                <Td className="font-medium">{c.name}</Td>
                <Td className="text-muted">{c.email}</Td>
                <Td className="text-right tabular-nums">{c.orders}</Td>
                <Td className="text-right tabular-nums">{formatPrice(c.spent)}</Td>
                <Td className="text-muted">{formatDate(c.createdAt)}</Td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </>
  )
}
