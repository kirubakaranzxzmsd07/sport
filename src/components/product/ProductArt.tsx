import { useId, type ReactNode } from 'react'
import type { ProductKind } from '@/types'
import { cn } from '@/utils/cn'

// Drawn placeholder art for products that have no photos yet: one simple shape per product
// type, in the product's colour. Views 1–3 are other angles for the hover image and gallery.

type Paint = { fill: string; dark: string; line: string; mark: string; clip: string }

const GRIP = '#2b2f33'

function shade(hex: string, amount: number) {
  const n = Number.parseInt(hex.slice(1), 16)
  const c = (shift: number) => Math.round(((n >> shift) & 255) * (1 - amount))
  return `rgb(${c(16)} ${c(8)} ${c(0)})`
}

function isLight(hex: string) {
  const n = Number.parseInt(hex.slice(1), 16)
  return 0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255) > 170
}

function pentagon(cx: number, cy: number, r: number, rotate: number) {
  return Array.from({ length: 5 }, (_, i) => {
    const a = ((rotate + 72 * i) * Math.PI) / 180
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`
  }).join(' ')
}

function stripes(from: number, to: number, step: number, draw: (v: number) => string) {
  return Array.from({ length: Math.floor((to - from) / step) + 1 }, (_, i) => draw(from + i * step)).join('')
}

const SHAPES: Record<ProductKind, (p: Paint) => ReactNode> = {
  shoe: ({ fill, dark, line, mark }) => (
    <>
      <path d="M74 336C68 312 72 288 92 280C102 276 112 274 122 272L156 264C178 236 200 214 226 206C244 200 258 204 266 216L284 250C314 256 344 270 358 290C368 304 368 322 352 332C344 336 330 336 320 336Z" fill={fill} stroke={line} strokeWidth="3" strokeLinejoin="round" />
      <path d="M74 336C68 312 72 288 92 280L104 278C98 296 98 318 104 336Z" fill={dark} opacity=".35" />
      <path d="M318 336C330 314 346 300 362 300C368 312 366 326 352 332C344 336 330 336 318 336Z" fill={dark} opacity=".25" />
      <path d="M150 318L176 286L262 296L248 326Z" fill={mark} opacity=".55" />
      <path d="M236 226L258 210M248 240L270 224M262 254L282 240" stroke={line} strokeWidth="5" strokeLinecap="round" />
      <path d="M62 332C62 352 76 360 98 360L336 360C358 360 374 350 374 332C374 326 368 326 360 330L76 332C68 332 62 328 62 332Z" fill="#fafaf8" stroke={line} strokeWidth="3" strokeLinejoin="round" />
      <path d="M70 352C76 357 86 360 98 360L336 360C350 360 362 356 369 348" fill="none" stroke={dark} strokeWidth="7" strokeLinecap="round" />
    </>
  ),
  boot: ({ fill, dark, line, mark }) => (
    <>
      <path d="M76 338C70 318 76 300 96 294L150 286C172 266 198 254 226 252C244 251 258 256 268 268L286 290C320 294 348 304 362 320C370 330 366 338 348 340L96 340Z" fill={fill} stroke={line} strokeWidth="3" strokeLinejoin="round" />
      <path d="M140 330L160 300L232 306L218 334Z" fill={mark} opacity=".55" />
      <path d="M226 264L246 257M236 276L258 268M248 288L270 280" stroke={line} strokeWidth="5" strokeLinecap="round" />
      <path d="M66 338L372 334L370 350L70 354Z" fill={dark} stroke={line} strokeWidth="2" strokeLinejoin="round" />
      {[92, 132, 236, 288, 336].map((x) => (
        <rect key={x} x={x} y="350" width="16" height="16" rx="3" fill={dark} />
      ))}
    </>
  ),
  tee: ({ fill, dark, line, mark }) => (
    <>
      <path d="M174 112Q200 140 226 112L278 130L334 186L302 222L268 202L268 410Q200 420 132 410L132 202L98 222L66 186L122 130Z" fill={fill} stroke={line} strokeWidth="3" strokeLinejoin="round" />
      <path d="M132 202L132 410Q146 412 160 413L160 214Z" fill={dark} opacity=".12" />
      <path d="M174 112Q200 140 226 112" fill="none" stroke={dark} strokeWidth="8" strokeLinecap="round" />
      <path d="M106 212L76 179M294 212L324 179M134 396Q200 406 266 396" fill="none" stroke={line} strokeWidth="3" opacity=".6" />
      <path d="M216 168L236 168L228 194L208 194Z" fill={mark} />
    </>
  ),
  shorts: ({ fill, dark, line, mark }) => (
    <>
      <path d="M118 164L282 164L304 372L216 384L200 268L184 384L96 372Z" fill={fill} stroke={line} strokeWidth="3" strokeLinejoin="round" />
      <path d="M118 164L282 164L284 196L116 196Z" fill={dark} stroke={line} strokeWidth="2" />
      <path d="M194 196l-6 34M206 196l6 34" stroke={line} strokeWidth="3" strokeLinecap="round" />
      <path d="M100 354L182 365M218 365L300 354" stroke={line} strokeWidth="3" opacity=".6" />
      <path d="M128 230L148 230L140 256L120 256Z" fill={mark} />
    </>
  ),
  ball: ({ fill, line, mark, clip }) => (
    <>
      <defs>
        <clipPath id={clip}>
          <circle cx="200" cy="256" r="118" />
        </clipPath>
      </defs>
      <circle cx="200" cy="256" r="120" fill={fill} stroke={line} strokeWidth="3" />
      <g clipPath={`url(#${clip})`} fill={mark}>
        <polygon points={pentagon(200, 256, 40, -90)} />
        {[-90, -18, 54, 126, 198].map((a) => {
          const r = (a * Math.PI) / 180
          return <polygon key={a} points={pentagon(200 + 128 * Math.cos(r), 256 + 128 * Math.sin(r), 40, a + 180)} />
        })}
      </g>
      <path
        d={[-90, -18, 54, 126, 198]
          .map((a) => {
            const r = (a * Math.PI) / 180
            return `M${200 + 40 * Math.cos(r)} ${256 + 40 * Math.sin(r)}L${200 + 88 * Math.cos(r)} ${256 + 88 * Math.sin(r)}`
          })
          .join('')}
        stroke={line}
        strokeWidth="3"
      />
      <ellipse cx="156" cy="196" rx="38" ry="22" fill="#fff" opacity=".25" transform="rotate(-30 156 196)" />
    </>
  ),
  cricketball: ({ fill, line }) => (
    <>
      <circle cx="200" cy="256" r="112" fill={fill} stroke={line} strokeWidth="3" />
      <path d="M96 222C150 290 250 290 304 222M96 240C150 308 250 308 304 240" fill="none" stroke="#f3e7c9" strokeWidth="3" />
      <path d="M96 231C150 299 250 299 304 231" fill="none" stroke="#f3e7c9" strokeWidth="5" strokeDasharray="4 7" />
      <ellipse cx="160" cy="200" rx="34" ry="20" fill="#fff" opacity=".22" transform="rotate(-30 160 200)" />
    </>
  ),
  bat: ({ fill, dark, line }) => (
    <>
      <rect x="190" y="60" width="20" height="146" rx="9" fill={GRIP} />
      <path d={stripes(72, 192, 10, (y) => `M190 ${y}h20`)} stroke="#fff" strokeOpacity=".12" strokeWidth="2" />
      <path d="M176 210Q200 180 224 210Z" fill={fill} stroke={line} strokeWidth="2" />
      <path d="M170 206L230 206C234 272 238 362 238 426C238 442 224 452 200 452C176 452 162 442 162 426C162 362 166 272 170 206Z" fill={fill} stroke={line} strokeWidth="3" strokeLinejoin="round" />
      <path d="M168 236L232 236L233 266L167 266Z" fill={dark} opacity=".6" />
      <path d="M180 280C178 340 176 390 176 432" fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="6" strokeLinecap="round" />
    </>
  ),
  racket: ({ fill, dark, line, clip }) => (
    <>
      <defs>
        <clipPath id={clip}>
          <ellipse cx="200" cy="168" rx="78" ry="104" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clip})`} stroke={line} strokeOpacity=".4" strokeWidth="1.5">
        <path d={stripes(126, 274, 13, (x) => `M${x} 60V280`)} />
        <path d={stripes(70, 270, 13, (y) => `M110 ${y}H290`)} />
      </g>
      <ellipse cx="200" cy="168" rx="84" ry="110" fill="none" stroke={fill} strokeWidth="12" />
      <ellipse cx="200" cy="168" rx="90" ry="116" fill="none" stroke={line} strokeWidth="1.5" opacity=".5" />
      <path d="M170 268L197 300M230 268L203 300" stroke={fill} strokeWidth="9" strokeLinecap="round" />
      <rect x="195" y="296" width="10" height="96" fill={dark} />
      <rect x="186" y="388" width="28" height="84" rx="8" fill={GRIP} />
      <path d={stripes(398, 462, 10, (y) => `M186 ${y}h28`)} stroke="#fff" strokeOpacity=".12" strokeWidth="2" />
    </>
  ),
  shuttle: ({ dark, line, mark }) => (
    <>
      <path d="M170 340L118 156L282 156L230 340Z" fill="#fbfbf9" stroke={line} strokeWidth="2.5" strokeLinejoin="round" />
      <path d={stripes(0, 6, 1, (i) => `M${176 + i * 8} 340L${126 + i * 24.7} 158`)} stroke={dark} strokeOpacity=".35" strokeWidth="2" />
      <ellipse cx="200" cy="156" rx="82" ry="16" fill="#fbfbf9" stroke={line} strokeWidth="2.5" />
      <rect x="166" y="326" width="68" height="18" rx="3" fill={mark} />
      <path d="M166 344L234 344C234 388 220 408 200 408C180 408 166 388 166 344Z" fill="#e9dfc8" stroke={line} strokeWidth="2.5" />
    </>
  ),
  bottle: ({ fill, dark, line, mark }) => (
    <>
      <rect x="146" y="156" width="108" height="276" rx="36" fill={fill} stroke={line} strokeWidth="3" />
      <path d="M166 160L234 160L230 136L170 136Z" fill={dark} />
      <rect x="160" y="94" width="80" height="46" rx="10" fill={dark} stroke={line} strokeWidth="2" />
      <path d="M240 106C274 106 274 130 240 130" fill="none" stroke={dark} strokeWidth="8" strokeLinecap="round" />
      <rect x="146" y="262" width="108" height="36" fill={mark} opacity=".18" />
      <rect x="164" y="178" width="12" height="230" rx="6" fill="#fff" opacity=".22" />
    </>
  ),
  bag: ({ fill, dark, line, mark }) => (
    <>
      <path d="M182 122C182 94 218 94 218 122" fill="none" stroke={dark} strokeWidth="9" strokeLinecap="round" />
      <path d="M126 176C126 138 156 118 200 118C244 118 274 138 274 176L274 414C274 428 264 436 250 436L150 436C136 436 126 428 126 414Z" fill={fill} stroke={line} strokeWidth="3" strokeLinejoin="round" />
      <path d="M140 196C150 156 250 156 260 196" fill="none" stroke={line} strokeWidth="3" strokeDasharray="3 6" />
      <rect x="148" y="286" width="104" height="120" rx="18" fill={dark} fillOpacity=".25" stroke={line} strokeWidth="2" />
      <path d="M160 304H240" stroke={line} strokeWidth="3" />
      <rect x="236" y="298" width="8" height="20" rx="2" fill={line} />
      <path d="M182 330L202 330L194 356L174 356Z" fill={mark} />
    </>
  ),
  cap: ({ fill, dark, line }) => (
    <>
      <path d="M130 302C126 222 168 176 224 172C284 168 322 214 324 302Z" fill={fill} stroke={line} strokeWidth="3" strokeLinejoin="round" />
      <path d="M224 174C210 210 204 254 206 302M224 174C252 206 270 252 276 302" fill="none" stroke={line} strokeOpacity=".45" strokeWidth="2" />
      <path d="M138 296C104 298 70 308 60 322C54 334 76 342 120 338C164 334 200 324 222 308L224 302Z" fill={dark} stroke={line} strokeWidth="3" strokeLinejoin="round" />
      <circle cx="224" cy="172" r="8" fill={dark} />
      <circle cx="262" cy="218" r="4" fill={line} opacity=".5" />
    </>
  ),
  mat: ({ fill, dark, line }) => (
    <>
      <rect x="96" y="226" width="216" height="112" fill={fill} />
      <path d="M96 226H312M96 338H312" stroke={line} strokeWidth="3" />
      <rect x="96" y="238" width="216" height="10" fill="#fff" opacity=".2" />
      <path d="M96 226A30 56 0 0 0 96 338" fill={fill} stroke={line} strokeWidth="3" />
      <ellipse cx="312" cy="282" rx="30" ry="56" fill={dark} stroke={line} strokeWidth="3" />
      <ellipse cx="312" cy="282" rx="20" ry="38" fill="none" stroke={fill} strokeWidth="3" />
      <ellipse cx="312" cy="282" rx="10" ry="19" fill="none" stroke={fill} strokeWidth="3" />
      <rect x="160" y="220" width="14" height="124" rx="3" fill={GRIP} opacity=".8" />
      <rect x="240" y="220" width="14" height="124" rx="3" fill={GRIP} opacity=".8" />
    </>
  ),
  socks: ({ fill, dark, line }) => {
    const sock = (transform: string | undefined, opacity: number) => (
      <g transform={transform} opacity={opacity}>
        <path d="M168 108L238 108L238 290C238 318 256 336 290 342L318 348C348 354 354 392 326 404C312 410 286 410 254 404L214 396C180 390 162 364 164 332Z" fill={fill} stroke={line} strokeWidth="3" strokeLinejoin="round" />
        <path d="M168 108H238V140H168Z" fill={dark} />
        <path d="M164 332C162 364 180 390 214 396L222 360C200 356 188 344 186 324Z" fill={dark} opacity=".35" />
        <path d="M318 348C348 354 354 392 326 404C318 407 310 408 300 408C306 386 304 362 296 344Z" fill={dark} opacity=".35" />
      </g>
    )
    return (
      <>
        {sock('translate(-52 -16)', 0.6)}
        {sock(undefined, 1)}
      </>
    )
  },
}

// Where the floor shadow sits under each shape
const FLOOR: Record<ProductKind, number> = {
  shoe: 366, boot: 372, tee: 420, shorts: 392, ball: 384, cricketball: 376, bat: 460,
  racket: 482, shuttle: 414, bottle: 440, bag: 444, cap: 348, mat: 346, socks: 416,
}

const VIEWS = [
  { bg: 'fill-light-grey', transform: undefined },
  { bg: 'fill-off-white', transform: 'translate(400 0) scale(-1 1) rotate(-8 200 260)' },
  { bg: 'fill-light-grey', transform: 'translate(200 250) scale(1.7) translate(-240 -280)' },
  { bg: 'fill-muted-orange', transform: 'rotate(-14 200 260)' },
]

type ProductArtProps = {
  kind: ProductKind
  color: string
  view?: number
  label?: string
  bare?: boolean // no background, for art placed on coloured panels
  fit?: 'slice' | 'meet' // slice fills the box, meet shows the whole drawing
  className?: string
}

export function ProductArt({ kind, color, view = 0, label, bare = false, fit = 'slice', className }: ProductArtProps) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const { bg, transform } = VIEWS[view % VIEWS.length]
  const light = isLight(color)
  const paint: Paint = {
    fill: color,
    dark: shade(color, 0.42),
    line: shade(color, light ? 0.45 : 0.6),
    mark: light ? GRIP : '#f6f6f3',
    clip: `clip-${id}`,
  }

  return (
    <svg
      viewBox="0 0 400 500"
      preserveAspectRatio={`xMidYMid ${fit}`}
      role={label ? 'img' : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
      className={cn('block', className)}
    >
      {!bare && <rect width="400" height="500" className={bg} />}
      {view % VIEWS.length !== 2 && (
        <ellipse cx="200" cy={FLOOR[kind]} rx="128" ry="12" className="fill-charcoal" opacity={bare ? 0.18 : 0.08} />
      )}
      <g transform={transform}>{SHAPES[kind](paint)}</g>
    </svg>
  )
}
