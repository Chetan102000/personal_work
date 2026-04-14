import axios from 'axios'

const baseURL = import.meta.env.VITE_API_BASE_URL
  ? String(import.meta.env.VITE_API_BASE_URL)
  : ''

export const api = axios.create({
  baseURL,
})

export type MemoryDto = { id: number; imageUrl: string; description?: string | null }
export type LoveMessageDto = { id: number; text: string }

export async function fetchMemories() {
  if (!baseURL) return []
  const { data } = await api.get<MemoryDto[]>('/api/memories')
  return data
}

export async function fetchMessages() {
  if (!baseURL) return []
  const { data } = await api.get<LoveMessageDto[]>('/api/messages')
  return data
}

export async function postResponse(answer: 'YES' | 'NO') {
  if (!baseURL) return null
  const { data } = await api.post('/api/responses', { answer })
  return data
}

