// Fake backend for development. It answers the same URLs the FastAPI app will, after a short
// delay so loading states show. Add ?fail=network or ?fail=server to the page URL to test errors.
import { AxiosError, CanceledError, type AxiosResponse, type InternalAxiosRequestConfig } from 'axios'
import { read, write } from '@/services/storage'
import type {
  Address,
  CheckoutInput,
  CheckoutItem,
  Order,
  OrderStatus,
  Product,
  ProductInput,
  ProductKind,
  Quote,
  ShippingMethod,
  User,
} from '@/types'
import { formatPrice, slugify } from '@/utils/format'
import { POLICY } from '@/utils/site'
import { COUPONS, createSampleData } from './data'
import { addPhotos } from './photos'

type Db = ReturnType<typeof createSampleData>
type Ctx = { params: Record<string, string>; query: URLSearchParams; body: Record<string, unknown>; key: string }

const DB_KEY = 'pace-sample-db-v1'
const SESSION_KEY = 'pace-sample-session'
const db: Db = read<Db | null>(DB_KEY, null) ?? createSampleData()
let session = read<string | null>(SESSION_KEY, null)
const save = () => write(DB_KEY, db)

class HttpError extends Error {
  status: number
  constructor(status: number, message: string) {
    super(message)
    this.status = status
  }
}

const sum = (values: number[]) => values.reduce((a, b) => a + b, 0)
const unique = (values: string[]) => [...new Set(values)]

function me(): User {
  const user = db.users.find((u) => u.id === session)
  if (!user) throw new HttpError(401, 'Your session has expired. Please sign in again.')
  return user
}

function admin() {
  if (me().role !== 'admin') throw new HttpError(403, 'You do not have access to this page.')
}

function productBy(field: 'id' | 'slug', value: string) {
  const product = db.products.find((p) => p[field] === value)
  if (!product) throw new HttpError(404, 'This product is no longer available.')
  return product
}

function orderById(id: string) {
  const order = db.orders.find((o) => o.id === id)
  if (!order) throw new HttpError(404, 'Order not found.')
  return order
}

function listProducts(q: URLSearchParams) {
  const list = (key: string) => q.get(key)?.split(',').filter(Boolean) ?? []
  const text = q.get('q')?.toLowerCase().trim()
  const ids = list('ids')
  let items = db.products.filter(
    (p) =>
      (!q.get('category') || p.category === q.get('category')) &&
      (!text || `${p.name} ${p.brand} ${p.category}`.toLowerCase().includes(text)) &&
      (!ids.length || ids.includes(p.id)) &&
      (q.get('featured') !== 'true' || p.featured) &&
      (q.get('sale') !== 'true' || (p.originalPrice ?? 0) > p.price),
  )
  // Options are worked out before the brand, size, colour and price filters so they don't disappear
  const facets = {
    brands: unique(items.map((p) => p.brand)).sort(),
    sizes: unique(items.flatMap((p) => p.sizes)),
    colors: unique(items.flatMap((p) => p.colors.map((c) => c.name))).map(
      (name) => items.flatMap((p) => p.colors).find((c) => c.name === name)!,
    ),
  }
  const [brands, sizes, colors] = [list('brand'), list('size'), list('color')]
  const min = Number(q.get('minPrice') ?? 0)
  const max = Number(q.get('maxPrice') ?? Infinity)
  items = items.filter(
    (p) =>
      (!brands.length || brands.includes(p.brand)) &&
      (!sizes.length || p.sizes.some((s) => sizes.includes(s))) &&
      (!colors.length || p.colors.some((c) => colors.includes(c.name))) &&
      p.price >= min &&
      p.price <= max &&
      (q.get('inStock') !== 'true' || p.variants.some((v) => v.stock > 0)),
  )
  const sorters: Record<string, (a: Product, b: Product) => number> = {
    newest: (a, b) => b.createdAt.localeCompare(a.createdAt),
    'price-asc': (a, b) => a.price - b.price,
    'price-desc': (a, b) => b.price - a.price,
    popular: (a, b) => b.popularity - a.popularity,
  }
  items = [...items].sort(sorters[q.get('sort') ?? 'popular'] ?? sorters.popular)
  const pageSize = Number(q.get('pageSize') ?? 12)
  const page = Math.max(1, Number(q.get('page') ?? 1))
  return { items: items.slice((page - 1) * pageSize, page * pageSize), total: items.length, page, pageSize, facets }
}

