import { Link } from 'react-router'
import { USE_MOCK } from '@/api/client'
import { Container } from '@/components/ui/Container'
import { Logo } from '@/components/ui/Logo'
import { NAV, SITE_NAME } from '@/utils/site'

const YEAR = new Date().getFullYear()

const COLUMNS = [
  { title: 'Shop', links: NAV },
  {
    title: 'Account',
    links: [
      { label: 'Sign in', to: '/login' },
      { label: 'My orders', to: '/account/orders' },
      { label: 'Wishlist', to: '/wishlist' },
      { label: 'Cart', to: '/cart' },
    ],
  },
  {
    title: 'Help',
    links: [
      { label: 'Delivery', to: '/help#delivery' },
      { label: 'Returns', to: '/help#returns' },
      { label: 'Payments', to: '/help#payments' },
      { label: 'Contact us', to: '/help#contact' },
    ],
  },
]

export function Footer() {
  return (
    <footer className="surface-dark">
      <Container className="grid grid-cols-1 gap-10 py-14 md:grid-cols-4 lg:py-20">
        <div className="md:col-span-4 lg:col-span-1">
          <Logo />
          <p className="mt-5 max-w-xs text-sm text-light-grey">
            Footwear, apparel and equipment for running, football, cricket, badminton and training.
          </p>
        </div>
        {COLUMNS.map((column) => (
          <div key={column.title}>
            <h2 className="font-heading text-eyebrow text-orange uppercase">{column.title}</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {column.links.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-light-grey hover:text-white hover:underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Container>
      <div className="border-t border-dark-grey">
        <Container className="flex flex-wrap justify-between gap-3 py-6 text-xs text-light-grey">
          <p>
            © {YEAR} {SITE_NAME}. Prices in INR, inclusive of all taxes.
          </p>
          <p>
            UPI · Cards · Net banking · Cash on Delivery{USE_MOCK && ' · Showing sample data'} · Photos from{' '}
            <a href="https://unsplash.com" className="underline underline-offset-2 hover:text-white">
              Unsplash
            </a>
          </p>
        </Container>
      </div>
    </footer>
  )
}
