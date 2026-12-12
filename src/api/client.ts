import axios from 'axios'

// Sample data runs in development unless VITE_USE_MOCK=false. A production build only uses it
// when VITE_USE_MOCK=true is set on purpose (for a demo); otherwise it is left out of the bundle.
export const USE_MOCK = import.meta.env.DEV
  ? import.meta.env.VITE_USE_MOCK !== 'false'
  : import.meta.env.VITE_USE_MOCK === 'true'

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? '/api',
  timeout: 10_000,
  withCredentials: true, // the backend keeps the session in an httpOnly cookie
})

if (USE_MOCK) {
  api.defaults.adapter = async (config) => (await import('./mock/adapter')).mockAdapter(config)
}

// A 401 outside the login calls means the session ran out
api.interceptors.response.use(undefined, (error) => {
  const url: string = error.config?.url ?? ''
  if (error.response?.status === 401 && !url.startsWith('/auth')) {
    window.dispatchEvent(new Event('session-expired'))
  }
  return Promise.reject(error)
})
