import { NavLink, Outlet, useNavigate } from 'react-router'
import { Heart, LayoutDashboard, LogOut, MapPin, Package, User } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { useLogout, useMe } from '@/hooks/useAuth'
import { useUi } from '@/store/shop'
import { cn } from '@/utils/cn'

const LINKS = [
  { to: '/account', label: 'Profile', icon: User, end: true },
  { to: '/account/orders', label: 'Orders', icon: Package, end: false },
  { to: '/account/addresses', label: 'Addresses', icon: MapPin, end: false },
  { to: '/wishlist', label: 'Wishlist', icon: Heart, end: false },
]

const item = 'flex shrink-0 cursor-pointer items-center gap-3 rounded-sm px-3 py-2.5 text-sm font-medium whitespace-nowrap transition-colors'

export default function AccountLayout() {
  const { data: user } = useMe()
  const logout = useLogout()
  const navigate = useNavigate()
  const { toast } = useUi()
  const links = user?.role === 'admin' ? [...LINKS, { to: '/admin', label: 'Admin dashboard', icon: LayoutDashboard, end: false }] : LINKS

  function signOut() {
    logout.mutate(undefined, {
      onSuccess: () => {
        toast('You have signed out')
        navigate('/')
      },
    })
  }

  return (
    <Container className="py-8 md:py-12">
      <p className="font-heading text-eyebrow text-muted uppercase">My account</p>
      <h1 className="mt-2 font-heading text-h1">Hello, {user?.name.split(' ')[0]}</h1>
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
        <nav aria-label="Account" className="lg:col-span-3">
          <ul className="relative -mx-4 flex gap-1 overflow-x-auto px-4 lg:mx-0 lg:flex-col lg:px-0">
            {links.map(({ to, label, icon: Icon, end }) => (
              <li key={to}>
                <NavLink to={to} end={end} className={({ isActive }) => cn(item, isActive ? 'bg-charcoal text-white' : 'hover:bg-light-grey')}>
                  <Icon className="size-5" strokeWidth={1.75} aria-hidden="true" />
                  {label}
                </NavLink>
              </li>
            ))}
            <li>
              <button type="button" onClick={signOut} disabled={logout.isPending} className={cn(item, 'w-full hover:bg-light-grey')}>
                <LogOut className="size-5" strokeWidth={1.75} aria-hidden="true" />
                Sign out
              </button>
            </li>
          </ul>
        </nav>
        <div className="min-w-0 lg:col-span-9">
          <Outlet />
        </div>
      </div>
    </Container>
  )
}
