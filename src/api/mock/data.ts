// Development sample data, only loaded in sample mode (see api/client.ts).
// Brands, people and orders here are made up. Real data comes from the FastAPI backend.
import type { Category, Colour, Order, OrderStatus, Product, ProductKind, User } from '@/types'
import { slugify } from '@/utils/format'

const DAY = 86_400_000

// Seeded random numbers, so the sample data is the same on every first load
function seeded(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647
    return (seed - 1) / 2147483646
  }
}

const C: Record<string, Colour> = {
  black: { name: 'Black', hex: '#1d1f21' },
  white: { name: 'White', hex: '#f1f1ee' },
  orange: { name: 'Orange', hex: '#f05a28' },
  blue: { name: 'Blue', hex: '#2f5fd0' },
  navy: { name: 'Navy', hex: '#1f2a44' },
  grey: { name: 'Grey', hex: '#8d939a' },
  red: { name: 'Red', hex: '#c8312f' },
  yellow: { name: 'Yellow', hex: '#e9b923' },
  natural: { name: 'Natural', hex: '#e2c48a' },
  teal: { name: 'Teal', hex: '#2a8c8c' },
  silver: { name: 'Silver', hex: '#b9bec3' },
}

const SHOE = ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11']
const WEAR = ['S', 'M', 'L', 'XL', 'XXL']
const ONE = ['One size']

const INFO: Record<ProductKind, { about: string; specs: [string, string][] }> = {
  shoe: { about: 'A responsive foam midsole and a breathable knit upper keep every stride light, from warm-up to the last kilometre.', specs: [['Upper', 'Engineered knit'], ['Midsole', 'EVA foam'], ['Outsole', 'Rubber'], ['Heel drop', '8 mm']] },
  boot: { about: 'A snug synthetic upper and firm-ground studs give sharp touch and grip on natural grass.', specs: [['Upper', 'Synthetic'], ['Soleplate', 'TPU, firm ground'], ['Studs', 'Conical and bladed']] },
  tee: { about: 'Light, quick-drying fabric that moves with you and pulls sweat away from your skin.', specs: [['Fabric', '100% recycled polyester'], ['Fit', 'Regular'], ['Care', 'Machine wash cold']] },
  shorts: { about: 'Stretch woven shorts with a soft waistband and a zip pocket for keys and cards.', specs: [['Fabric', 'Polyester and elastane'], ['Inseam', '7 inch'], ['Pockets', '2 side, 1 zip']] },
  ball: { about: 'A thermally bonded casing gives true flight and a consistent touch, match after match.', specs: [['Casing', 'Thermally bonded PU'], ['Bladder', 'Butyl'], ['Use', 'Match and training']] },
  cricketball: { about: 'Hand-stitched leather with a pronounced seam that holds its shape through long spells.', specs: [['Material', 'Alum-tanned leather'], ['Core', 'Cork and rubber'], ['Weight', '156 g']] },
  bat: { about: 'Hand-picked willow with a mid-low sweet spot and a cane handle that soaks up the sting.', specs: [['Willow', 'Graded willow'], ['Handle', 'Cane, round'], ['Weight', '1150–1200 g']] },
  racket: { about: 'A stiff graphite frame with an even balance for fast drives and confident net play.', specs: [['Frame', 'Graphite'], ['Balance', 'Even'], ['String tension', 'Up to 28 lbs']] },
  shuttle: { about: 'Goose-feather shuttles with a natural cork base for a stable, true flight.', specs: [['Feather', 'Goose'], ['Base', 'Natural cork'], ['Pack', '12 shuttles']] },
  bottle: { about: 'Double-wall steel keeps drinks cold for 24 hours, with a leak-proof flip lid.', specs: [['Material', 'Stainless steel'], ['Keeps cold', '24 hours'], ['BPA free', 'Yes']] },
  bag: { about: 'Water-resistant fabric, a padded base and separate pockets for shoes and kit.', specs: [['Material', 'Recycled polyester'], ['Shoe pocket', 'Yes'], ['Laptop sleeve', '15 inch']] },
  cap: { about: 'A light, breathable cap with a sweat-wicking band and an adjustable strap.', specs: [['Fabric', 'Polyester mesh'], ['Strap', 'Adjustable'], ['Care', 'Hand wash']] },
  mat: { about: 'A dense, non-slip mat that cushions knees and wrists and rolls up tight for travel.', specs: [['Thickness', '6 mm'], ['Size', '183 × 61 cm'], ['Material', 'TPE']] },
  socks: { about: 'Cushioned running socks with arch support and a seamless toe.', specs: [['Fabric', 'Cotton blend'], ['Cushioning', 'Heel and toe'], ['Pack', '3 pairs']] },
}

// name, brand, category, kind, price, original price (0 = no discount), colours, sizes, featured
type Seed = [string, string, string, ProductKind, number, number, Colour[], string[], boolean?]

