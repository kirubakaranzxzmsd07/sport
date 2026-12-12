import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { getCategories, getProduct, getProducts, getRelated } from '@/api/products'
import type { ProductQuery } from '@/types'

export function useProducts(query: ProductQuery, enabled = true) {
  return useQuery({
    queryKey: ['products', query],
    queryFn: ({ signal }) => getProducts(query, signal),
    placeholderData: keepPreviousData,
    enabled,
  })
}

export function useProduct(slug: string) {
  return useQuery({ queryKey: ['product', slug], queryFn: ({ signal }) => getProduct(slug, signal) })
}

export function useRelated(slug: string) {
  return useQuery({ queryKey: ['related', slug], queryFn: ({ signal }) => getRelated(slug, signal) })
}

export function useCategories() {
  return useQuery({ queryKey: ['categories'], queryFn: ({ signal }) => getCategories(signal), staleTime: 5 * 60_000 })
}
