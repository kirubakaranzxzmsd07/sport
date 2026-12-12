import { m } from 'motion/react'

type Row = { label: string; value: number; display: string }

// Horizontal bars for one measure. Each row shows its own value, so nothing relies on colour.
export function BarList({ rows, label }: { rows: Row[]; label: string }) {
  const max = Math.max(1, ...rows.map((r) => r.value))
  return (
    <ul className="grid gap-4 p-5" aria-label={label}>
      {rows.map((row, i) => (
        <li key={row.label} className="grid gap-1.5 text-sm">
          <div className="flex justify-between gap-4">
            <span className="truncate">{row.label}</span>
            <span className="shrink-0 font-medium tabular-nums">{row.display}</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-light-grey" aria-hidden="true">
            <m.div
              className="h-full rounded-full bg-orange"
              initial={{ width: 0 }}
              whileInView={{ width: `${(row.value / max) * 100}%` }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </li>
      ))}
    </ul>
  )
}
