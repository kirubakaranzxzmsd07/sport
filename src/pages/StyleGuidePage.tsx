import type { ReactNode } from 'react'
import {
  ArrowRight,
  ChevronDown,
  Heart,
  Menu,
  RotateCcw,
  Search,
  ShieldCheck,
  ShoppingBag,
  SlidersHorizontal,
  Truck,
  User,
  X,
} from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { buttonStyles } from '@/components/ui/buttonStyles'
import { Container } from '@/components/ui/Container'
import { Input } from '@/components/ui/Input'
import { Logo } from '@/components/ui/Logo'
import { Price } from '@/components/ui/Price'
import { Skeleton } from '@/components/ui/Skeleton'
import { cn } from '@/utils/cn'
import { formatPrice } from '@/utils/format'
import { SITE_NAME } from '@/utils/site'

// Internal page that shows every design token and core component.

const sections = [
  { id: 'colour', label: 'Colour' },
  { id: 'type', label: 'Typography' },
  { id: 'buttons', label: 'Buttons' },
  { id: 'forms', label: 'Forms' },
  { id: 'commerce', label: 'Badges and price' },
  { id: 'icons', label: 'Icons' },
  { id: 'layout', label: 'Layout' },
  { id: 'imagery', label: 'Imagery' },
  { id: 'loading', label: 'Loading' },
  { id: 'motion', label: 'Motion' },
]

const colourGroups = [
  {
    title: 'Primary',
    colours: [
      { name: 'Deep Charcoal', token: 'charcoal', hex: '#171A1C', swatch: 'bg-charcoal', use: 'Navigation, headings, footer', note: 'White text 17.5:1' },
      { name: 'Sport Orange', token: 'orange', hex: '#F05A28', swatch: 'bg-orange', use: 'Main buttons, selected states, highlights', note: 'Charcoal text 5.2:1. White text only 3.4:1' },
      { name: 'Pure White', token: 'white', hex: '#FFFFFF', swatch: 'bg-white', use: 'Product cards, content sections', note: 'Charcoal text 17.5:1' },
      { name: 'Off White', token: 'off-white', hex: '#F6F6F3', swatch: 'bg-off-white', use: 'Page background', note: 'Charcoal text 16.2:1' },
    ],
  },
  {
    title: 'Secondary',
    colours: [
      { name: 'Steel Grey', token: 'steel', hex: '#777D82', swatch: 'bg-steel', use: 'Icons, input borders, disabled', note: '4.2:1 on white, too low for small text' },
      { name: 'Muted (added)', token: 'muted', hex: '#6B7075', swatch: 'bg-muted', use: 'Secondary text', note: '5.0:1 on white, 4.6:1 on off-white' },
      { name: 'Light Grey', token: 'light-grey', hex: '#E7E9E7', swatch: 'bg-light-grey', use: 'Dividers, skeletons', note: 'Decorative only' },
      { name: 'Dark Grey', token: 'dark-grey', hex: '#292E32', swatch: 'bg-dark-grey', use: 'Dark panels, hover on dark', note: 'White text 13.7:1' },
      { name: 'Muted Orange', token: 'muted-orange', hex: '#FCE9E1', swatch: 'bg-muted-orange', use: 'Soft highlights, discount chip', note: 'Charcoal text 14.9:1' },
    ],
  },
  {
    title: 'Functional',
    colours: [
      { name: 'Success', token: 'success', hex: '#23865B', swatch: 'bg-success', use: 'In stock, order placed', note: 'Icons, borders and dots' },
      { name: 'Error', token: 'error', hex: '#D64545', swatch: 'bg-error', use: 'Form errors, failed payment', note: '4.4:1, so message text stays charcoal' },
      { name: 'Warning', token: 'warning', hex: '#D99A27', swatch: 'bg-warning', use: 'Low stock, pending', note: 'Never as text (2.4:1)' },
      { name: 'Information', token: 'info', hex: '#3478B8', swatch: 'bg-info', use: 'Order updates, tips', note: 'Icons, borders and dots' },
    ],
  },
]

