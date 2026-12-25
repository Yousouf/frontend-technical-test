import { useCallback } from 'react'
import { getConversations } from '../api/messaging'
import { getLoggedUserId } from '../utils/getLoggedUserId'
import { useFetch } from './useFetch'

export const useConversations = () => {
  const userId = getLoggedUserId()
  const loadConversations = useCallback(() => getConversations(userId), [userId])
  const { data, hasError, refresh } = useFetch(loadConversations, 15000)

  // never show a conversation between other users
  const conversations = data?.filter(
    ({ senderId, recipientId }) => senderId === userId || recipientId === userId
  )

  return { conversations, hasError, refresh }
}