const SEEDS: Seed[] = [
  ['Velocity Runner', 'Strydon', 'running', 'shoe', 4999, 6299, [C.black, C.white, C.blue], SHOE, true],
  ['Tempo Knit Trainer', 'Arcline', 'running', 'shoe', 3799, 0, [C.grey, C.black], SHOE],
  ['DryFit Running Tee', 'PACE', 'running', 'tee', 999, 1299, [C.black, C.orange, C.white], WEAR, true],
  ['Stride 7in Shorts', 'PACE', 'running', 'shorts', 1199, 0, [C.black, C.navy], WEAR],
  ['Long Run Socks 3-Pack', 'Strydon', 'running', 'socks', 599, 0, [C.white, C.black], ['S', 'M', 'L']],
  ['Strike Pro FG Boots', 'Arcline', 'football', 'boot', 6499, 7999, [C.orange, C.black], SHOE, true],
  ['Match Ball Size 5', 'Northline', 'football', 'ball', 1799, 0, [C.white], ['Size 5']],
  ['Club Home Jersey', 'PACE', 'football', 'tee', 1499, 0, [C.blue, C.red], WEAR],
  ['Training Ball Size 4', 'Northline', 'football', 'ball', 899, 1099, [C.yellow], ['Size 4']],
  ['Grade 2 English Willow Bat', 'Kingswood', 'cricket', 'bat', 8999, 10999, [C.natural], ['Short handle', 'Long handle'], true],
  ['Kashmir Willow Bat', 'Kingswood', 'cricket', 'bat', 2499, 0, [C.natural], ['Size 5', 'Size 6', 'Short handle']],
  ['Leather Cricket Ball', 'Kingswood', 'cricket', 'cricketball', 699, 0, [C.red], ['156 g']],
  ['Cricket Practice Tee', 'PACE', 'cricket', 'tee', 899, 0, [C.white, C.navy], WEAR],
  ['Smash 88 Racket', 'Courtwell', 'badminton', 'racket', 3299, 3999, [C.black, C.blue], ['3U', '4U'], true],
  ['Lite 66 Racket', 'Courtwell', 'badminton', 'racket', 1899, 0, [C.orange, C.grey], ['4U', '5U']],
  ['Feather Shuttles Tube of 12', 'Courtwell', 'badminton', 'shuttle', 1299, 0, [C.white], ['Speed 76', 'Speed 77']],
  ['Court Grip Shoes', 'Courtwell', 'badminton', 'shoe', 3999, 0, [C.white, C.black], SHOE],
  ['Pro Grip Yoga Mat 6mm', 'Forgebar', 'training', 'mat', 1499, 1799, [C.orange, C.teal, C.black], ONE, true],
  ['Flex Training Tee', 'Forgebar', 'training', 'tee', 1099, 0, [C.black, C.grey], WEAR],
  ['Gym Duffel 40L', 'Forgebar', 'training', 'bag', 2499, 2999, [C.black, C.grey], ONE],
  ['Training Shorts', 'Forgebar', 'training', 'shorts', 999, 0, [C.black, C.grey], WEAR],
  ['Cross Trainer X', 'Arcline', 'training', 'shoe', 4499, 0, [C.black, C.red], SHOE, true],
  ['Insulated Bottle 750ml', 'PACE', 'accessories', 'bottle', 799, 999, [C.orange, C.black, C.silver], ['750 ml'], true],
  ['Performance Cap', 'PACE', 'accessories', 'cap', 699, 0, [C.black, C.white, C.orange], ONE],
  ['Everyday Backpack 25L', 'Northline', 'accessories', 'bag', 1999, 0, [C.black, C.navy], ONE],
  ['Squeeze Bottle 600ml', 'Northline', 'accessories', 'bottle', 399, 0, [C.blue, C.grey], ['600 ml']],
  ['Ankle Socks 3-Pack', 'PACE', 'accessories', 'socks', 499, 0, [C.white, C.grey], ['S', 'M', 'L']],
]

export const CATEGORIES: Omit<Category, 'productCount'>[] = [
  { slug: 'running', name: 'Running', kind: 'shoe' },
  { slug: 'football', name: 'Football', kind: 'ball' },
  { slug: 'cricket', name: 'Cricket', kind: 'bat' },
  { slug: 'badminton', name: 'Badminton', kind: 'racket' },
  { slug: 'training', name: 'Training', kind: 'mat' },
  { slug: 'accessories', name: 'Accessories', kind: 'bottle' },
]

export const COUPONS: Record<string, { percent?: number; amount?: number; max: number; minOrder: number }> = {
  WELCOME10: { percent: 10, max: 500, minOrder: 0 },
  PACE200: { amount: 200, max: 200, minOrder: 1999 },
}

