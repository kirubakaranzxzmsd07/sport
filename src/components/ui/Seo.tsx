import { useLocation } from 'react-router'
import { SITE_NAME, SITE_URL } from '@/utils/site'

type SeoProps = { title?: string; description?: string; noindex?: boolean }

// React moves these tags into <head>
export function Seo({ title, description, noindex = false }: SeoProps) {
  const { pathname } = useLocation()
  const fullTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} | Sports equipment, footwear and apparel`
  const url = `${SITE_URL}${pathname}`

  return (
    <>
      <title>{fullTitle}</title>
      {description && <meta name="description" content={description} />}
      <link rel="canonical" href={url} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content="website" />
      {description && <meta property="og:description" content={description} />}
      {noindex && <meta name="robots" content="noindex" />}
    </>
  )
}

// Structured data. "<" is escaped so text from the database can't close the script tag.
export function JsonLd({ data }: { data: object }) {
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
  )
}