function quote(items: CheckoutItem[], code: string | undefined, method: ShippingMethod): Quote {
  if (!items?.length) throw new HttpError(400, 'Your cart is empty.')
  const lines = items.map((item) => {
    const p = productBy('id', item.productId)
    const v = p.variants.find((x) => x.color === item.color && x.size === item.size)
    if (!v || v.stock < item.quantity) {
      throw new HttpError(
        409,
        v?.stock
          ? `Only ${v.stock} left of ${p.name} (${item.color}, ${item.size}). Please update your cart.`
          : `${p.name} (${item.color}, ${item.size}) is out of stock. Please remove it from your cart.`,
      )
    }
    return { p, quantity: item.quantity }
  })
  const subtotal = sum(lines.map((l) => l.p.price * l.quantity))
  const mrp = sum(lines.map((l) => (l.p.originalPrice ?? l.p.price) * l.quantity))
  const coupon = code ? COUPONS[code.toUpperCase()] : undefined
  if (code && !coupon) throw new HttpError(400, 'This coupon code is not valid.')
  if (coupon && subtotal < coupon.minOrder) {
    throw new HttpError(400, `Add ${formatPrice(coupon.minOrder - subtotal)} more to use this coupon.`)
  }
  const couponDiscount = coupon
    ? Math.min(coupon.max, coupon.percent ? Math.round((subtotal * coupon.percent) / 100) : (coupon.amount ?? 0))
    : 0
  const shipping =
    method === 'express' ? POLICY.expressFee : subtotal >= POLICY.freeShippingFrom ? 0 : POLICY.shippingFee
  return {
    mrp,
    discount: mrp - subtotal,
    subtotal,
    couponDiscount,
    coupon: coupon ? code?.toUpperCase() : undefined,
    shipping,
    total: subtotal - couponDiscount + shipping,
  }
}

function createOrder(input: CheckoutInput, key: string) {
  // The same idempotency key always returns the first order, so a retry never charges twice
  if (key && db.idempotency[key]) return orderById(db.idempotency[key])
  const totals = quote(input.items, input.coupon, input.shippingMethod)
  const items = input.items.map((item) => {
    const p = productBy('id', item.productId)
    const variant = p.variants.find((v) => v.color === item.color && v.size === item.size)
    if (variant) variant.stock -= item.quantity
    const hex = p.colors.find((c) => c.name === item.color)?.hex ?? '#8d939a'
    return { productId: p.id, name: p.name, brand: p.brand, kind: p.kind, color: item.color, colorHex: hex, size: item.size, price: p.price, quantity: item.quantity }
  })
  const order = {
    ...totals,
    id: `o${Date.now()}`,
    number: `PACE-${10001 + db.orders.length}`,
    createdAt: new Date().toISOString(),
    status: 'placed' as const,
    userId: session ?? undefined,
    customer: input.customer,
    address: input.address,
    items,
    shippingMethod: input.shippingMethod,
    payment: { method: input.payment, status: input.payment === 'cod' ? ('cod' as const) : ('pending' as const) },
  }
  db.orders.unshift(order)
  if (key) db.idempotency[key] = order.id
  save()
  return order
}

