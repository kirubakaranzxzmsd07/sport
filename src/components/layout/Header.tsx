import { useRef, useState } from 'react'
import { Link, NavLink } from 'react-router'
import { m } from 'motion/react'
import { Heart, Menu, Search, ShoppingBag, User } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { buttonStyles } from '@/components/ui/buttonStyles'
import { Container } from '@/components/ui/Container'
import { Logo } from '@/components/ui/Logo'
import { CartDrawer } from '@/components/cart/CartDrawer'
import { CartFly } from '@/components/cart/CartFly'
import { useMe } from '@/hooks/useAuth'
import { useScrolledPast } from '@/hooks/useScrolledPast'
import { useCart, useUi, useWishlist } from '@/store/shop'
import { cn } from '@/utils/cn'
import { NAV, SITE_NAME } from '@/utils/site'
import { MobileNav } from './MobileNav'
import { SearchBar } from './SearchBar'

// `bump` changes when something lands in the cart, which makes the badge pop
function Count({ value, bump = 0 }: { value: number; bump?: number }) {
  return (
    <m.span
      key={bump}
      initial={{ scale: bump ? 1.7 : 1 }}
      animate={{ scale: 1 }}
      transition={{ type: 'spring', stiffness: 500, damping: 12 }}
      className="absolute top-1 right-0.5 grid h-4.5 min-w-4.5 place-items-center rounded-full bg-orange px-1 text-xs leading-none font-bold text-charcoal">
      {value}
    </m.span>
  )
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const { count } = useCart()
  const { ids } = useWishlist()
  const { setCartOpen } = useUi()
  const { data: user } = useMe()
  const cartRef = useRef<HTMLSpanElement>(null)
  const [bump, setBump] = useState(0)
  const scrolled = useScrolledPast(8)
  const icon = 'size-6'

  return (
    <>
      <header className={cn('sticky top-0 z-30 border-b bg-white/95 backdrop-blur transition-shadow duration-300', scrolled ? 'border-transparent shadow-[0_6px_20px_-10px_rgb(23_26_28/0.25)]' : 'border-light-grey')}>
        <Container className="flex h-16 items-center gap-1 md:gap-3">
          <Button variant="ghost" size="icon" className="-ml-3 lg:hidden" onClick={() => setMenuOpen(true)} aria-label="Open menu">
            <Menu className={icon} strokeWidth={1.75} aria-hidden="true" />
          </Button>
          <Link to="/" aria-label={`${SITE_NAME} home`} className="shrink-0">
            <Logo />
          </Link>
          <nav aria-label="Main" className="ml-8 hidden lg:block">
            <ul className="flex gap-6">
              {NAV.map((item) => (
                <li key={item.to}>
                  {/* Links with a filter (like Sale) are plain links so they don't show as active on every shop page */}
                  {item.to.includes('?') ? (
                    <Link to={item.to} className="link-underline pb-1 text-sm font-medium">
                      {item.label}
                    </Link>
                  ) : (
                    <NavLink to={item.to} className="link-underline pb-1 text-sm font-medium">
                      {item.label}
                    </NavLink>
                  )}
                </li>
              ))}
            </ul>
          </nav>
          <div className="ml-auto flex items-center">
            <SearchBar className="mr-2 hidden w-56 md:block xl:w-72" />
            <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setSearchOpen((v) => !v)} aria-label="Search" aria-expanded={searchOpen}>
              <Search className={icon} strokeWidth={1.75} aria-hidden="true" />
            </Button>
            <Link to={user ? '/account' : '/login'} className={buttonStyles('ghost', 'icon')} aria-label={user ? 'My account' : 'Sign in'}>
              <User className={icon} strokeWidth={1.75} aria-hidden="true" />
            </Link>
            <Link to="/wishlist" className={cn(buttonStyles('ghost', 'icon'), 'relative')} aria-label={`Wishlist, ${ids.length} items`}>
              <Heart className={icon} strokeWidth={1.75} aria-hidden="true" />
              {ids.length > 0 && <Count value={ids.length} />}
            </Link>
            <span ref={cartRef} className="-mr-3">
              <Button variant="ghost" size="icon" className="relative" onClick={() => setCartOpen(true)} aria-label={`Cart, ${count} items`}>
                <ShoppingBag className={icon} strokeWidth={1.75} aria-hidden="true" />
                {count > 0 && <Count value={count} bump={bump} />}
              </Button>
            </span>
          </div>
        </Container>
        {searchOpen && (
          <Container className="border-t border-light-grey py-3 md:hidden">
            <SearchBar autoFocus onSearch={() => setSearchOpen(false)} />
          </Container>
        )}
      </header>
      <MobileNav open={menuOpen} onClose={() => setMenuOpen(false)} />
      <CartDrawer />
      <CartFly target={cartRef} onLand={() => setBump((n) => n + 1)} />
    </>
  )
}
