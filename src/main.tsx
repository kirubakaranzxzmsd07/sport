import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, MemoryRouter } from 'react-router'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { LazyMotion, MotionConfig } from 'motion/react'
import '@fontsource-variable/inter'
import '@fontsource-variable/space-grotesk'
import './styles/index.css'
import App from './App'
import { ShopProvider } from './store/ShopProvider'
import { canRetry } from './utils/errors'

const queryClient = new QueryClient({
  defaultOptions: {
    // Reads retry twice, and only after a network or server error
    queries: { staleTime: 60_000, refetchOnWindowFocus: false, retry: (count, error) => count < 2 && canRetry(error) },
    // Orders, payments and other changes are never retried automatically
    mutations: { retry: false },
  },
})

// The demo preview runs in a frame without real page URLs, so it keeps the route in memory
const Router = import.meta.env.VITE_MEMORY_ROUTER === 'true' ? MemoryRouter : BrowserRouter

// The animation engine downloads separately, after the page has shown
const motionFeatures = () => import('./utils/motionFeatures').then((m) => m.default)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <Router>
        <LazyMotion features={motionFeatures} strict>
          <MotionConfig reducedMotion="user">
            <ShopProvider>
              <App />
            </ShopProvider>
          </MotionConfig>
        </LazyMotion>
      </Router>
    </QueryClientProvider>
  </StrictMode>,
)
