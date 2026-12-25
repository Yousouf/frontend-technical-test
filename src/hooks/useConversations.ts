import { useEffect, useState } from 'react'
import type { Conversation } from '../types/conversation'
import { getLoggedUserId } from '../utils/getLoggedUserId'

export const useConversations = () => {
  // undefined while loading
  const [conversations, setConversations] = useState<Conversation[]>()
  const userId = getLoggedUserId()

  useEffect(() => {
    const loadConversations = async () => {
      const response = await fetch(`http://localhost:3005/conversations/${userId}`)
      setConversations(await response.json())
    }

    loadConversations()
  }, [userId])

  return conversations
}