const contrastRules = [
  'Orange buttons use charcoal text. White on orange is only for text 24px and larger.',
  'Secondary text uses Muted. Steel Grey is for icons, borders and disabled states.',
  'Status colours go on icons, borders and dots. The message itself stays charcoal.',
  'On charcoal: white text, Light Grey for secondary text, orange for small labels.',
  'Light Grey is decorative. Input borders use Steel Grey so fields stay visible.',
]

const typeScale = [
  { name: 'Display', spec: 'Space Grotesk 700 · 44–112px', className: 'font-heading text-display uppercase', sample: 'Gear up. Play hard.' },
  { name: 'Heading 1', spec: 'Space Grotesk 700 · 32–60px', className: 'font-heading text-h1', sample: 'Built for match day' },
  { name: 'Heading 2', spec: 'Space Grotesk 700 · 26–40px', className: 'font-heading text-h2', sample: 'Shop by category' },
  { name: 'Heading 3', spec: 'Space Grotesk 600 · 20–24px', className: 'font-heading text-h3', sample: 'Best sellers' },
  { name: 'Heading 4', spec: 'Space Grotesk 600 · 18px', className: 'font-heading text-h4', sample: 'Delivery and returns' },
  { name: 'Eyebrow', spec: 'Space Grotesk 600 · 12px · caps', className: 'font-heading text-eyebrow uppercase', sample: 'New season' },
  { name: 'Body large', spec: 'Inter 400 · 18px', className: 'text-lg', sample: 'Light cushioning and a breathable upper keep you moving from warm-up to the final whistle.' },
  { name: 'Body', spec: 'Inter 400 · 16px', className: 'text-base', sample: 'Product descriptions, form text and anything people read in full.' },
  { name: 'Small', spec: 'Inter 400 · 14px', className: 'text-sm text-muted', sample: 'Secondary details such as colour names and delivery notes.' },
  { name: 'Caption', spec: 'Inter 500 · 12px', className: 'text-xs font-medium text-muted', sample: 'Meta text and table labels' },
]

const icons = [
  { Icon: Search, label: 'Search' },
  { Icon: User, label: 'Account' },
  { Icon: Heart, label: 'Wishlist' },
  { Icon: ShoppingBag, label: 'Cart' },
  { Icon: Menu, label: 'Menu' },
  { Icon: X, label: 'Close' },
  { Icon: SlidersHorizontal, label: 'Filters' },
  { Icon: ChevronDown, label: 'Expand' },
  { Icon: ArrowRight, label: 'Go' },
  { Icon: Truck, label: 'Delivery' },
  { Icon: RotateCcw, label: 'Returns' },
  { Icon: ShieldCheck, label: 'Secure payment' },
]

const breakpoints = [
  { name: 'Mobile', range: '320–767px', prefix: 'base', grid: '2 columns' },
  { name: 'Tablet', range: '768–1023px', prefix: 'md:', grid: '3 columns' },
  { name: 'Desktop', range: '1024–1439px', prefix: 'lg:', grid: '3 columns + filters' },
  { name: 'Large desktop', range: '1440px and up', prefix: 'xl:', grid: '4 columns + filters' },
]

const spacing = [4, 8, 12, 16, 24, 32, 48, 64, 96]

const shapes = [
  { name: 'rounded-sm · shadow-sm', className: 'rounded-sm shadow-sm', use: 'Buttons, inputs, badges. Card hover.' },
  { name: 'rounded-md · shadow-md', className: 'rounded-md shadow-md', use: 'Cards, menus, dropdowns.' },
  { name: 'rounded-lg · shadow-lg', className: 'rounded-lg shadow-lg', use: 'Modals and drawers only.' },
]

const ratios = [
  { name: 'Product', ratio: '4:5', className: 'aspect-[4/5]', use: 'Cards and gallery' },
  { name: 'Category', ratio: '3:4', className: 'aspect-[3/4]', use: 'Shop by category tiles' },
  { name: 'Campaign', ratio: '16:9', className: 'aspect-video', use: 'Banners (4:5 on mobile)' },
  { name: 'Thumbnail', ratio: '1:1', className: 'aspect-square', use: 'Cart lines, admin tables' },
]

