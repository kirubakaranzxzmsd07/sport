import type { Category, Product, ProductList, ProductQuery } from '@/types'
import { api } from './client'

export async function getProducts(query: ProductQuery, signal?: AbortSignal) {
  const params = {
    ...query,
    brand: query.brand?.join(','),
    size: query.size?.join(','),
    color: query.color?.join(','),
    ids: query.ids?.join(','),
  }
  const { data } = await api.get<ProductList>('/products', { params, signal })
  return data
}

export async function getProduct(slug: string, signal?: AbortSignal) {
  const { data } = await api.get<Product>(`/products/${slug}`, { signal })
  return data
}

export async function getRelated(slug: string, signal?: AbortSignal) {
  const { data } = await api.get<Product[]>(`/products/${slug}/related`, { signal })
  return data
}

export async function getCategories(signal?: AbortSignal) {
  const { data } = await api.get<Category[]>('/categories', { signal })
  return data
}
