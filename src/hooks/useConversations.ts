import { useContext } from 'react'
import { ConversationsContext } from '../components/ConversationsProvider'

export const useConversations = () => {
  const context = useContext(ConversationsContext)
  if (!context) throw new Error('useConversations needs a ConversationsProvider')

  return context
}