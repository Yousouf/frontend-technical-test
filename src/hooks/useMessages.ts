import { useCallback } from 'react'
import { getMessages } from '../api/messaging'
import { useFetch } from './useFetch'

export const useMessages = (conversationId: number) => {
  const loadMessages = useCallback(() => getMessages(conversationId), [conversationId])
  const { data: messages, hasError, refresh } = useFetch(loadMessages, 5000)

  return { messages, hasError, refresh }
}