function buildProduct(input: ProductInput, old?: Product): Product {
  let slug = old?.slug ?? slugify(input.name)
  if (!old && db.products.some((p) => p.slug === slug)) slug = `${slug}-${db.products.length + 1}`
  return {
    id: old?.id ?? `p${Date.now()}`,
    slug,
    images: old?.images ?? [],
    specs: old?.specs ?? [],
    popularity: old?.popularity ?? 0,
    createdAt: old?.createdAt ?? new Date().toISOString(),
    ...input,
    originalPrice: input.originalPrice || undefined,
    variants: input.colors.flatMap((c) =>
      input.sizes.map((size) => ({
        sku: `${slug}-${c.name}-${size}`.toUpperCase().replace(/[^A-Z0-9]+/g, '-'),
        color: c.name,
        size,
        stock: old?.variants.find((v) => v.color === c.name && v.size === size)?.stock ?? 0,
      })),
    ),
  }
}

function stats() {
  const live = db.orders.filter((o) => o.status !== 'cancelled')
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const salesByDay = Array.from({ length: 14 }, (_, i) => {
    const start = today.getTime() - (13 - i) * 86_400_000
    const inDay = live.filter((o) => {
      const t = new Date(o.createdAt).getTime()
      return t >= start && t < start + 86_400_000
    })
    return { date: new Date(start).toISOString(), total: sum(inDay.map((o) => o.total)) }
  })
  const lowStock = db.products
    .flatMap((p) =>
      p.variants
        .filter((v) => v.stock <= 5)
        .map((v) => ({ sku: v.sku, product: p.name, slug: p.slug, color: v.color, size: v.size, stock: v.stock })),
    )
    .sort((a, b) => a.stock - b.stock)
  return {
    totalSales: sum(live.map((o) => o.total)),
    totalOrders: db.orders.length,
    totalCustomers: db.users.filter((u) => u.role === 'customer').length,
    lowStockCount: lowStock.length,
    salesByDay,
    recentOrders: db.orders.slice(0, 6),
    lowStock: lowStock.slice(0, 6),
    topProducts: topProducts(live),
    ordersByStatus: (['placed', 'packed', 'shipped', 'delivered', 'cancelled'] as const).map((status) => ({
      status,
      count: db.orders.filter((o) => o.status === status).length,
    })),
  }
}

// Best sellers by units sold, from orders that weren't cancelled
function topProducts(orders: Order[]) {
  const totals = new Map<string, { name: string; slug: string; units: number; revenue: number }>()
  for (const line of orders.flatMap((o) => o.items)) {
    const slug = db.products.find((p) => p.id === line.productId)?.slug ?? ''
    const row = totals.get(line.productId) ?? { name: line.name, slug, units: 0, revenue: 0 }
    row.units += line.quantity
    row.revenue += line.price * line.quantity
    totals.set(line.productId, row)
  }
  return [...totals.values()].sort((a, b) => b.units - a.units).slice(0, 5)
}

function signIn(user: User) {
  session = user.id
  write(SESSION_KEY, session)
  return user
}

