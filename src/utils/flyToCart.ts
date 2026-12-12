export const FLY_EVENT = 'fly-to-cart'
export type FlyStart = { x: number; y: number; color: string }

// Starts the "flies to the cart" animation from an element (see CartFly in the header).
// Returns false when the visitor prefers reduced motion, so the caller can skip waiting for it.
export function flyToCart(from: Element, color: string) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  const box = from.getBoundingClientRect()
  const detail: FlyStart = { x: box.left + box.width / 2, y: box.top + box.height / 2, color }
  window.dispatchEvent(new CustomEvent(FLY_EVENT, { detail }))
  return true
}
