import { Banknote, RotateCcw, ShieldCheck, Truck } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { formatPrice } from '@/utils/format'
import { POLICY } from '@/utils/site'

const ITEMS = [
  { icon: Truck, title: 'Free delivery', text: `On orders over ${formatPrice(POLICY.freeShippingFrom)}, in ${POLICY.deliveryDays}` },
  { icon: RotateCcw, title: `${POLICY.returnDays}-day returns`, text: 'Unworn items in their original packaging' },
  { icon: ShieldCheck, title: 'Secure payments', text: 'UPI, cards and net banking through a trusted gateway' },
  { icon: Banknote, title: 'Cash on Delivery', text: 'Pay when your order arrives' },
]

export function ValueProps() {
  return (
    <section aria-labelledby="why-title" className="mt-10 border-y border-light-grey bg-white">
      <h2 id="why-title" className="sr-only">
        Why shop with us
      </h2>
      <Container className="grid grid-cols-1 divide-y divide-light-grey md:grid-cols-2 md:divide-y-0 lg:grid-cols-4 lg:divide-x">
        {ITEMS.map(({ icon: Icon, title, text }) => (
          <div key={title} className="flex gap-4 py-6 lg:px-6 lg:first:pl-0">
            <Icon className="size-7 shrink-0 text-orange" strokeWidth={1.5} aria-hidden="true" />
            <div>
              <h3 className="font-heading text-h4">{title}</h3>
              <p className="mt-1 text-sm text-muted">{text}</p>
            </div>
          </div>
        ))}
      </Container>
    </section>
  )
}
