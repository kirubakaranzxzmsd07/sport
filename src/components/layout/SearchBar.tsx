import { useId, useState, type FormEvent } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import { Search } from 'lucide-react'
import { cn } from '@/utils/cn'

type SearchBarProps = { className?: string; autoFocus?: boolean; onSearch?: () => void }

export function SearchBar({ className, autoFocus, onSearch }: SearchBarProps) {
  const id = useId()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const [text, setText] = useState(params.get('q') ?? '')

  function submit(event: FormEvent) {
    event.preventDefault()
    const q = text.trim()
    navigate(q ? `/shop?q=${encodeURIComponent(q)}` : '/shop')
    onSearch?.()
  }

  return (
    <form role="search" onSubmit={submit} className={cn('relative', className)}>
      <label htmlFor={id} className="sr-only">
        Search products
      </label>
      <Search className="pointer-events-none absolute top-1/2 left-3 size-4.5 -translate-y-1/2 text-muted" aria-hidden="true" />
      <input
        id={id}
        type="search"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Search products"
        autoFocus={autoFocus}
        enterKeyHint="search"
        className="h-10 w-full rounded-sm border border-steel bg-off-white pr-3 pl-10 text-base transition-colors placeholder:text-muted hover:border-charcoal focus:bg-white md:text-sm"
      />
    </form>
  )
}
