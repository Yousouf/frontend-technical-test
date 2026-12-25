import type { Conversation } from '../types/conversation'
import type { Message } from '../types/message'

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3005'
const TIMEOUT = 5000

const request = async <T>(path: string, options?: RequestInit): Promise<T> => {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    signal: AbortSignal.timeout(TIMEOUT),
  })
  if (!response.ok) throw new Error(`Error ${response.status} on ${path}`)

  return response.json()
}

const get = <T>(path: string) => request<T>(path)

const post = <T>(path: string, body: object) =>
  request<T>(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })

export const getConversations = (userId: number) => get<Conversation[]>(`/conversations/${userId}`)

export const getMessages = (conversationId: number) => get<Message[]>(`/messages/${conversationId}`)

// json-server saves only what we send, so we need more fields than in the swagger
export const sendMessage = (message: Omit<Message, 'id'>) =>
  post<{ id: number }>(`/messages/${message.conversationId}`, message)