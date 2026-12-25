import { useFetch } from '../hooks/useFetch'
import styles from '../styles/Conversation.module.css'
import type { Message } from '../types/message'
import ErrorMessage from './ErrorMessage'
import MessageForm from './MessageForm'
import MessageList from './MessageList'
import { useMessages } from '../hooks/useMessages'

interface Props {
  conversationId: number
  contactName: string
}

export default function Conversation({ conversationId, contactName }: Props) {
   const { messages, hasError, refresh } = useMessages(conversationId)

  return (
    <>
      {hasError && (
        <ErrorMessage onRetry={refresh}>
          Le serveur ne répond pas. Les derniers messages ne sont peut-être pas affichés.
        </ErrorMessage>
      )}

      {!messages && !hasError && <p className={styles.info}>Chargement...</p>}

      {messages && (
        <>
          <MessageList messages={messages} contactName={contactName} />
          <MessageForm conversationId={conversationId} onSent={refresh} />
        </>
      )}
    </>
  )
}