import type { AdminStats, Category, Customer, Order, OrderStatus, Product, ProductInput, ProductKind } from '@/types'
import { api } from './client'

export async function getStats() {
  const { data } = await api.get<AdminStats>('/admin/stats')
  return data
}

export async function getAdminProducts(q = '') {
  const { data } = await api.get<Product[]>('/admin/products', { params: { q } })
  return data
}

export async function getAdminProduct(id: string) {
  const { data } = await api.get<Product>(`/admin/products/${id}`)
  return data
}

export async function saveProduct(input: ProductInput, id?: string) {
  const { data } = id
    ? await api.put<Product>(`/admin/products/${id}`, input)
    : await api.post<Product>('/admin/products', input)
  return data
}

export async function deleteProduct(id: string) {
  await api.delete(`/admin/products/${id}`)
}

export async function saveCategory(input: { name: string; kind: ProductKind }) {
  const { data } = await api.post<Category>('/admin/categories', input)
  return data
}

export async function deleteCategory(slug: string) {
  await api.delete(`/admin/categories/${slug}`)
}

export async function updateStock(changes: { sku: string; stock: number }[]) {
  await api.patch('/admin/inventory', changes)
}

export async function getAdminOrders(status = '') {
  const { data } = await api.get<Order[]>('/admin/orders', { params: { status } })
  return data
}

export async function getAdminOrder(id: string) {
  const { data } = await api.get<Order>(`/admin/orders/${id}`)
  return data
}

export async function updateOrderStatus(id: string, status: OrderStatus) {
  const { data } = await api.patch<Order>(`/admin/orders/${id}`, { status })
  return data
}

export async function getCustomers() {
  const { data } = await api.get<Customer[]>('/admin/customers')
  return data
}