// name, city, state, PIN code
const PEOPLE: [string, string, string, string][] = [
  ['Aarav Shah', 'Ahmedabad', 'Gujarat', '380009'],
  ['Diya Nair', 'Kochi', 'Kerala', '682016'],
  ['Kabir Rao', 'Hyderabad', 'Telangana', '500034'],
  ['Meera Iyer', 'Chennai', 'Tamil Nadu', '600028'],
  ['Rohan Gupta', 'New Delhi', 'Delhi', '110017'],
  ['Ananya Das', 'Kolkata', 'West Bengal', '700019'],
  ['Vikram Singh', 'Jaipur', 'Rajasthan', '302001'],
  ['Ishita Menon', 'Bengaluru', 'Karnataka', '560038'],
  ['Arjun Pillai', 'Pune', 'Maharashtra', '411001'],
  ['Sara Khan', 'Lucknow', 'Uttar Pradesh', '226001'],
]

export function createSampleData() {
  const random = seeded(42)
  const pick = <T>(list: T[]) => list[Math.floor(random() * list.length)]
  const now = Date.now()

  const products: Product[] = SEEDS.map(([name, brand, category, kind, price, original, colors, sizes, featured], i) => {
    const slug = slugify(name)
    return {
      id: `p${i + 1}`,
      slug,
      name,
      brand,
      category,
      kind,
      price,
      originalPrice: original || undefined,
      colors,
      sizes,
      variants: colors.flatMap((c) =>
        sizes.map((size) => {
          const r = random()
          const stock = r < 0.12 ? 0 : r < 0.3 ? 1 + Math.floor(random() * 5) : 6 + Math.floor(random() * 30)
          return { sku: `${slug}-${c.name}-${size}`.toUpperCase().replace(/[^A-Z0-9]+/g, '-'), color: c.name, size, stock }
        }),
      ),
      images: [],
      description: INFO[kind].about,
      specs: [...INFO[kind].specs.map(([label, value]) => ({ label, value })), { label: 'Brand', value: brand }],
      featured: Boolean(featured),
      popularity: Math.floor(random() * 1000),
      createdAt: new Date(now - Math.floor(random() * 120) * DAY).toISOString(),
    }
  })

  const people = [
    ['Sample Customer', 'customer@pace.test', 'customer', 'Chennai', 'Tamil Nadu', '600002'],
    ['Store Admin', 'admin@pace.test', 'admin', 'Chennai', 'Tamil Nadu', '600002'],
    ...PEOPLE.map(([name, city, state, pin]) => [name, `${slugify(name).replace('-', '.')}@example.com`, 'customer', city, state, pin]),
  ]

  const users: User[] = people.map(([name, email, role, city, state, pincode], i) => ({
    id: `u${i + 1}`,
    name,
    email,
    phone: `98765432${10 + i}`,
    role: role === 'admin' ? 'admin' : 'customer',
    addresses: [{ id: `a${i + 1}`, name, phone: `98765432${10 + i}`, line1: `${12 + i * 7}, Station Road`, city, state, pincode }],
    createdAt: new Date(now - (40 + i * 9) * DAY).toISOString(),
  }))

  const customers = users.filter((u) => u.role === 'customer')

  const orders: Order[] = Array.from({ length: 42 }, (_, i): Order => {
    const daysAgo = Math.floor(random() * 28)
    const user = i < 3 ? customers[0] : pick(customers)
    const lines = Array.from({ length: 1 + Math.floor(random() * 3) }, () => {
      const p = pick(products)
      const colour = pick(p.colors)
      return { p, line: { productId: p.id, name: p.name, brand: p.brand, kind: p.kind, color: colour.name, colorHex: colour.hex, size: pick(p.sizes), price: p.price, quantity: 1 + Math.floor(random() * 2) } }
    })
    const subtotal = lines.reduce((s, l) => s + l.line.price * l.line.quantity, 0)
    const mrp = lines.reduce((s, l) => s + (l.p.originalPrice ?? l.p.price) * l.line.quantity, 0)
    const shipping = subtotal >= 999 ? 0 : 99
    const status: OrderStatus =
      random() < 0.05 ? 'cancelled' : daysAgo < 2 ? 'placed' : daysAgo < 4 ? 'packed' : daysAgo < 7 ? 'shipped' : 'delivered'
    const cod = random() < 0.35
    const { id: _addressId, ...address } = user.addresses[0]
    return {
      id: `o${i + 1}`,
      number: `PACE-${10001 + i}`,
      createdAt: new Date(now - daysAgo * DAY - Math.floor(random() * DAY)).toISOString(),
      status,
      userId: user.id,
      customer: { name: user.name, email: user.email, phone: user.phone ?? '' },
      address,
      items: lines.map((l) => l.line),
      mrp,
      discount: mrp - subtotal,
      subtotal,
      couponDiscount: 0,
      shipping,
      total: subtotal + shipping,
      shippingMethod: 'standard',
      payment: cod ? { method: 'cod', status: 'cod' } : { method: 'online', status: 'paid' },
    }
  }).sort((a, b) => b.createdAt.localeCompare(a.createdAt))

  return {
    products,
    categories: CATEGORIES.map((c) => ({ ...c })),
    users,
    passwords: Object.fromEntries(users.map((u) => [u.id, 'pace1234'])) as Record<string, string>,
    orders,
    idempotency: {} as Record<string, string>,
    subscribers: [] as string[],
  }
}
