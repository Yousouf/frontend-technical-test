import Link from 'next/link'
import { useRouter } from 'next/router'
import Avatar from '../../components/Avatar'
import Layout from '../../components/Layout'
import { useConversations } from '../../hooks/useConversations'
import styles from '../../styles/Conversation.module.css'
import { getContact } from '../../utils/getContact'
import { getLoggedUserId } from '../../utils/getLoggedUserId'
import Conversation from '../../components/Conversation'
import ErrorMessage from '../../components/ErrorMessage'

export default function ConversationPage() {
  const router = useRouter()
  const conversationId = Number(router.query.id)
  const { conversations, hasError, refresh } = useConversations()

  // undefined if the user is not in this conversation
  const conversation = conversations?.find(({ id }) => id === conversationId)
  const contact = conversation && getContact(conversation, getLoggedUserId())

  return (
    <Layout conversations={conversations} hasError={hasError}
      onRetry={refresh} selectedId={conversationId}>
      <div className={styles.header}>
        <Link href="/" className={styles.back} aria-label="Retour aux conversations">
          ←
        </Link>
        {contact && (
          <>
            <Avatar id={contact.id} nickname={contact.nickname} />
            <h1 className={styles.name}>{contact.nickname}</h1>
          </>
        )}
      </div>

      {!conversations && !hasError && <p className={styles.info}>Chargement...</p>}
      {!conversations && hasError && (
        <ErrorMessage onRetry={refresh}>La conversation ne peut pas s’afficher.</ErrorMessage>
      )}
      {conversations && !conversation && (
        <p className={styles.info}>Cette conversation n’existe pas</p>
      )}
      {contact && (
        <Conversation
            key={conversationId}
            conversationId={conversationId}
            contactName={contact.nickname}
        />
      )}
    </Layout>
  )
}