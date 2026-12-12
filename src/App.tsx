import { lazy, Suspense, useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router'
import { useQueryClient } from '@tanstack/react-query'
import { USE_MOCK } from '@/api/client'
import { ShellSkeleton } from '@/components/feedback/Skeletons'
import { RequireAuth } from '@/components/layout/RequireAuth'
import { Toaster } from '@/components/layout/Toaster'
import { StoreLayout } from '@/layouts/StoreLayout'
import { useUi } from '@/store/shop'
import { MESSAGES } from '@/utils/errors'

// Pages and the less-visited layouts load on demand, so a visit only downloads what it shows
const AccountLayout = lazy(() => import('@/layouts/AccountLayout'))
const AdminLayout = lazy(() => import('@/layouts/AdminLayout'))
const AuthLayout = lazy(() => import('@/layouts/AuthLayout'))
const CheckoutLayout = lazy(() => import('@/layouts/CheckoutLayout'))
const HomePage = lazy(() => import('@/pages/HomePage'))
const ShopPage = lazy(() => import('@/pages/ShopPage'))
const ProductPage = lazy(() => import('@/pages/ProductPage'))
const CartPage = lazy(() => import('@/pages/CartPage'))
const WishlistPage = lazy(() => import('@/pages/WishlistPage'))
const HelpPage = lazy(() => import('@/pages/HelpPage'))
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'))
const CheckoutPage = lazy(() => import('@/pages/CheckoutPage'))
const OrderConfirmationPage = lazy(() => import('@/pages/OrderConfirmationPage'))
const LoginPage = lazy(() => import('@/pages/auth/LoginPage'))
const RegisterPage = lazy(() => import('@/pages/auth/RegisterPage'))
const ForgotPasswordPage = lazy(() => import('@/pages/auth/ForgotPasswordPage'))
const ResetPasswordPage = lazy(() => import('@/pages/auth/ResetPasswordPage'))
const ProfilePage = lazy(() => import('@/pages/account/ProfilePage'))
const OrdersPage = lazy(() => import('@/pages/account/OrdersPage'))
const OrderDetailPage = lazy(() => import('@/pages/account/OrderDetailPage'))
const AddressesPage = lazy(() => import('@/pages/account/AddressesPage'))
const AdminOverviewPage = lazy(() => import('@/pages/admin/OverviewPage'))
const AdminProductsPage = lazy(() => import('@/pages/admin/ProductsPage'))
const AdminProductEditPage = lazy(() => import('@/pages/admin/ProductEditPage'))
const AdminCategoriesPage = lazy(() => import('@/pages/admin/CategoriesPage'))
const AdminInventoryPage = lazy(() => import('@/pages/admin/InventoryPage'))
const AdminOrdersPage = lazy(() => import('@/pages/admin/OrdersPage'))
const AdminOrderDetailPage = lazy(() => import('@/pages/admin/OrderDetailPage'))
const AdminCustomersPage = lazy(() => import('@/pages/admin/CustomersPage'))
const StyleGuidePage = lazy(() => import('@/pages/StyleGuidePage'))

function useScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0)
  }, [pathname, hash])
}

// When the API answers 401 mid-visit, forget the user and say why
function useSessionWatcher() {
  const queryClient = useQueryClient()
  const { toast } = useUi()
  useEffect(() => {
    function expired() {
      queryClient.setQueryData(['me'], null)
      toast(MESSAGES.session)
    }
    window.addEventListener('session-expired', expired)
    return () => window.removeEventListener('session-expired', expired)
  }, [queryClient, toast])
}

export default function App() {
  useScrollToTop()
  useSessionWatcher()

  return (
    <>
      <Routes>
        <Route element={<StoreLayout />}>
          <Route index element={<HomePage />} />
          <Route path="shop" element={<ShopPage />} />
          <Route path="shop/:category" element={<ShopPage />} />
          <Route path="products/:slug" element={<ProductPage />} />
          <Route path="cart" element={<CartPage />} />
          <Route path="wishlist" element={<WishlistPage />} />
          <Route path="help" element={<HelpPage />} />
          <Route path="order-confirmed/:id" element={<OrderConfirmationPage />} />
          <Route path="account" element={<RequireAuth><AccountLayout /></RequireAuth>}>
            <Route index element={<ProfilePage />} />
            <Route path="orders" element={<OrdersPage />} />
            <Route path="orders/:id" element={<OrderDetailPage />} />
            <Route path="addresses" element={<AddressesPage />} />
          </Route>
          <Route path="*" element={<NotFoundPage />} />
        </Route>

        <Route element={<Suspense fallback={<ShellSkeleton />}><AuthLayout /></Suspense>}>
          <Route path="login" element={<LoginPage />} />
          <Route path="register" element={<RegisterPage />} />
          <Route path="forgot-password" element={<ForgotPasswordPage />} />
          <Route path="reset-password" element={<ResetPasswordPage />} />
        </Route>

        <Route path="checkout" element={<Suspense fallback={<ShellSkeleton />}><CheckoutLayout /></Suspense>}>
          <Route index element={<CheckoutPage />} />
        </Route>

        <Route path="admin" element={<RequireAuth role="admin"><Suspense fallback={<ShellSkeleton />}><AdminLayout /></Suspense></RequireAuth>}>
          <Route index element={<AdminOverviewPage />} />
          <Route path="products" element={<AdminProductsPage />} />
          <Route path="products/new" element={<AdminProductEditPage />} />
          <Route path="products/:id" element={<AdminProductEditPage />} />
          <Route path="categories" element={<AdminCategoriesPage />} />
          <Route path="inventory" element={<AdminInventoryPage />} />
          <Route path="orders" element={<AdminOrdersPage />} />
          <Route path="orders/:id" element={<AdminOrderDetailPage />} />
          <Route path="customers" element={<AdminCustomersPage />} />
        </Route>

        {USE_MOCK && (
          <Route path="style-guide" element={<Suspense fallback={<ShellSkeleton />}><StyleGuidePage /></Suspense>} />
        )}
      </Routes>
      <Toaster />
    </>
  )
}
