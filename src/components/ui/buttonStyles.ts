import { cn } from '@/utils/cn'

// Each variant also knows how to look inside a `surface-dark` section
const variants = {
  primary:
    'bg-orange text-charcoal hover:bg-charcoal hover:text-white on-dark:hover:bg-white on-dark:hover:text-charcoal',
  secondary:
    'bg-charcoal text-white hover:bg-orange hover:text-charcoal on-dark:bg-white on-dark:text-charcoal on-dark:hover:bg-orange',
  outline:
    'border border-current hover:bg-charcoal hover:text-white on-dark:hover:bg-white on-dark:hover:text-charcoal',
  ghost: 'hover:bg-light-grey on-dark:hover:bg-dark-grey',
}

const sizes = {
  sm: 'h-9 px-4 text-xs',
  md: 'h-11 px-6 text-sm',
  lg: 'h-14 px-8 text-sm',
  field: 'h-12 px-6 text-sm', // same height as inputs, for inline forms
  icon: 'size-11',
}

export type ButtonVariant = keyof typeof variants
export type ButtonSize = keyof typeof sizes

// Also used for links that look like buttons: <Link className={buttonStyles()} />
export function buttonStyles(variant: ButtonVariant = 'primary', size: ButtonSize = 'md') {
  return cn(
    'inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-sm font-heading font-semibold uppercase tracking-wider',
    'transition duration-200 ease-out active:scale-98 disabled:cursor-not-allowed disabled:not-aria-busy:opacity-50',
    variants[variant],
    sizes[size],
  )
}
