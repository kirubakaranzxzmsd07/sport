export type ProductKind =
  | 'shoe'
  | 'boot'
  | 'tee'
  | 'shorts'
  | 'ball'
  | 'cricketball'
  | 'bat'
  | 'racket'
  | 'shuttle'
  | 'bottle'
  | 'bag'
  | 'cap'
  | 'mat'
  | 'socks'

export type Colour = { name: string; hex: string; images?: string[] } // images: photos of this colour

export type Variant = { sku: string; color: string; size: string; stock: number }

export type Product = {
  id: string
  slug: string
  name: string
  brand: string
  category: string
  kind: ProductKind
  price: number
  originalPrice?: number
  colors: Colour[]
  sizes: string[]
  variants: Variant[]
  images: string[] // real photo URLs, empty until photography is ready
  description: string
  specs: { label: string; value: string }[]
  featured: boolean
  popularity: number
  createdAt: string
}

export type Category = { slug: string; name: string; kind: ProductKind; productCount: number }

export type SortOption = 'popular' | 'newest' | 'price-asc' | 'price-desc'

export type ProductQuery = {
  category?: string
  q?: string
  brand?: string[]
  size?: string[]
  color?: string[]
  minPrice?: number
  maxPrice?: number
  inStock?: boolean
  sale?: boolean
  featured?: boolean
  ids?: string[]
  sort?: SortOption
  page?: number
  pageSize?: number
}

export type ProductList = {
  items: Product[]
  total: number
  page: number
  pageSize: number
  facets: { brands: string[]; sizes: string[]; colors: Colour[] }
}

export type CartItem = {
  key: string
  productId: string
  slug: string
  name: string
  brand: string
  kind: ProductKind
  image?: string
  color: string
  colorHex: string
  size: string
  price: number
  originalPrice?: number
  quantity: number
}

export type Address = {
  id: string
  name: string
  phone: string
  line1: string
  line2?: string
  city: string
  state: string
  pincode: string
}

export type User = {
  id: string
  name: string
  email: string
  phone?: string
  role: 'customer' | 'admin'
  addresses: Address[]
  createdAt: string
}

export type Quote = {
  mrp: number
  discount: number
  subtotal: number
  couponDiscount: number
  coupon?: string
  shipping: number
  total: number
}

export type ShippingMethod = 'standard' | 'express'
export type PaymentMethod = 'online' | 'cod'
export type OrderStatus = 'placed' | 'packed' | 'shipped' | 'delivered' | 'cancelled'

export type OrderLine = Pick<CartItem, 'productId' | 'name' | 'brand' | 'kind' | 'color' | 'colorHex' | 'size' | 'price' | 'quantity'>

export type Order = Quote & {
  id: string
  number: string
  createdAt: string
  status: OrderStatus
  userId?: string
  customer: { name: string; email: string; phone: string }
  address: Omit<Address, 'id'>
  items: OrderLine[]
  shippingMethod: ShippingMethod
  payment: { method: PaymentMethod; status: 'pending' | 'paid' | 'cod' }
}

export type CheckoutItem = { productId: string; color: string; size: string; quantity: number }

export type CheckoutInput = {
  customer: { name: string; email: string; phone: string }
  address: Omit<Address, 'id'>
  shippingMethod: ShippingMethod
  payment: PaymentMethod
  coupon?: string
  items: CheckoutItem[]
}

export type LowStockItem = { sku: string; product: string; slug: string; color: string; size: string; stock: number }

export type AdminStats = {
  totalSales: number
  totalOrders: number
  totalCustomers: number
  lowStockCount: number
  salesByDay: { date: string; total: number }[]
  recentOrders: Order[]
  lowStock: LowStockItem[]
  topProducts: { name: string; slug: string; units: number; revenue: number }[]
  ordersByStatus: { status: OrderStatus; count: number }[]
}

export type Customer = { id: string; name: string; email: string; orders: number; spent: number; createdAt: string }

export type ProductInput = Pick<
  Product,
  'name' | 'brand' | 'category' | 'kind' | 'price' | 'originalPrice' | 'description' | 'colors' | 'sizes' | 'featured'
>
