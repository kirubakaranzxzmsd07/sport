import type { Order, OrderStatus } from '@/types'

export const STATUS: Record<OrderStatus, { label: string; dot: string }> = {
  placed: { label: 'Placed', dot: 'bg-info' },
  packed: { label: 'Packed', dot: 'bg-info' },
  shipped: { label: 'Shipped', dot: 'bg-warning' },
  delivered: { label: 'Delivered', dot: 'bg-success' },
  cancelled: { label: 'Cancelled', dot: 'bg-error' },
}

export const STATUS_OPTIONS = Object.entries(STATUS).map(([value, s]) => ({ value: value as OrderStatus, label: s.label }))

export function paymentLabel(order: Order) {
  if (order.payment.method === 'cod') return 'Cash on Delivery'
  return order.payment.status === 'paid' ? 'Paid online' : 'Payment pending'
}
