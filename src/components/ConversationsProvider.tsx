import type { ReactNode } from 'react'
import { createContext, useCallback } from 'react'
import { getConversations } from '../api/messaging'
import { useFetch } from '../hooks/useFetch'
import type { Conversation } from '../types/conversation'
import { getLoggedUserId } from '../utils/getLoggedUserId'

interface ConversationsContextValue {
  conversations?: Conversation[]
  hasError: boolean
  refresh: () => Promise<void>
}

export const ConversationsContext = createContext<ConversationsContextValue | null>(null)

// loads the conversations once and shares them with all the pages
export default function ConversationsProvider({ children }: { children: ReactNode }) {
  const userId = getLoggedUserId()
  const loadConversations = useCallback(() => getConversations(userId), [userId])
  const { data, hasError, refresh } = useFetch(loadConversations, 15000)

  // never show a conversation between other users
  const conversations = data?.filter(
    ({ senderId, recipientId }) => senderId === userId || recipientId === userId
  )

  return (
    <ConversationsContext.Provider value={{ conversations, hasError, refresh }}>
      {children}
    </ConversationsContext.Provider>
  )
}