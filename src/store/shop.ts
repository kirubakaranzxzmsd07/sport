import { createContext, useContext } from 'react'
import type { CartItem } from '@/types'

export type CartValue = {
  items: CartItem[]
  count: number
  subtotal: number
  mrp: number
  add: (item: CartItem) => void
  setQuantity: (key: string, quantity: number) => void
  remove: (key: string) => void
  clear: () => void
}

export type WishlistValue = {
  ids: string[]
  has: (id: string) => boolean
  toggle: (id: string) => boolean // returns true when the item is now saved
}

export type Toast = { id: number; message: string }

export type UiValue = {
  cartOpen: boolean
  setCartOpen: (open: boolean) => void
  toasts: Toast[]
  toast: (message: string) => void
}

export const CartContext = createContext<CartValue | null>(null)
export const WishlistContext = createContext<WishlistValue | null>(null)
export const UiContext = createContext<UiValue | null>(null)

function useRequired<T>(value: T | null, name: string) {
  if (!value) throw new Error(`${name} must be used inside <ShopProvider>`)
  return value
}

export const useCart = () => useRequired(useContext(CartContext), 'useCart')
export const useWishlist = () => useRequired(useContext(WishlistContext), 'useWishlist')
export const useUi = () => useRequired(useContext(UiContext), 'useUi')
