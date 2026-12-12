import { Link } from 'react-router'
import { Heart } from 'lucide-react'
import { EmptyState } from '@/components/feedback/EmptyState'
import { ErrorState } from '@/components/feedback/ErrorState'
import { ProductGridSkeleton } from '@/components/feedback/Skeletons'
import { ProductGrid } from '@/components/product/ProductGrid'
import { buttonStyles } from '@/components/ui/buttonStyles'
import { Container } from '@/components/ui/Container'
import { Seo } from '@/components/ui/Seo'
import { useProducts } from '@/hooks/useProducts'
import { useWishlist } from '@/store/shop'

export default function WishlistPage() {
  const { ids } = useWishlist()
  const products = useProducts({ ids, pageSize: 60 }, ids.length > 0)

  return (
    <Container className="py-8 md:py-12">
      <Seo title="Wishlist" noindex />
      <h1 className="font-heading text-h1">Wishlist</h1>
      {ids.length === 0 ? (
        <EmptyState
          icon={Heart}
          title="Your wishlist is waiting for something special."
          text="Tap the heart on any product to save it here."
          action={
            <Link to="/shop" className={buttonStyles()}>
              Explore products
            </Link>
          }
        />
      ) : products.isPending ? (
        <ProductGridSkeleton count={Math.min(ids.length, 8)} className="mt-8" />
      ) : products.isError ? (
        <ErrorState error={products.error} onRetry={() => products.refetch()} />
      ) : (
        <>
          <p className="mt-2 text-muted">{products.data.items.length} saved</p>
          <ProductGrid products={products.data.items} className="mt-8" />
        </>
      )}
    </Container>
  )
}
