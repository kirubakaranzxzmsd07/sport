import axios from 'axios'

export const MESSAGES = {
  network: 'Unable to connect. Please check your internet connection.',
  server: 'Something went wrong. Please try again.',
  session: 'Your session has expired. Please sign in again.',
}

// Turns any request error into a message people can act on
export function errorMessage(error: unknown) {
  if (!axios.isAxiosError(error)) return MESSAGES.server
  if (!error.response) return MESSAGES.network
  const { status, data } = error.response
  const message = (data as { message?: unknown } | undefined)?.message
  if (status < 500 && typeof message === 'string') return message
  return status === 401 ? MESSAGES.session : MESSAGES.server
}

export function statusOf(error: unknown) {
  return axios.isAxiosError(error) ? error.response?.status : undefined
}

// Only safe to retry when the server was unreachable or failed, never for 4xx answers
export function canRetry(error: unknown) {
  const status = statusOf(error)
  return status === undefined || status >= 500
}
