const inr = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

const date = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })

// 2499 -> "₹2,499"
export function formatPrice(amount: number) {
  return inr.format(amount)
}

// Rounded down so a discount is never shown bigger than it really is
export function discountPercent(price: number, originalPrice: number) {
  return Math.floor((1 - price / originalPrice) * 100)
}

export function formatDate(iso: string) {
  return date.format(new Date(iso))
}

export function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}
