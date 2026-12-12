import { Component, type ReactNode } from 'react'
import { Button } from '@/components/ui/Button'
import { MESSAGES } from '@/utils/errors'

// Catches a crash in one page so the header, footer and the rest of the app keep working
export class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error: unknown) {
    console.error(error) // send to an error-tracking service in production
  }

  render() {
    if (!this.state.failed) return this.props.children
    return (
      <div role="alert" className="flex flex-col items-center px-4 py-24 text-center">
        <h1 className="font-heading text-h3">{MESSAGES.server}</h1>
        <Button className="mt-6" onClick={() => window.location.reload()}>
          Reload page
        </Button>
      </div>
    )
  }
}