const routes: [string, (ctx: Ctx) => unknown][] = [
  ['GET /categories', () =>
    db.categories.map((c) => ({ ...c, productCount: db.products.filter((p) => p.category === c.slug).length }))],
  ['GET /products', ({ query }) => listProducts(query)],
  ['GET /products/:slug', ({ params }) => productBy('slug', params.slug)],
  ['GET /products/:slug/related', ({ params }) => {
    const product = productBy('slug', params.slug)
    return db.products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 8)
  }],

  ['GET /auth/me', () => me()],
  ['POST /auth/login', ({ body }) => {
    const user = db.users.find((u) => u.email === String(body.email).toLowerCase())
    if (!user || db.passwords[user.id] !== body.password) throw new HttpError(400, 'Incorrect email or password.')
    return signIn(user)
  }],
  ['POST /auth/register', ({ body }) => {
    const email = String(body.email).toLowerCase()
    if (db.users.some((u) => u.email === email)) {
      throw new HttpError(409, 'An account with this email already exists. Try signing in instead.')
    }
    const user: User = { id: `u${Date.now()}`, name: String(body.name), email, role: 'customer', addresses: [], createdAt: new Date().toISOString() }
    db.users.push(user)
    db.passwords[user.id] = String(body.password)
    save()
    return signIn(user)
  }],
  ['POST /auth/logout', () => {
    session = null
    write(SESSION_KEY, null)
  }],
  ['POST /auth/forgot-password', () => ({ ok: true })],
  ['POST /auth/reset-password', ({ body }) => {
    if (!body.token) throw new HttpError(400, 'This reset link is invalid or has expired.')
    return { ok: true }
  }],

  ['PATCH /account/profile', ({ body }) => {
    const user = me()
    user.name = String(body.name)
    user.phone = body.phone ? String(body.phone) : undefined
    save()
    return user
  }],
  ['POST /account/addresses', ({ body }) => {
    const user = me()
    user.addresses.push({ ...(body as Omit<Address, 'id'>), id: `a${Date.now()}` })
    save()
    return user
  }],
  ['PUT /account/addresses/:id', ({ params, body }) => {
    const user = me()
    user.addresses = user.addresses.map((a) => (a.id === params.id ? { ...(body as Omit<Address, 'id'>), id: a.id } : a))
    save()
    return user
  }],
  ['DELETE /account/addresses/:id', ({ params }) => {
    const user = me()
    user.addresses = user.addresses.filter((a) => a.id !== params.id)
    save()
    return user
  }],

  ['GET /orders', () => db.orders.filter((o) => o.userId === me().id)],
  ['GET /orders/:id', ({ params }) => {
    const user = me()
    const order = orderById(params.id)
    if (order.userId !== user.id && user.role !== 'admin') throw new HttpError(404, 'Order not found.')
    return order
  }],
  ['POST /checkout/quote', ({ body }) =>
    quote(body.items as CheckoutItem[], body.coupon as string | undefined, body.shippingMethod as ShippingMethod)],
  ['POST /orders', ({ body, key }) => createOrder(body as CheckoutInput, key)],
  ['POST /payments/verify', ({ body }) => {
    const order = orderById(String(body.orderId))
    order.payment.status = 'paid'
    save()
    return order
  }],
  ['POST /newsletter', ({ body }) => {
    db.subscribers.push(String(body.email))
    save()
    return { ok: true }
  }],

  ['GET /admin/stats', () => {
    admin()
    return stats()
  }],
  ['GET /admin/products', ({ query }) => {
    admin()
    const text = (query.get('q') ?? '').toLowerCase()
    return db.products.filter((p) => `${p.name} ${p.brand}`.toLowerCase().includes(text))
  }],
  ['GET /admin/products/:id', ({ params }) => {
    admin()
    return productBy('id', params.id)
  }],
  ['POST /admin/products', ({ body }) => {
    admin()
    const product = buildProduct(body as ProductInput)
    db.products.unshift(product)
    save()
    return product
  }],
  ['PUT /admin/products/:id', ({ params, body }) => {
    admin()
    const product = buildProduct(body as ProductInput, productBy('id', params.id))
    db.products = db.products.map((p) => (p.id === product.id ? product : p))
    save()
    return product
  }],
  ['DELETE /admin/products/:id', ({ params }) => {
    admin()
    db.products = db.products.filter((p) => p.id !== params.id)
    save()
  }],
  ['POST /admin/categories', ({ body }) => {
    admin()
    const name = String(body.name).trim()
    const slug = slugify(name)
    if (db.categories.some((c) => c.slug === slug)) throw new HttpError(409, 'A category with this name already exists.')
    const category = { slug, name, kind: body.kind as ProductKind }
    db.categories.push(category)
    save()
    return { ...category, productCount: 0 }
  }],
  ['DELETE /admin/categories/:slug', ({ params }) => {
    admin()
    if (db.products.some((p) => p.category === params.slug)) {
      throw new HttpError(409, 'Move or delete the products in this category first.')
    }
    db.categories = db.categories.filter((c) => c.slug !== params.slug)
    save()
  }],
  ['PATCH /admin/inventory', ({ body }) => {
    admin()
    for (const change of body as unknown as { sku: string; stock: number }[]) {
      const variant = db.products.flatMap((p) => p.variants).find((v) => v.sku === change.sku)
      if (variant) variant.stock = Math.max(0, Math.floor(change.stock))
    }
    save()
  }],
  ['GET /admin/orders', ({ query }) => {
    admin()
    const status = query.get('status')
    return status ? db.orders.filter((o) => o.status === status) : db.orders
  }],
  ['GET /admin/orders/:id', ({ params }) => {
    admin()
    return orderById(params.id)
  }],
  ['PATCH /admin/orders/:id', ({ params, body }) => {
    admin()
    const order = orderById(params.id)
    order.status = body.status as OrderStatus
    save()
    return order
  }],
  ['GET /admin/customers', () => {
    admin()
    return db.users
      .filter((u) => u.role === 'customer')
      .map((u) => {
        const orders = db.orders.filter((o) => o.userId === u.id && o.status !== 'cancelled')
        return { id: u.id, name: u.name, email: u.email, orders: orders.length, spent: sum(orders.map((o) => o.total)), createdAt: u.createdAt }
      })
  }],
]

