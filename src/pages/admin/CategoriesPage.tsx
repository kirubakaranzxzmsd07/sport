import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { z } from 'zod'
import { deleteCategory, saveCategory } from '@/api/admin'
import { AdminHeader, Table, Td, Th } from '@/components/admin/AdminUi'
import { ErrorState, FormError } from '@/components/feedback/ErrorState'
import { TableSkeleton } from '@/components/feedback/Skeletons'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Modal } from '@/components/ui/Modal'
import { Select } from '@/components/ui/Select'
import { Seo } from '@/components/ui/Seo'
import { useCategories } from '@/hooks/useProducts'
import { useUi } from '@/store/shop'
import type { Category } from '@/types'
import { requiredField } from '@/utils/validation'

const KINDS = ['shoe', 'ball', 'bat', 'racket', 'mat', 'bottle', 'tee', 'bag'] as const
const schema = z.object({ name: requiredField('a category name'), kind: z.enum(KINDS) })

export default function CategoriesPage() {
  const categories = useCategories()
  const queryClient = useQueryClient()
  const { toast } = useUi()
  const [removing, setRemoving] = useState<Category | null>(null)
  const form = useForm({ resolver: zodResolver(schema), defaultValues: { name: '', kind: 'shoe' as const } })

  const add = useMutation({
    mutationFn: saveCategory,
    onSuccess: (c) => {
      queryClient.invalidateQueries({ queryKey: ['categories'] })
      toast(`${c.name} added`)
      form.reset()
    },
  })
  const remove = useMutation({
    mutationFn: (c: Category) => deleteCategory(c.slug),
    onSuccess: (_, c) => {
      queryClient.invalidateQueries({ queryKey: ['categories'] })
      toast(`${c.name} deleted`)
      setRemoving(null)
    },
  })

  return (
    <>
      <Seo title="Categories" noindex />
      <AdminHeader title="Categories" text="Categories group products in the shop and its filters." />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          {categories.isPending ? (
            <TableSkeleton rows={6} columns={3} />
          ) : categories.isError ? (
            <ErrorState error={categories.error} onRetry={() => categories.refetch()} />
          ) : (
            <Table className="min-w-[28rem]">
              <thead>
                <tr>
                  <Th>Name</Th>
                  <Th>Address</Th>
                  <Th className="text-right">Products</Th>
                  <Th>
                    <span className="sr-only">Actions</span>
                  </Th>
                </tr>
              </thead>
              <tbody>
                {categories.data.map((c) => (
                  <tr key={c.slug}>
                    <Td className="font-medium">{c.name}</Td>
                    <Td className="font-mono text-xs text-muted">/shop/{c.slug}</Td>
                    <Td className="text-right tabular-nums">{c.productCount}</Td>
                    <Td className="text-right">
                      <button
                        type="button"
                        onClick={() => setRemoving(c)}
                        disabled={c.productCount > 0}
                        title={c.productCount > 0 ? 'Move or delete its products first' : undefined}
                        className="cursor-pointer font-medium underline underline-offset-4 disabled:cursor-not-allowed disabled:text-muted disabled:no-underline"
                      >
                        Delete<span className="sr-only"> {c.name}</span>
                      </button>
                    </Td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </div>
        <form noValidate onSubmit={form.handleSubmit((v) => add.mutate(v))} className="grid content-start gap-5 border border-light-grey bg-white p-5 lg:col-span-4">
          <h2 className="font-heading text-h4">Add a category</h2>
          <Input label="Name" {...form.register('name')} error={form.formState.errors.name?.message} />
          <Select label="Tile art" {...form.register('kind')}>
            {KINDS.map((k) => (
              <option key={k} value={k}>
                {k}
              </option>
            ))}
          </Select>
          {add.isError && <FormError error={add.error} />}
          <Button type="submit" loading={add.isPending}>
            Add category
          </Button>
        </form>
      </div>

      <Modal open={removing !== null} onClose={() => setRemoving(null)} title="Delete category?">
        <p>
          <strong className="font-semibold">{removing?.name}</strong> will be removed from the shop menu and filters.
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
