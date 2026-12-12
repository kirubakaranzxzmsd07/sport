import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { read, write } from '@/services/storage'
import type { CartItem } from '@/types'
import { MAX_QUANTITY } from '@/utils/site'
import { CartContext, UiContext, WishlistContext, type CartValue, type Toast, type UiValue, type WishlistValue } from './shop'

// Cart and wishlist live in the browser so guests keep them between visits.
// Prices here are only for display; the backend re-checks everything at checkout.
export function ShopProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => read('pace-cart', []))
  const [ids, setIds] = useState<string[]>(() => read('pace-wishlist', []))
  const [cartOpen, setCartOpen] = useState(false)
  const [toasts, setToasts] = useState<Toast[]>([])

  useEffect(() => write('pace-cart', items), [items])
  useEffect(() => write('pace-wishlist', ids), [ids])

  const cart = useMemo<CartValue>(
    () => ({
      items,
      count: items.reduce((n, i) => n + i.quantity, 0),
      subtotal: items.reduce((n, i) => n + i.price * i.quantity, 0),
      mrp: items.reduce((n, i) => n + (i.originalPrice ?? i.price) * i.quantity, 0),
      add: (item) =>
        setItems((list) =>
          list.some((i) => i.key === item.key)
            ? list.map((i) => (i.key === item.key ? { ...i, quantity: Math.min(MAX_QUANTITY, i.quantity + item.quantity) } : i))
            : [...list, item],
        ),
      setQuantity: (key, quantity) =>
        setItems((list) => list.map((i) => (i.key === key ? { ...i, quantity: Math.max(1, Math.min(MAX_QUANTITY, quantity)) } : i))),
      remove: (key) => setItems((list) => list.filter((i) => i.key !== key)),
      clear: () => setItems([]),
    }),
    [items],
  )

  const wishlist = useMemo<WishlistValue>(
    () => ({
      ids,
      has: (id) => ids.includes(id),
      toggle: (id) => {
        const saved = !ids.includes(id)
        setIds((list) => (saved ? [...list, id] : list.filter((x) => x !== id)))
        return saved
      },
    }),
    [ids],
  )

  const toast = useCallback((message: string) => {
    const id = Date.now() + Math.random()
    setToasts((list) => [...list.slice(-2), { id, message }])
    setTimeout(() => setToasts((list) => list.filter((t) => t.id !== id)), 4000)
  }, [])

  const ui = useMemo<UiValue>(() => ({ cartOpen, setCartOpen, toasts, toast }), [cartOpen, toasts, toast])

  return (
    <UiContext value={ui}>
      <CartContext value={cart}>
        <WishlistContext value={wishlist}>{children}</WishlistContext>
      </CartContext>
    </UiContext>
  )
}