function match(method: string, path: string) {
  const parts = path.split('/').filter(Boolean)
  for (const [route, handler] of routes) {
    const [routeMethod, pattern] = route.split(' ')
    const segments = pattern.split('/').filter(Boolean)
    if (routeMethod !== method || segments.length !== parts.length) continue
    const params: Record<string, string> = {}
    const ok = segments.every((s, i) => {
      if (s.startsWith(':')) params[s.slice(1)] = decodeURIComponent(parts[i])
      return s.startsWith(':') || s === parts[i]
    })
    if (ok) return { handler, params }
  }
  return undefined
}

function wait(ms: number, signal?: InternalAxiosRequestConfig['signal']) {
  return new Promise<void>((resolve, reject) => {
    const timer = setTimeout(resolve, ms)
    signal?.addEventListener?.('abort', () => {
      clearTimeout(timer)
      reject(new CanceledError())
    })
  })
}

export async function mockAdapter(config: InternalAxiosRequestConfig): Promise<AxiosResponse> {
  await wait(250 + Math.random() * 350, config.signal)
  const fail = new URLSearchParams(window.location.search).get('fail')
  if (fail === 'network' || !navigator.onLine) throw new AxiosError('Network Error', AxiosError.ERR_NETWORK, config)

  const url = new URL(config.url ?? '/', 'http://sample.local')
  for (const [k, v] of Object.entries(config.params ?? {})) {
    if (v !== undefined && v !== '') url.searchParams.set(k, String(v))
  }
  const respond = (status: number, data: unknown): AxiosResponse => ({ data, status, statusText: String(status), headers: {}, config })

  try {
    if (fail === 'server') throw new HttpError(500, 'Server error')
    const found = match((config.method ?? 'get').toUpperCase(), url.pathname)
    if (!found) throw new HttpError(404, 'Not found')
    const body = typeof config.data === 'string' && config.data ? JSON.parse(config.data) : {}
    const key = String(config.headers?.['Idempotency-Key'] ?? '')
    const data = found.handler({ params: found.params, query: url.searchParams, body, key })
    return respond(200, structuredClone(addPhotos(data ?? null)))
  } catch (error) {
    if (!(error instanceof HttpError)) throw error
    const code = error.status >= 500 ? AxiosError.ERR_BAD_RESPONSE : AxiosError.ERR_BAD_REQUEST
    throw new AxiosError(error.message, code, config, null, respond(error.status, { message: error.message }))
  }
}
