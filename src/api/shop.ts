import type { Address, CheckoutInput, CheckoutItem, Order, Quote, ShippingMethod, User } from '@/types'
import { api } from './client'

// Prices, discounts and delivery are always worked out by the backend
export async function getQuote(input: { items: CheckoutItem[]; coupon?: string; shippingMethod: ShippingMethod }) {
  const { data } = await api.post<Quote>('/checkout/quote', input)
  return data
}

// The idempotency key makes a repeated request return the same order instead of a second one
export async function createOrder(input: CheckoutInput, idempotencyKey: string) {
  const { data } = await api.post<Order>('/orders', input, { headers: { 'Idempotency-Key': idempotencyKey } })
  return data
}

export async function verifyPayment(orderId: string) {
  const { data } = await api.post<Order>('/payments/verify', { orderId })
  return data
}

export async function getMyOrders() {
  const { data } = await api.get<Order[]>('/orders')
  return data
}

export async function getOrder(id: string) {
  const { data } = await api.get<Order>(`/orders/${id}`)
  return data
}

export async function updateProfile(input: { name: string; phone?: string }) {
  const { data } = await api.patch<User>('/account/profile', input)
  return data
}

export async function saveAddress(address: Omit<Address, 'id'>, id?: string) {
  const { data } = id
    ? await api.put<User>(`/account/addresses/${id}`, address)
    : await api.post<User>('/account/addresses', address)
  return data
}

export async function deleteAddress(id: string) {
  const { data } = await api.delete<User>(`/account/addresses/${id}`)
  return data
}

export async function subscribe(email: string) {
  await api.post('/newsletter', { email })
}