const motionTokens = [
  { name: 'Micro', value: '150–200ms, ease-out', use: 'Hover, press, toggles, wishlist heart' },
  { name: 'Transition', value: '250–400ms, ease-out or spring', use: 'Drawers, modals, page changes' },
  { name: 'Reveal', value: '300ms, 16px rise, once', use: 'Sections entering on scroll' },
  { name: 'Reduced motion', value: 'No movement', use: 'Instant or fade-only changes' },
]

export default function StyleGuidePage() {
  return (
    <>
      <title>{`Design system | ${SITE_NAME}`}</title>
      <meta name="robots" content="noindex" />

      <header className="surface-dark">
        <Container className="pt-8 pb-14 md:pb-20">
          <Logo />
          <p className="mt-16 font-heading text-eyebrow text-orange uppercase md:mt-24">Phase 1 · Foundations</p>
          <h1 className="mt-4 font-heading text-display uppercase">Design system</h1>
          <p className="mt-6 max-w-2xl text-lg text-light-grey">
            Colour, type, spacing, motion and the core components for the {SITE_NAME} storefront and admin. Buttons on
            this page are specimens only.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href="#buttons" className={buttonStyles()}>
              See components <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <a href="#colour" className={buttonStyles('outline')}>
              Colour palette
            </a>
          </div>
        </Container>
      </header>

      <nav aria-label="Design system sections" className="sticky top-0 z-30 border-b border-light-grey bg-white">
        <Container className="flex gap-6 overflow-x-auto py-4">
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="link-underline shrink-0 pb-1 text-sm font-medium">
              {s.label}
            </a>
          ))}
        </Container>
      </nav>

      <main>
        <Container>
          <ColourSection />
          <TypeSection />
          <ButtonSection />
          <FormSection />
          <CommerceSection />
          <IconSection />
          <LayoutSection />
          <ImagerySection />
          <LoadingSection />
          <MotionSection />
        </Container>
      </main>

      <footer className="surface-dark">
        <Container className="flex flex-wrap items-center justify-between gap-4 py-8">
          <Logo className="text-xl" />
          <p className="text-sm text-light-grey">Design system v0.1 · Phase 1</p>
        </Container>
      </footer>
    </>
  )
}

function Section({ id, title, intro, children }: { id: string; title: string; intro: string; children: ReactNode }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-16 border-t border-light-grey py-12 first:border-t-0 md:py-16 lg:grid lg:grid-cols-12 lg:gap-10"
    >
      <div className="lg:col-span-4">
        <h2 id={`${id}-title`} className="font-heading text-h2">
          {title}
        </h2>
        <p className="mt-3 max-w-sm text-muted">{intro}</p>
      </div>
      <div className="mt-8 min-w-0 lg:col-span-8 lg:mt-0">{children}</div>
    </section>
  )
}

function Specimen({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <p className="font-heading text-eyebrow text-muted uppercase on-dark:text-light-grey">{label}</p>
      <div className="mt-3 flex flex-wrap items-center gap-3">{children}</div>
    </div>
  )
}

