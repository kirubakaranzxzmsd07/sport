import { Link } from 'react-router'

type SectionHeadingProps = {
  eyebrow?: string
  title: string
  link?: { to: string; label: string }
}

export function SectionHeading({ eyebrow, title, link }: SectionHeadingProps) {
  return (
    <div className="mb-8 flex items-end justify-between gap-4 md:mb-10">
      <div>
        {eyebrow && <p className="font-heading text-eyebrow text-muted uppercase on-dark:text-light-grey">{eyebrow}</p>}
        <h2 className="mt-2 font-heading text-h2">{title}</h2>
      </div>
      {link && (
        <Link to={link.to} className="link-underline shrink-0 pb-1 text-sm font-semibold">
          {link.label}
        </Link>
      )}
    </div>
  )
}
