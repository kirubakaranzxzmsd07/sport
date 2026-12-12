import { useState } from 'react'
import { Ruler } from 'lucide-react'
import { Modal } from '@/components/ui/Modal'

const SHOES = [
  ['UK 6', 'EU 40', 'US 7', '24.5'],
  ['UK 7', 'EU 41', 'US 8', '25.5'],
  ['UK 8', 'EU 42', 'US 9', '26.5'],
  ['UK 9', 'EU 43', 'US 10', '27.5'],
  ['UK 10', 'EU 44.5', 'US 11', '28.5'],
  ['UK 11', 'EU 46', 'US 12', '29.5'],
]
const CLOTHES = [
  ['S', '88–96', '74–82'],
  ['M', '96–104', '82–90'],
  ['L', '104–112', '90–98'],
  ['XL', '112–120', '98–106'],
  ['XXL', '120–128', '106–114'],
]

// Shown for shoe sizes (UK 7) and clothing sizes (S, M, L); other products don't need it
export function SizeGuide({ sizes }: { sizes: string[] }) {
  const [open, setOpen] = useState(false)
  const shoes = sizes.some((s) => s.startsWith('UK'))
  const clothes = sizes.some((s) => ['S', 'M', 'L', 'XL'].includes(s))
  if (!shoes && !clothes) return null

  const head = shoes ? ['UK', 'EU', 'US', 'Foot length (cm)'] : ['Size', 'Chest (cm)', 'Waist (cm)']
  const rows = shoes ? SHOES : CLOTHES

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="link-underline flex cursor-pointer items-center gap-1.5 pb-0.5 text-sm font-medium">
        <Ruler className="size-4" aria-hidden="true" />
        Size guide
      </button>
      <Modal open={open} onClose={() => setOpen(false)} title="Size guide">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-light-grey text-left text-muted">
              {head.map((h) => (
                <th key={h} className="py-2 pr-3 font-medium">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="tabular-nums">
            {rows.map((row) => (
              <tr key={row[0]} className="border-b border-light-grey">
                {row.map((cell) => (
                  <td key={cell} className="py-2.5 pr-3">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-4 text-sm text-muted">
          {shoes ? 'Measure your foot from heel to longest toe. Between sizes? Go half a size up.' : 'Measure around the fullest part of your chest and your natural waist.'}{' '}
          Fit can vary a little between brands.
        </p>
      </Modal>
    </>
  )
}
