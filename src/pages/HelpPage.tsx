import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { Container } from '@/components/ui/Container'
import { Seo } from '@/components/ui/Seo'
import { formatPrice } from '@/utils/format'
import { CONTACT, POLICY } from '@/utils/site'

const SECTIONS = [
  {
    id: 'delivery',
    title: 'Delivery',
    text: [
      `Standard delivery takes ${POLICY.deliveryDays} and is free on orders over ${formatPrice(POLICY.freeShippingFrom)}. Below that it costs ${formatPrice(POLICY.shippingFee)}.`,
      `Express delivery takes ${POLICY.expressDays} and costs ${formatPrice(POLICY.expressFee)}.`,
    ],
  },
  {
    id: 'returns',
    title: 'Returns',
    text: [
      `Return unworn items in their original packaging within ${POLICY.returnDays} days of delivery.`,
      'Start a return from My orders. Refunds go back to the original payment method, or to your bank account for Cash on Delivery orders.',
    ],
  },
  {
    id: 'payments',
    title: 'Payments',
    text: [
      'Pay by UPI, debit or credit card, or net banking through our payment gateway. Card details are entered on the gateway and never stored by us.',
      'Cash on Delivery is available on eligible orders.',
    ],
  },
  {
    id: 'contact',
    title: 'Contact us',
    text: [`Email ${CONTACT.email} or call ${CONTACT.phone}, ${CONTACT.hours}.`],
  },
]

export default function HelpPage() {
  const { hash } = useLocation()

  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [hash])

  return (
    <Container className="py-10 md:py-16">
      <Seo title="Help" description="Delivery, returns, payments and contact details." />
      <h1 className="font-heading text-h1">Help</h1>
      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <nav aria-label="Help topics" className="lg:col-span-3">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 lg:flex-col">
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="link-underline pb-1 text-sm font-medium">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="divide-y divide-light-grey border-t border-light-grey lg:col-span-8 lg:col-start-5">
          {SECTIONS.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-24 py-8">
              <h2 className="font-heading text-h3">{s.title}</h2>
              {s.text.map((line) => (
                <p key={line} className="mt-3 max-w-prose">
                  {line}
                </p>
              ))}
            </section>
          ))}
        </div>
      </div>
    </Container>
  )
}
