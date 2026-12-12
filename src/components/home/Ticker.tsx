import { formatPrice } from '@/utils/format'
import { POLICY } from '@/utils/site'

const ITEMS = [
  'Running',
  'Football',
  'Cricket',
  'Badminton',
  'Training',
  `Free delivery over ${formatPrice(POLICY.freeShippingFrom)}`,
  `${POLICY.returnDays}-day returns`,
  'Cash on Delivery',
]

// Band of sports and store promises that scrolls sideways; pauses on hover
export function Ticker() {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {ITEMS.map((item) => (
        <li key={item} className="flex items-center gap-6 px-6 font-heading text-h4 whitespace-nowrap uppercase md:text-h3">
          {item}
          <span className="h-4 w-1.5 -skew-x-12 bg-charcoal" aria-hidden="true" />
        </li>
      ))}
    </ul>
  )
  return (
    <div className="overflow-hidden bg-orange py-4 text-charcoal">
      <div className="marquee flex w-max hover:[animation-play-state:paused]">
        {row(false)}
        {row(true)}
      </div>
    </div>
  )
}
