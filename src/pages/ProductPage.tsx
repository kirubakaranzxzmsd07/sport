import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { Banknote, RotateCcw, Truck } from 'lucide-react'
import { EmptyState } from '@/components/feedback/EmptyState'
import { ErrorState } from '@/components/feedback/ErrorState'
import { ProductDetailSkeleton, ProductGridSkeleton } from '@/components/feedback/Skeletons'
import { BuyBox } from '@/components/product/BuyBox'
import { Gallery } from '@/components/product/Gallery'
import { ProductRail } from '@/components/product/ProductGrid'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { buttonStyles } from '@/components/ui/buttonStyles'
import { Container } from '@/components/ui/Container'
import { Price } from '@/components/ui/Price'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { JsonLd, Seo } from '@/components/ui/Seo'
import { useCategories, useProduct, useRelated } from '@/hooks/useProducts'
import type { Product } from '@/types'
import { statusOf } from '@/utils/errors'
import { formatPrice } from '@/utils/format'
import { photosOf } from '@/utils/images'
import { POLICY, SITE_URL } from '@/utils/site'

export default function ProductPage() {
  const { slug = '' } = useParams()
  const product = useProduct(slug)

  if (product.isPending) return <ProductDetailSkeleton />
  if (product.isError) {
    return statusOf(product.error) === 404 ? (
      <EmptyState
        title="This product is no longer available."
        page
        text="It may have sold out or been removed."
        action={
          <Link to="/shop" className={buttonStyles()}>
            Browse products
          </Link>
        }
      />
    ) : (
      <ErrorState error={product.error} onRetry={() => product.refetch()} />
    )
  }
  return <ProductDetails product={product.data} />
}

function ProductDetails({ product }: { product: Product }) {
  const [color, setColor] = useState(
    (product.colors.find((c) => product.variants.some((v) => v.color === c.name && v.stock > 0)) ?? product.colors[0]).name,
  )
  const hex = product.colors.find((c) => c.name === color)?.hex ?? product.colors[0].hex
  const category = useCategories().data?.find((c) => c.slug === product.category)
  const inStock = product.variants.some((v) => v.stock > 0)

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    brand: { '@type': 'Brand', name: product.brand },
    sku: product.variants[0]?.sku,
    image: photosOf(product, color),
    offers: {
      '@type': 'Offer',
      url: `${SITE_URL}/products/${product.slug}`,
      priceCurrency: 'INR',
      price: product.price,
      availability: inStock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
    },
  }

  const delivery = [
    { icon: Truck, text: `Free delivery on orders over ${formatPrice(POLICY.freeShippingFrom)}. Arrives in ${POLICY.deliveryDays}.` },
    { icon: RotateCcw, text: `Free returns within ${POLICY.returnDays} days on unworn items.` },
    { icon: Banknote, text: 'Cash on Delivery available.' },
  ]

  return (
    <>
      <Seo title={product.name} description={product.description} />
      <JsonLd data={structuredData} />
      <Container className="py-6 md:py-10">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Shop', to: '/shop' },
            ...(category ? [{ label: category.name, to: `/shop/${category.slug}` }] : []),
            { label: product.name },
          ]}
        />

        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Gallery product={product} color={color} colorHex={hex} />
          </div>
          <div className="lg:sticky lg:top-24 lg:col-span-5 lg:self-start">
            <p className="font-heading text-eyebrow text-muted uppercase">{product.brand}</p>
            <h1 className="mt-2 font-heading text-h2">{product.name}</h1>
            <Price amount={product.price} originalPrice={product.originalPrice} size="lg" className="mt-4" />
            <p className="mt-1 text-sm text-muted">Inclusive of all taxes</p>
            <div className="mt-8">
              <BuyBox key={product.id} product={product} color={color} onColorChange={setColor} />
            </div>
            <ul className="mt-8 space-y-3 border-t border-light-grey pt-6 text-sm">
              {delivery.map(({ icon: Icon, text }) => (
                <li key={text} className="flex gap-3">
                  <Icon className="size-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  {text}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-10 border-t border-light-grey pt-10 lg:grid-cols-12">
          <section className="lg:col-span-5">
            <h2 className="font-heading text-h3">Description</h2>
            <p className="mt-4 text-lg">{product.description}</p>
          </section>
          <section className="lg:col-span-6 lg:col-start-7">
            <h2 className="font-heading text-h3">Specifications</h2>
            <dl className="mt-4 divide-y divide-light-grey border-y border-light-grey text-sm">
              {product.specs.map((spec) => (
                <div key={spec.label} className="grid grid-cols-[40%_1fr] gap-4 py-3">
                  <dt className="text-muted">{spec.label}</dt>
                  <dd>{spec.value}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>

        <Related slug={product.slug} />
      </Container>
    </>
  )
}

function Related({ slug }: { slug: string }) {
  const related = useRelated(slug)
  if (related.data?.length === 0 || related.isError) return null
  return (
    <section className="mt-16 md:mt-24">
      <SectionHeading eyebrow="More like this" title="You may also like" />
      {related.isPending ? <ProductGridSkeleton count={4} className="md:grid-cols-4" /> : <ProductRail products={related.data} />}
    </section>
  )
}
