import { Suspense, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router'
import { Boxes, LayoutDashboard, Menu, Package, ReceiptText, Store, Tags, Users } from 'lucide-react'
import { USE_MOCK } from '@/api/client'
import { ErrorBoundary } from '@/components/feedback/ErrorBoundary'
import { TableSkeleton } from '@/components/feedback/Skeletons'
import { Button } from '@/components/ui/Button'
import { buttonStyles } from '@/components/ui/buttonStyles'
import { Drawer } from '@/components/ui/Drawer'
import { Logo } from '@/components/ui/Logo'
import { useMe } from '@/hooks/useAuth'
import { cn } from '@/utils/cn'
import { SkipLink } from './StoreLayout'

const NAV = [
  { to: '/admin', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/admin/products', label: 'Products', icon: Package, end: false },
  { to: '/admin/categories', label: 'Categories', icon: Tags, end: false },
  { to: '/admin/inventory', label: 'Inventory', icon: Boxes, end: false },
  { to: '/admin/orders', label: 'Orders', icon: ReceiptText, end: false },
  { to: '/admin/customers', label: 'Customers', icon: Users, end: false },
]

function AdminNav({ dark, onNavigate }: { dark: boolean; onNavigate?: () => void }) {
  return (
    <ul className="grid gap-1">
      {NAV.map(({ to, label, icon: Icon, end }) => (
        <li key={to}>
          <NavLink
            to={to}
            end={end}
            onClick={onNavigate}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-sm px-3 py-2.5 text-sm font-medium transition-colors',
                isActive ? 'bg-orange text-charcoal' : dark ? 'text-light-grey hover:bg-dark-grey hover:text-white' : 'hover:bg-light-grey',
              )
            }
          >
            <Icon className="size-5" strokeWidth={1.75} aria-hidden="true" />
            {label}
          </NavLink>
        </li>
      ))}
    </ul>
  )
}

export default function AdminLayout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()
  const { data: user } = useMe()

  return (
    <div className="min-h-svh lg:grid lg:grid-cols-[15rem_1fr]">
      <SkipLink />
      <div className="surface-dark hidden lg:block">
        <aside className="sticky top-0 flex h-svh flex-col p-5">
        <Link to="/admin" className="mb-10 flex items-baseline gap-2">
          <Logo className="text-xl" />
          <span className="text-xs text-light-grey">Admin</span>
        </Link>
        <nav aria-label="Admin">
          <AdminNav dark />
        </nav>
        <p className="mt-auto truncate text-xs text-light-grey">Signed in as {user?.email}</p>
        </aside>
      </div>

      <div className="min-w-0">
        <header className="sticky top-0 z-20 flex h-16 items-center gap-2 border-b border-light-grey bg-white px-4 md:px-6 lg:px-8">
          <Button variant="ghost" size="icon" className="-ml-3 lg:hidden" onClick={() => setMenuOpen(true)} aria-label="Open admin menu">
            <Menu className="size-6" strokeWidth={1.75} aria-hidden="true" />
          </Button>
          <Link to="/admin" className="lg:hidden" aria-label="Admin overview">
            <Logo className="text-xl" />
          </Link>
          <div className="ml-auto flex items-center gap-3">
            {USE_MOCK && <span className="rounded-sm bg-muted-orange px-2 py-1 text-xs font-semibold">Sample data</span>}
            <Link to="/" className={buttonStyles('outline', 'sm')}>
              <Store className="size-4" aria-hidden="true" />
              <span className="hidden md:inline">View store</span>
            </Link>
          </div>
        </header>
        <main id="main" className="px-4 py-6 md:px-6 md:py-8 lg:px-8">
          <ErrorBoundary key={pathname}>
            <Suspense fallback={<TableSkeleton />}>
              <Outlet />
            </Suspense>
          </ErrorBoundary>
        </main>
      </div>

      <Drawer open={menuOpen} onClose={() => setMenuOpen(false)} side="left" title="Admin menu">
        <nav aria-label="Admin mobile" className="p-4">
          <AdminNav dark={false} onNavigate={() => setMenuOpen(false)} />
        </nav>
      </Drawer>
    </div>
  )
}
