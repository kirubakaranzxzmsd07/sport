import { useFieldArray, useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link, useNavigate, useParams } from 'react-router'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { ArrowLeft, Plus, Trash2 } from 'lucide-react'
import { z } from 'zod'
import { getAdminProduct, saveProduct } from '@/api/admin'
import { AdminHeader } from '@/components/admin/AdminUi'
import { ErrorState, FormError } from '@/components/feedback/ErrorState'
import { TableSkeleton } from '@/components/feedback/Skeletons'
import { ProductArt } from '@/components/product/ProductArt'
import { Button } from '@/components/ui/Button'
import { Choice } from '@/components/ui/Choice'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Seo } from '@/components/ui/Seo'
import { Textarea } from '@/components/ui/Textarea'
import { useCategories } from '@/hooks/useProducts'
import { useUi } from '@/store/shop'
import type { Category, Product, ProductKind } from '@/types'
import { requiredField } from '@/utils/validation'

const KINDS: ProductKind[] = ['shoe', 'boot', 'tee', 'shorts', 'ball', 'cricketball', 'bat', 'racket', 'shuttle', 'bottle', 'bag', 'cap', 'mat', 'socks']
const rupees = z.string().regex(/^[1-9]\d*$/, 'Enter whole rupees, like 2499')

const schema = z
  .object({
    name: requiredField('a product name'),
    brand: requiredField('a brand'),
    category: z.string().min(1, 'Choose a category'),
    kind: z.enum(KINDS),
    price: rupees,
    originalPrice: rupees.or(z.literal('')),
    description: requiredField('a description'),
    colors: z
      .array(z.object({ name: requiredField('a colour name'), hex: z.string().regex(/^#[0-9a-f]{6}$/i, 'Pick a colour') }))
      .min(1, 'Add at least one colour'),
    sizes: requiredField('at least one size'),
    featured: z.boolean(),
  })
  .refine((v) => !v.originalPrice || Number(v.originalPrice) > Number(v.price), {
    message: 'The original price must be higher than the selling price',
    path: ['originalPrice'],
  })

type Values = z.infer<typeof schema>

export default function ProductEditPage() {
  const { id } = useParams()
  const categories = useCategories()
  const product = useQuery({ queryKey: ['admin', 'product', id], queryFn: () => getAdminProduct(id ?? ''), enabled: Boolean(id) })
  const title = id ? 'Edit product' : 'Add product'

  return (
    <>
      <Seo title={title} noindex />
      <Link to="/admin/products" className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium hover:underline">
        <ArrowLeft className="size-4" aria-hidden="true" /> All products
      </Link>
      <AdminHeader title={title} />
      {categories.isError || product.isError ? (
        <ErrorState error={categories.error ?? product.error} onRetry={() => (categories.isError ? categories.refetch() : product.refetch())} />
      ) : categories.isPending || (id && product.isPending) ? (
        <TableSkeleton rows={8} columns={2} />
      ) : (
        <ProductForm product={product.data} categories={categories.data} />
      )}
    </>
  )
}

function ProductForm({ product, categories }: { product?: Product; categories: Category[] }) {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const { toast } = useUi()
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      name: product?.name ?? '',
      brand: product?.brand ?? '',
      category: product?.category ?? '',
      kind: product?.kind ?? 'shoe',
      price: product ? String(product.price) : '',
      originalPrice: product?.originalPrice ? String(product.originalPrice) : '',
      description: product?.description ?? '',
      colors: product?.colors ?? [{ name: 'Black', hex: '#1d1f21' }],
      sizes: product?.sizes.join(', ') ?? '',
      featured: product?.featured ?? false,
    },
  })
  const colours = useFieldArray({ control: form.control, name: 'colors' })
  const { errors } = form.formState
  const preview = useWatch({ control: form.control, name: ['kind', 'colors'] })

  const save = useMutation({
    mutationFn: (v: Values) =>
      saveProduct(
        {
          name: v.name,
          brand: v.brand,
          category: v.category,
          kind: v.kind,
          price: Number(v.price),
          originalPrice: v.originalPrice ? Number(v.originalPrice) : undefined,
          description: v.description,
          colors: v.colors,
          sizes: v.sizes.split(',').map((s) => s.trim()).filter(Boolean),
          featured: v.featured,
        },
        product?.id,
      ),
    onSuccess: (saved) => {
      for (const key of ['admin', 'products', 'product', 'categories']) queryClient.invalidateQueries({ queryKey: [key] })
      toast(`${saved.name} saved`)
      navigate('/admin/products')
    },
  })

  return (
    <form noValidate onSubmit={form.handleSubmit((v) => save.mutate(v))} className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="grid content-start gap-6 lg:col-span-8">
        <section className="grid gap-5 border border-light-grey bg-white p-5 md:p-6">
          <h2 className="font-heading text-h4">Details</h2>
          <Input label="Product name" {...form.register('name')} error={errors.name?.message} />
          <Input label="Brand" {...form.register('brand')} error={errors.brand?.message} />
          <Textarea label="Description" {...form.register('description')} error={errors.description?.message} />
        </section>

        <section className="grid gap-5 border border-light-grey bg-white p-5 md:p-6">
          <h2 className="font-heading text-h4">Colours and sizes</h2>
          <ul className="grid gap-3">
            {colours.fields.map((field, i) => (
              <li key={field.id} className="flex items-start gap-3">
                <Input label={`Colour ${i + 1} name`} className="flex-1" {...form.register(`colors.${i}.name`)} error={errors.colors?.[i]?.name?.message} />
                <div className="grid gap-1.5">
                  <label htmlFor={`colour-${field.id}`} className="text-sm font-medium">
                    Swatch
                  </label>
                  <input id={`colour-${field.id}`} type="color" className="h-12 w-16 cursor-pointer rounded-sm border border-steel bg-white p-1" {...form.register(`colors.${i}.hex`)} />
                </div>
                <Button variant="ghost" size="icon" className="mt-[27px]" onClick={() => colours.remove(i)} disabled={colours.fields.length === 1} aria-label={`Remove colour ${i + 1}`}>
                  <Trash2 className="size-5" aria-hidden="true" />
                </Button>
              </li>
            ))}
          </ul>
          {errors.colors?.root?.message && <p className="text-sm">{errors.colors.root.message}</p>}
          <Button variant="outline" className="justify-self-start" onClick={() => colours.append({ name: '', hex: '#8d939a' })}>
            <Plus className="size-4" aria-hidden="true" /> Add colour
          </Button>
          <Input label="Sizes" hint="Separate with commas, for example: UK 7, UK 8, UK 9" {...form.register('sizes')} error={errors.sizes?.message} />
          <p className="text-sm text-muted">New colour and size combinations start with 0 in stock. Set stock on the Inventory page.</p>
        </section>
      </div>

      <div className="grid content-start gap-6 lg:col-span-4">
        <section className="grid gap-5 border border-light-grey bg-white p-5 md:p-6">
          <h2 className="font-heading text-h4">Price and category</h2>
          <Input label="Selling price (₹)" inputMode="numeric" {...form.register('price')} error={errors.price?.message} />
          <Input label="Original price (₹)" inputMode="numeric" hint="Leave empty unless the product is really discounted" {...form.register('originalPrice')} error={errors.originalPrice?.message} />
          <Select label="Category" {...form.register('category')} error={errors.category?.message}>
            <option value="">Choose a category</option>
            {categories.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </Select>
          <Choice label="Feature on the homepage" {...form.register('featured')} />
        </section>

        <section className="grid gap-4 border border-light-grey bg-white p-5 md:p-6">
          <h2 className="font-heading text-h4">Image</h2>
          <div className="w-40">
            <ProductArt kind={preview[0]} color={preview[1]?.[0]?.hex ?? '#8d939a'} label="Preview" className="aspect-[4/5] w-full" />
          </div>
          <Select label="Placeholder art" {...form.register('kind')}>
            {KINDS.map((k) => (
              <option key={k} value={k}>
                {k}
              </option>
            ))}
          </Select>
          <p className="text-sm text-muted">Photo upload is connected with the backend. Until then the store shows this drawn art.</p>
        </section>

        {save.isError && <FormError error={save.error} />}
        <Button type="submit" size="lg" loading={save.isPending}>
          Save product
        </Button>
      </div>
    </form>
  )
}