function ColourSection() {
  return (
    <Section
      id="colour"
      title="Colour"
      intro="The fixed brand palette plus one added grey, so small secondary text passes WCAG AA. Ratios are measured on the backgrounds each colour is used with."
    >
      <div className="space-y-10">
        {colourGroups.map((group) => (
          <div key={group.title}>
            <h3 className="font-heading text-h4">{group.title}</h3>
            <ul className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4 xl:grid-cols-5">
              {group.colours.map((c) => (
                <li key={c.token} className="border border-light-grey bg-white">
                  <div className={cn('h-20 border-b border-light-grey md:h-24', c.swatch)} />
                  <div className="p-3 md:p-4">
                    <p className="text-sm font-semibold">{c.name}</p>
                    <p className="font-mono text-xs text-muted">
                      {c.token} · {c.hex}
                    </p>
                    <p className="mt-3 text-sm">{c.use}</p>
                    <p className="mt-1 text-xs text-muted">{c.note}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="border-l-4 border-orange bg-white p-5 md:p-6">
          <h3 className="font-heading text-h4">Contrast rules</h3>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm">
            {contrastRules.map((rule) => (
              <li key={rule}>{rule}</li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}

function TypeSection() {
  return (
    <Section
      id="type"
      title="Typography"
      intro="Space Grotesk gives headings an athletic, technical edge. Inter keeps body copy, forms and prices easy to read. Both fonts are self-hosted."
    >
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        <div className="border border-light-grey bg-white p-5">
          <p className="font-heading text-h1">Aa</p>
          <p className="mt-4 text-sm font-semibold">Space Grotesk</p>
          <p className="text-sm text-muted">Headings, buttons, labels</p>
        </div>
        <div className="border border-light-grey bg-white p-5">
          <p className="text-h1">Aa</p>
          <p className="mt-4 text-sm font-semibold">Inter</p>
          <p className="text-sm text-muted">Body, forms, prices</p>
        </div>
        <div className="border border-light-grey bg-white p-5">
          <ul className="text-right text-lg font-semibold tabular-nums">
            {[1299, 12499, 899, 24999].map((n) => (
              <li key={n}>{formatPrice(n)}</li>
            ))}
          </ul>
          <p className="mt-4 text-sm font-semibold">Prices</p>
          <p className="text-sm text-muted">Inter 600 with tabular numbers</p>
        </div>
      </div>

      <dl className="mt-10 divide-y divide-light-grey border-y border-light-grey">
        {typeScale.map((t) => (
          <div key={t.name} className="grid grid-cols-1 gap-2 py-6 md:grid-cols-[11rem_1fr] md:gap-6">
            <dt>
              <span className="block text-sm font-semibold">{t.name}</span>
              <span className="block text-xs text-muted">{t.spec}</span>
            </dt>
            <dd className={cn('min-w-0', t.className)}>{t.sample}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}

function ButtonSection() {
  return (
    <Section
      id="buttons"
      title="Buttons"
      intro="Orange is the main action, charcoal the second. Every size except small is at least 44px tall for easy tapping."
    >
      <div className="space-y-8">
        <Specimen label="Variants">
          <Button>Add to cart</Button>
          <Button variant="secondary">Buy now</Button>
          <Button variant="outline">View all</Button>
          <Button variant="ghost">Clear all</Button>
        </Specimen>
        <Specimen label="Sizes">
          <Button size="sm">Small</Button>
          <Button>Medium</Button>
          <Button size="lg">Large</Button>
        </Specimen>
        <Specimen label="States and icon buttons">
          <Button loading>Adding</Button>
          <Button disabled>Out of stock</Button>
          <Button variant="outline" size="icon" aria-label="Add to wishlist">
            <Heart className="size-5" strokeWidth={1.75} aria-hidden="true" />
          </Button>
          <Button variant="ghost" size="icon" aria-label="Open menu">
            <Menu className="size-6" strokeWidth={1.75} aria-hidden="true" />
          </Button>
        </Specimen>
        <div className="surface-dark p-6 md:p-10">
          <Specimen label="Inside surface-dark: hero, campaign, footer">
            <Button>Shop now</Button>
            <Button variant="secondary">Buy now</Button>
            <Button variant="outline">Explore collection</Button>
            <Button variant="ghost">Clear all</Button>
          </Specimen>
        </div>
      </div>
    </Section>
  )
}

function FormSection() {
  return (
    <Section
      id="forms"
      title="Forms"
      intro="Labels sit above the field. Errors add an icon and a red border, and are linked to the field for screen readers. 16px text stops phones zooming in."
    >
      <div className="grid grid-cols-1 max-w-2xl gap-6 md:grid-cols-2">
        <Input label="Full name" name="name" autoComplete="name" required />
        <Input label="Mobile number" name="phone" type="tel" autoComplete="tel" hint="10-digit number for delivery updates" />
        <Input
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          defaultValue="you@"
          error="Enter a valid email address, like name@example.com"
        />
        <Input label="Coupon code" name="coupon" disabled placeholder="Add items to use a coupon" />
      </div>
    </Section>
  )
}

function CommerceSection() {
  return (
    <Section
      id="commerce"
      title="Badges and price"
      intro="A discount only shows when the backend sends a real original price. No countdowns, fake stock counters or made-up urgency."
    >
      <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
        <div>
          <h3 className="font-heading text-h4">Badges</h3>
          <div className="mt-4 flex flex-wrap gap-2">
            <Badge tone="sale">−20%</Badge>
            <Badge tone="new">New</Badge>
            <Badge tone="soft">Back in stock</Badge>
            <Badge>Football</Badge>
          </div>
        </div>
        <div>
          <h3 className="font-heading text-h4">Price</h3>
          <div className="mt-4 space-y-3">
            <Price amount={2499} />
            <Price amount={1899} originalPrice={2399} />
            <Price amount={6499} originalPrice={7999} size="lg" />
          </div>
          <p className="mt-4 text-sm text-muted">
            Discounts round down, so 20.8% shows as 20%. Screen readers hear “Sale price” and “Original price”.
          </p>
        </div>
      </div>
    </Section>
  )
}

function IconSection() {
  return (
    <Section
      id="icons"
      title="Icons"
      intro="Lucide line icons at 1.75 stroke: 24px in the header, 20px inside buttons and lists. Icon-only buttons always get an aria-label. No emoji."
    >
      <ul className="grid grid-cols-3 gap-px border border-light-grey bg-light-grey md:grid-cols-6">
        {icons.map(({ Icon, label }) => (
          <li key={label} className="flex flex-col items-center gap-3 bg-white px-2 py-6 text-center">
            <Icon className="size-6" strokeWidth={1.75} aria-hidden="true" />
            <span className="text-xs text-muted">{label}</span>
          </li>
        ))}
      </ul>
    </Section>
  )
}

function LayoutSection() {
  return (
    <Section
      id="layout"
      title="Layout"
      intro="Mobile first. Pages are at most 1440px wide with 16, 24 or 40px side padding. Spacing follows a 4px grid."
    >
      <div className="space-y-12">
        <div>
          <h3 className="font-heading text-h4">Breakpoints</h3>
          <p className="mt-1 text-sm text-muted">
            You are viewing:{' '}
            <strong className="font-semibold text-charcoal">
              <span className="md:hidden">Mobile</span>
              <span className="hidden md:inline lg:hidden">Tablet</span>
              <span className="hidden lg:inline xl:hidden">Desktop</span>
              <span className="hidden xl:inline">Large desktop</span>
            </strong>
          </p>
          <table className="mt-4 w-full border-collapse bg-white text-left text-sm">
            <thead className="text-xs text-muted">
              <tr className="border-b border-light-grey">
                <th scope="col" className="p-3 font-medium">Name</th>
                <th scope="col" className="p-3 font-medium">Width</th>
                <th scope="col" className="p-3 font-medium">Prefix</th>
                <th scope="col" className="p-3 font-medium">Product grid</th>
              </tr>
            </thead>
            <tbody>
              {breakpoints.map((b) => (
                <tr key={b.name} className="border-b border-light-grey last:border-b-0">
                  <th scope="row" className="p-3 font-semibold">{b.name}</th>
                  <td className="p-3 tabular-nums">{b.range}</td>
                  <td className="p-3 font-mono text-xs">{b.prefix}</td>
                  <td className="p-3">{b.grid}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div>
          <h3 className="font-heading text-h4">Spacing</h3>
          <ul className="mt-4 space-y-2">
            {spacing.map((px) => (
              <li key={px} className="flex items-center gap-4">
                <span className="w-12 text-right text-xs text-muted tabular-nums">{px}px</span>
                <span className="h-3 bg-orange" style={{ width: px }} />
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-heading text-h4">Corners and shadows</h3>
          <ul className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
            {shapes.map((s) => (
              <li key={s.name} className={cn('bg-white p-5', s.className)}>
                <p className="font-mono text-xs">{s.name}</p>
                <p className="mt-2 text-sm text-muted">{s.use}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}

function ImagerySection() {
  return (
    <Section
      id="imagery"
      title="Imagery"
      intro="Real product photography only, never stock photos for actual inventory. Every image keeps a fixed ratio and a light grey background until it loads, so nothing jumps."
    >
      <ul className="grid grid-cols-2 items-start gap-4 md:grid-cols-4">
        {ratios.map((r) => (
          <li key={r.name}>
            <div className={cn('flex items-end bg-light-grey p-3', r.className)}>
              <span className="font-mono text-xs">{r.ratio}</span>
            </div>
            <p className="mt-2 text-sm font-semibold">{r.name}</p>
            <p className="text-xs text-muted">{r.use}</p>
          </li>
        ))}
      </ul>
      <ul className="mt-8 list-disc space-y-1.5 pl-5 text-sm">
        <li>AVIF or WebP with srcset and sizes, served from a CDN.</li>
        <li>The hero image loads first; everything below the fold loads lazily.</li>
        <li>Width and height are always set. Cards never load the full-size original.</li>
      </ul>
    </Section>
  )
}

function LoadingSection() {
  return (
    <Section
      id="loading"
      title="Loading"
      intro="Skeletons match the size of the real content so the page does not shift. They show only while data loads. A failed request shows an error with Retry instead."
    >
      <div className="grid grid-cols-1 gap-8 md:grid-cols-[14rem_1fr]">
        <div className="max-w-56 bg-white p-3">
          <Skeleton className="aspect-[4/5] w-full" />
          <Skeleton className="mt-4 h-3 w-1/3" />
          <Skeleton className="mt-2 h-4 w-4/5" />
          <Skeleton className="mt-3 h-4 w-1/4" />
        </div>
        <ul className="list-disc space-y-1.5 pl-5 text-sm">
          <li>Built from one Skeleton block and a light grey shimmer.</li>
          <li>The shimmer stops when the device asks for reduced motion.</li>
          <li>Hidden from screen readers; the page announces “Loading” once instead.</li>
          <li>Card, grid, detail, gallery, cart and dashboard skeletons are built with their components.</li>
        </ul>
      </div>
    </Section>
  )
}

function MotionSection() {
  return (
    <Section
      id="motion"
      title="Motion"
      intro="Motion confirms what happened and never delays content. CSS handles hover and press; Motion for React handles enter and exit animations from Phase 2."
    >
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <dl className="divide-y divide-light-grey border-y border-light-grey">
          {motionTokens.map((m) => (
            <div key={m.name} className="py-4">
              <dt className="text-sm font-semibold">{m.name}</dt>
              <dd className="text-sm">{m.value}</dd>
              <dd className="text-sm text-muted">{m.use}</dd>
            </div>
          ))}
        </dl>
        <div className="grid grid-cols-2 gap-4">
          <div className="group">
            <div className="relative aspect-[4/5] overflow-hidden bg-light-grey">
              <span className="absolute inset-0 grid place-items-center text-sm font-medium">Front</span>
              <span className="absolute inset-0 grid place-items-center bg-dark-grey text-sm font-medium text-white opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100">
                Back
              </span>
            </div>
            <p className="mt-2 text-xs text-muted">Hover: the second product image fades in</p>
          </div>
          <div className="flex flex-col justify-between gap-4 border border-light-grey bg-white p-4">
            <div>
              <p className="text-xs text-muted">Press: scales to 98%</p>
              <Button size="sm" className="mt-2">
                Press me
              </Button>
            </div>
            <div>
              <p className="text-xs text-muted">Link: underline grows</p>
              <a href="#motion" className="link-underline mt-2 inline-block pb-1 text-sm font-medium">
                Underline link
              </a>
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}
