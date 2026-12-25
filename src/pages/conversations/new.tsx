import Link from 'next/link'
import { useRouter } from 'next/router'
import { useState } from 'react'
import { createConversation, getUsers } from '../../api/messaging'
import Avatar from '../../components/Avatar'
import ErrorMessage from '../../components/ErrorMessage'
import Layout from '../../components/Layout'
import { useConversations } from '../../hooks/useConversations'
import { useFetch } from '../../hooks/useFetch'
import styles from '../../styles/Conversation.module.css'
import type { User } from '../../types/user'
import { getContact } from '../../utils/getContact'
import { getLoggedUserId } from '../../utils/getLoggedUserId'

export default function NewConversationPage() {
  const router = useRouter()
  const { conversations, hasError, refresh } = useConversations()
  const { data: users, hasError: hasUsersError, refresh: refreshUsers } = useFetch(getUsers, 60000)
  const [isCreating, setIsCreating] = useState(false)
  const [hasCreateError, setHasCreateError] = useState(false)

  const userId = getLoggedUserId()
  const me = users?.find((user) => user.id === userId)

  const handleClick = async (user: User) => {
    if (!me || !conversations || isCreating) return

    // open the existing conversation if there is already one
    const existing = conversations.find((conv) => getContact(conv, userId).id === user.id)
    if (existing) {
      router.push(`/conversations/${existing.id}`)
      return
    }

    setIsCreating(true)
    setHasCreateError(false)

    try {
      const { id } = await createConversation({
        senderId: me.id,
        senderNickname: me.nickname,
        recipientId: user.id,
        recipientNickname: user.nickname,
        lastMessageTimestamp: Math.floor(Date.now() / 1000),
      })
      await refresh()
      router.push(`/conversations/${id}`)
    } catch {
      setHasCreateError(true)
      setIsCreating(false)
    }
  }

  return (
    <Layout conversations={conversations} hasError={hasError} onRetry={refresh}>
      <div className={styles.header}>
        <Link href="/" className={styles.back} aria-label="Retour aux conversations">
          ←
        </Link>
        <h1 className={styles.name}>À qui voulez-vous écrire ?</h1>
      </div>

      {hasCreateError && (
        <p className={styles.error} role="alert">
          La conversation n’a pas été créée. Réessayez.
        </p>
      )}

      {hasUsersError && (
        <ErrorMessage onRetry={refreshUsers}>La liste des membres est indisponible.</ErrorMessage>
      )}

      {!users && !hasUsersError && <p className={styles.info}>Chargement...</p>}

      <ul className={styles.users}>
        {users
          ?.filter((user) => user.id !== userId)
          .map((user) => (
            <li key={user.id}>
              <button
                type="button"
                className={styles.user}
                onClick={() => handleClick(user)}
                disabled={!conversations || isCreating}
              >
                <Avatar id={user.id} nickname={user.nickname} />
                {user.nickname}
              </button>
            </li>
          ))}
      </ul>
    </Layout>
  )
}