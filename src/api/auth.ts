import type { User } from '@/types'
import { api } from './client'

export async function getMe() {
  const { data } = await api.get<User>('/auth/me')
  return data
}

export async function login(input: { email: string; password: string }) {
  const { data } = await api.post<User>('/auth/login', input)
  return data
}

export async function register(input: { name: string; email: string; password: string }) {
  const { data } = await api.post<User>('/auth/register', input)
  return data
}

export async function logout() {
  await api.post('/auth/logout')
}

export async function forgotPassword(email: string) {
  await api.post('/auth/forgot-password', { email })
}

export async function resetPassword(token: string, password: string) {
  await api.post('/auth/reset-password', { token, password })
}
