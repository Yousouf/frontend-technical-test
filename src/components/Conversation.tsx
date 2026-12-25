import { useEffect, useState } from 'react'
import styles from '../styles/Conversation.module.css'
import type { Message } from '../types/message'
import MessageList from './MessageList'
import MessageForm from './MessageForm'

interface Props {
  conversationId: number
  contactName: string
}

export default function Conversation({ conversationId, contactName }: Props) {
  // undefined while loading
  const [messages, setMessages] = useState<Message[]>()

  useEffect(() => {
    const loadMessages = async () => {
      const response = await fetch(`http://localhost:3005/messages/${conversationId}`)
      setMessages(await response.json())
    }

    loadMessages()
  }, [conversationId])

   const handleSent = (message: Message) => {
    setMessages((current = []) => [...current, message])
  }

  if (!messages) return <p className={styles.info}>Chargement...</p>

  return (
    <>
      <MessageList messages={messages} contactName={contactName} />
      <MessageForm conversationId={conversationId} onSent={handleSent} />
    </>
  )
}