import { useSyncExternalStore } from 'react'

function subscribe(onChange: () => void) {
  window.addEventListener('scroll', onChange, { passive: true })
  return () => window.removeEventListener('scroll', onChange)
}

// True once the page is scrolled further down than `distance` pixels
export function useScrolledPast(distance: number) {
  return useSyncExternalStore(subscribe, () => window.scrollY > distance)
}
