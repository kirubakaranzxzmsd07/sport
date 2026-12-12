import { Link } from 'react-router'
import { ChevronRight } from 'lucide-react'
import { Drawer } from '@/components/ui/Drawer'
import { useMe } from '@/hooks/useAuth'
import { NAV } from '@/utils/site'

export function MobileNav({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { data: user } = useMe()
  const more = [
    user ? { label: 'My account', to: '/account' } : { label: 'Sign in', to: '/login' },
    { label: 'My orders', to: '/account/orders' },
    { label: 'Wishlist', to: '/wishlist' },
    { label: 'Help', to: '/help' },
    ...(user?.role === 'admin' ? [{ label: 'Admin dashboard', to: '/admin' }] : []),
  ]

  return (
    <Drawer open={open} onClose={onClose} side="left" title="Menu">
      <nav aria-label="Mobile">
        <ul className="divide-y divide-light-grey">
          {NAV.map((item) => (
            <li key={item.to}>
              <Link to={item.to} onClick={onClose} className="flex items-center justify-between px-5 py-4 font-heading text-h4">
                {item.label}
                <ChevronRight className="size-5 text-muted" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
        <ul className="mt-4 border-t border-light-grey px-5 py-4">
          {more.map((item) => (
            <li key={item.to}>
              <Link to={item.to} onClick={onClose} className="block py-2.5 text-sm font-medium">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </Drawer>
  )
}
