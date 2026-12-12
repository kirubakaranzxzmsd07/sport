import { Link } from 'react-router'
import { MapPinOff } from 'lucide-react'
import { EmptyState } from '@/components/feedback/EmptyState'
import { buttonStyles } from '@/components/ui/buttonStyles'
import { Container } from '@/components/ui/Container'
import { Seo } from '@/components/ui/Seo'

export default function NotFoundPage() {
  return (
    <Container>
      <Seo title="Page not found" noindex />
      <EmptyState
        icon={MapPinOff}
        title="We couldn't find that page."
        page
        text="The link may be old or mistyped."
        action={
          <div className="flex flex-wrap justify-center gap-3">
            <Link to="/" className={buttonStyles()}>
              Go to home
            </Link>
            <Link to="/shop" className={buttonStyles('outline')}>
              Shop all products
            </Link>
          </div>
        }
      />
    </Container>
  )
}
