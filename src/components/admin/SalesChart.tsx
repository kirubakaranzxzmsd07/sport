import { useState } from 'react'
import { cn } from '@/utils/cn'
import { formatPrice } from '@/utils/format'

type Point = { date: string; total: number }

const day = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short' })
const compact = new Intl.NumberFormat('en-IN', { notation: 'compact', maximumFractionDigits: 1 })

// Rounds the top of the axis up to a clean number (25,000 rather than 23,456)
function niceMax(value: number) {
  if (value <= 0) return 1000
  const magnitude = 10 ** Math.floor(Math.log10(value))
  return ([1, 2, 2.5, 5, 10].find((step) => step * magnitude >= value) ?? 10) * magnitude
}

// Daily sales as columns. Each column shows its value on hover or keyboard focus,
// and the same numbers are in the table below for anyone who can't see the chart.
export function SalesChart({ data }: { data: Point[] }) {
  const [active, setActive] = useState<number | null>(null)
  const top = niceMax(Math.max(...data.map((d) => d.total)))
  const ticks = [top, top / 2, 0]

  return (
    <figure>
      <div className="relative h-60 pl-12">
        {ticks.map((tick) => (
          <div key={tick} className="absolute right-0 left-12 border-t border-light-grey" style={{ bottom: `${(tick / top) * 100}%` }}>
            <span className="absolute -top-2.5 -left-12 w-10 text-right text-xs text-muted tabular-nums">₹{compact.format(tick)}</span>
          </div>
        ))}
        <ol className="relative flex h-full items-end gap-0.5">
          {data.map((point, i) => {
            const height = (point.total / top) * 100
            return (
              <li key={point.date} className="relative flex h-full flex-1 justify-center">
                <button
                  type="button"
                  className="flex h-full w-full cursor-default items-end justify-center"
                  onPointerEnter={() => setActive(i)}
                  onPointerLeave={() => setActive(null)}
                  onFocus={() => setActive(i)}
                  onBlur={() => setActive(null)}
                  aria-label={`${day.format(new Date(point.date))}: ${formatPrice(point.total)}`}
                >
                  <span
                    className="w-full max-w-6 rounded-t-md bg-orange transition-opacity"
                    style={{ height: `${height}%`, opacity: active === null || active === i ? 1 : 0.45 }}
                  />
                </button>
                {active === i && (
                  <span
                    role="presentation"
                    className="surface-dark pointer-events-none absolute z-10 rounded-sm px-3 py-2 text-center whitespace-nowrap shadow-md"
                    style={{ bottom: `calc(${height}% + 8px)` }}
                  >
                    <span className="block text-sm font-semibold">{formatPrice(point.total)}</span>
                    <span className="block text-xs text-light-grey">{day.format(new Date(point.date))}</span>
                  </span>
                )}
              </li>
            )
          })}
        </ol>
      </div>
      <ol className="mt-2 flex gap-0.5 pl-12" aria-hidden="true">
        {data.map((point, i) => (
          <li key={point.date} className={cn('flex-1 text-center text-xs whitespace-nowrap text-muted', i % 4 !== 0 && 'invisible md:visible')}>
            {i % 2 === 0 ? day.format(new Date(point.date)) : ''}
          </li>
        ))}
      </ol>
      <details className="mt-4 text-sm">
        <summary className="cursor-pointer font-medium">View as table</summary>
        <table className="mt-3 w-full max-w-sm">
          <thead>
            <tr className="text-left text-xs text-muted">
              <th scope="col" className="py-1 font-medium">Date</th>
              <th scope="col" className="py-1 text-right font-medium">Sales</th>
            </tr>
          </thead>
          <tbody>
            {data.map((point) => (
              <tr key={point.date} className="border-t border-light-grey">
                <td className="py-1.5">{day.format(new Date(point.date))}</td>
                <td className="py-1.5 text-right tabular-nums">{formatPrice(point.total)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  )
}
