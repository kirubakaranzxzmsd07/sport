import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { getAdminProducts, updateStock } from '@/api/admin'
import { AdminHeader, Table, Td, Th } from '@/components/admin/AdminUi'
import { EmptyState } from '@/components/feedback/EmptyState'
import { ErrorState, FormError } from '@/components/feedback/ErrorState'
import { TableSkeleton } from '@/components/feedback/Skeletons'
import { Button } from '@/components/ui/Button'
import { Choice } from '@/components/ui/Choice'
import { Seo } from '@/components/ui/Seo'
import { useUi } from '@/store/shop'
import { cn } from '@/utils/cn'

const LOW = 5

export default function InventoryPage() {
  const queryClient = useQueryClient()
  const { toast } = useUi()
  const products = useQuery({ queryKey: ['admin', 'products', ''], queryFn: () => getAdminProducts('') })
  const [edits, setEdits] = useState<Record<string, number>>({})
  const [text, setText] = useState('')
  const [lowOnly, setLowOnly] = useState(false)
  const changed = Object.keys(edits).length

  const save = useMutation({
    mutationFn: () => updateStock(Object.entries(edits).map(([sku, stock]) => ({ sku, stock }))),
    onSuccess: () => {
      for (const key of ['admin', 'products', 'product']) queryClient.invalidateQueries({ queryKey: [key] })
      toast(`Stock updated for ${changed} ${changed === 1 ? 'variant' : 'variants'}`)
      setEdits({})
    },
  })

  const rows = (products.data ?? [])
    .flatMap((p) => p.variants.map((v) => ({ ...v, product: p.name })))
    .filter((r) => `${r.product} ${r.sku}`.toLowerCase().includes(text.toLowerCase()))
    .filter((r) => !lowOnly || r.stock <= LOW)

  return (
    <>
      <Seo title="Inventory" noindex />
      <AdminHeader title="Inventory" text={`Stock for every colour and size. ${LOW} or fewer counts as low.`} />
      <div className="mb-4 flex flex-wrap items-center gap-4">
        <div className="w-full max-w-sm">
          <label htmlFor="inventory-search" className="sr-only">
            Search by product or SKU
          </label>
          <input
            id="inventory-search"
            type="search"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Search by product or SKU"
            className="h-11 w-full rounded-sm border border-steel bg-white px-3 text-base placeholder:text-muted md:text-sm"
          />
        </div>
        <Choice label="Low stock only" checked={lowOnly} onChange={(e) => setLowOnly(e.target.checked)} />
      </div>

      {products.isPending ? (
        <TableSkeleton rows={10} />
      ) : products.isError ? (
        <ErrorState error={products.error} onRetry={() => products.refetch()} />
      ) : rows.length === 0 ? (
        <EmptyState title="No variants match." text="Try a different search or turn off the low stock filter." />
      ) : (
        <Table>
          <thead>
            <tr>
              <Th>Product</Th>
              <Th>Colour</Th>
              <Th>Size</Th>
              <Th>SKU</Th>
              <Th className="text-right">In stock</Th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => {
              const value = edits[r.sku] ?? r.stock
              return (
                <tr key={r.sku} className={cn(edits[r.sku] !== undefined && 'bg-muted-orange')}>
                  <Td className="font-medium">{r.product}</Td>
                  <Td>{r.color}</Td>
                  <Td>{r.size}</Td>
                  <Td className="font-mono text-xs text-muted">{r.sku}</Td>
                  <Td>
                    <div className="flex items-center justify-end gap-3">
                      <span className={cn('size-2 rounded-full', value === 0 ? 'bg-error' : value <= LOW ? 'bg-warning' : 'bg-success')} aria-hidden="true" />
                      <label htmlFor={`stock-${r.sku}`} className="sr-only">
                        Stock for {r.product}, {r.color}, {r.size}
                      </label>
                      <input
                        id={`stock-${r.sku}`}
                        type="number"
                        min={0}
                        value={value}
                        onChange={(e) => setEdits({ ...edits, [r.sku]: Math.max(0, Math.floor(Number(e.target.value) || 0)) })}
                        className="h-10 w-24 rounded-sm border border-steel bg-white px-3 text-right text-base tabular-nums md:text-sm"
                      />
                    </div>
                  </Td>
                </tr>
              )
            })}
          </tbody>
        </Table>
      )}

      {changed > 0 && (
        <div className="sticky bottom-0 z-10 mt-4 flex flex-wrap items-center justify-between gap-3 border border-light-grey bg-white p-4 shadow-md">
          <p className="text-sm font-medium">
            {changed} unsaved {changed === 1 ? 'change' : 'changes'}
          </p>
          {save.isError && <FormError error={save.error} />}
          <div className="flex gap-3">
            <Button variant="ghost" onClick={() => setEdits({})}>
              Discard
            </Button>
            <Button loading={save.isPending} onClick={() => save.mutate()}>
              Save stock
            </Button>
          </div>
        </div>
      )}
    </>
  )
}
