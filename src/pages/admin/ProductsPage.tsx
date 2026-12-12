import { useState } from 'react'
import { Link } from 'react-router'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Plus, Search } from 'lucide-react'
import { deleteProduct, getAdminProducts } from '@/api/admin'
import { AdminHeader, Table, Td, Th } from '@/components/admin/AdminUi'
import { EmptyState } from '@/components/feedback/EmptyState'
import { ErrorState, FormError } from '@/components/feedback/ErrorState'
import { TableSkeleton } from '@/components/feedback/Skeletons'
import { ProductImage } from '@/components/product/ProductImage'
import { photosOf } from '@/utils/images'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { buttonStyles } from '@/components/ui/buttonStyles'
import { Modal } from '@/components/ui/Modal'
import { Seo } from '@/components/ui/Seo'
import { useDebounce } from '@/hooks/useDebounce'
import { useUi } from '@/store/shop'
import type { Product } from '@/types'
import { cn } from '@/utils/cn'
import { formatPrice } from '@/utils/format'

export default function ProductsPage() {
  const [text, setText] = useState('')
  const q = useDebounce(text.trim())
  const [removing, setRemoving] = useState<Product | null>(null)
  const queryClient = useQueryClient()
  const { toast } = useUi()
  const products = useQuery({ queryKey: ['admin', 'products', q], queryFn: () => getAdminProducts(q) })
  const remove = useMutation({
    mutationFn: (p: Product) => deleteProduct(p.id),
    onSuccess: (_, p) => {
      queryClient.invalidateQueries({ queryKey: ['admin'] })
      queryClient.invalidateQueries({ queryKey: ['products'] })
      toast(`${p.name} deleted`)
      setRemoving(null)
    },
  })

  return (
    <>
      <Seo title="Products" noindex />
      <AdminHeader
        title="Products"
        text="Add, edit and remove products. Stock is managed on the Inventory page."
        actions={
          <Link to="/admin/products/new" className={buttonStyles()}>
            <Plus className="size-4" aria-hidden="true" /> Add product
          </Link>
        }
      />
      <div className="relative mb-4 max-w-md">
        <label htmlFor="product-search" className="sr-only">
          Search products
        </label>
        <Search className="pointer-events-none absolute top-1/2 left-3 size-4.5 -translate-y-1/2 text-muted" aria-hidden="true" />
        <input
          id="product-search"
          type="search"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Search by name or brand"
          className="h-11 w-full rounded-sm border border-steel bg-white pr-3 pl-10 text-base placeholder:text-muted md:text-sm"
        />
      </div>

      {products.isPending ? (
        <TableSkeleton />
      ) : products.isError ? (
        <ErrorState error={products.error} onRetry={() => products.refetch()} />
      ) : products.data.length === 0 ? (
        <EmptyState title="No products found." text={q ? 'Try a different search.' : 'Add your first product to get started.'} />
      ) : (
        <div className={cn('transition-opacity', products.isFetching && 'opacity-60')}>
          <Table>
            <thead>
              <tr>
                <Th>Product</Th>
                <Th>Category</Th>
                <Th className="text-right">Price</Th>
                <Th className="text-right">Stock</Th>
                <Th>
                  <span className="sr-only">Actions</span>
                </Th>
              </tr>
            </thead>
            <tbody>
              {products.data.map((p) => {
                const stock = p.variants.reduce((n, v) => n + v.stock, 0)
                return (
                  <tr key={p.id}>
                    <Td>
                      <div className="flex items-center gap-3">
                        <div className="w-10 shrink-0">
                          <ProductImage kind={p.kind} images={photosOf(p, p.colors[0].name)} name={p.name} colorHex={p.colors[0].hex} decorative sizes="40px" className="aspect-[4/5]" />
                        </div>
                        <div>
                          <p className="font-medium">
                            {p.name} {p.featured && <Badge tone="soft" className="ml-1 align-middle">Featured</Badge>}
                          </p>
                          <p className="text-xs text-muted">{p.brand}</p>
                        </div>
                      </div>
                    </Td>
                    <Td className="capitalize">{p.category}</Td>
                    <Td className="text-right tabular-nums">
                      {formatPrice(p.price)}
                      {p.originalPrice && <span className="block text-xs text-muted line-through">{formatPrice(p.originalPrice)}</span>}
                    </Td>
                    <Td className="text-right tabular-nums">{stock === 0 ? 'Out of stock' : stock}</Td>
                    <Td className="text-right whitespace-nowrap">
                      <Link to={`/admin/products/${p.id}`} className="font-medium underline underline-offset-4">
                        Edit<span className="sr-only"> {p.name}</span>
                      </Link>
                      <button type="button" onClick={() => setRemoving(p)} className="ml-4 cursor-pointer font-medium underline underline-offset-4">
                        Delete<span className="sr-only"> {p.name}</span>
                      </button>
                    </Td>
                  </tr>
                )
              })}
            </tbody>
          </Table>
        </div>
      )}

      <Modal open={removing !== null} onClose={() => setRemoving(null)} title="Delete product?">
        <p>
          <strong className="font-semibold">{removing?.name}</strong> will be removed from the store. Past orders keep their details.
        </p>
        {remove.isError && (
          <div className="mt-4">
            <FormError error={remove.error} />
          </div>
        )}
        <div className="mt-6 flex gap-3">
          <Button loading={remove.isPending} onClick={() => removing && remove.mutate(removing)}>
            Delete
          </Button>
          <Button variant="ghost" onClick={() => setRemoving(null)}>
            Cancel
          </Button>
        </div>
      </Modal>
    </>
  )
}
