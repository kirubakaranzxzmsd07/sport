import axios, { AxiosError, type AxiosResponse } from 'axios'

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
// A web page instead of data means there is no API behind this address yet,
// so treat it as a server error (the page then shows its error message and Retry)
function rejectPages(response: AxiosResponse) {
  if (typeof response.data === 'string' && response.data.trimStart().startsWith('<')) {
    throw new AxiosError('Server error', AxiosError.ERR_BAD_RESPONSE, response.config, response.request, { ...response, status: 502 })
  }
  return response
}

api.interceptors.response.use(rejectPages, (error) => {
  const url: string = error.config?.url ?? ''
  if (error.response?.status === 401 && !url.startsWith('/auth')) {
    window.dispatchEvent(new Event('session-expired'))
  }
  return Promise.reject(error)
})
