// Working brand name. To rename, change it here and in index.html.
export const SITE_NAME = 'PACE'
export const SITE_URL = import.meta.env.VITE_SITE_URL ?? 'http://localhost:5173'

// Delivery and returns rules shown to shoppers. Confirm them with the business:
// the backend always has the final say on what is charged.
export const POLICY = {
  freeShippingFrom: 999,
  shippingFee: 99,
  expressFee: 149,
  deliveryDays: '3–6 working days',
  expressDays: '1–2 working days',
  returnDays: 30,
}

export const NAV = [
  { label: 'Running', to: '/shop/running' },
  { label: 'Football', to: '/shop/football' },
  { label: 'Cricket', to: '/shop/cricket' },
  { label: 'Badminton', to: '/shop/badminton' },
  { label: 'Training', to: '/shop/training' },
  { label: 'Accessories', to: '/shop/accessories' },
  { label: 'Sale', to: '/shop?sale=true' },
]

export const MAX_QUANTITY = 10

// Shown on the Help page. Replace with the store's real details before launch.
export const CONTACT = {
  email: 'support@example.com',
  phone: '+91 00000 00000',
  hours: 'Monday to Saturday, 10am to 7pm',
}

// Only follow ?next= links that stay on this site
export function safeNext(next: string | null) {
  return next?.startsWith('/') && !next.startsWith('//') ? next : null
}

// Price filter options on the shop page
export const PRICES = [
  { label: 'Under ₹1,000', min: undefined, max: 999 },
  { label: '₹1,000 – ₹2,999', min: 1000, max: 2999 },
  { label: '₹3,000 – ₹4,999', min: 3000, max: 4999 },
  { label: '₹5,000 and above', min: 5000, max: undefined },
]
