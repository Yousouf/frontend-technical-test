import Link from 'next/link'
import type { Conversation } from '../types/conversation'
import { formatDate } from '../utils/formatDate'
import { getContact } from '../utils/getContact'
import { getLoggedUserId } from '../utils/getLoggedUserId'
import Avatar from './Avatar'
import styles from './ConversationList.module.css'

interface Props {
  conversations: Conversation[]
  selectedId?: number
}

export default function ConversationList({ conversations, selectedId }: Props) {
  // most recent first
  const sortedConversations = [...conversations].sort(
    (a, b) => b.lastMessageTimestamp - a.lastMessageTimestamp
  )

  return (
    <ul className={styles.list}>
      {sortedConversations.map((conversation) => {
        const contact = getContact(conversation, getLoggedUserId())

        return (
          <li key={conversation.id}>
            <Link
              href={`/conversations/${conversation.id}`}
              className={styles.item}
              aria-current={conversation.id === selectedId ? 'page' : undefined}
            >
              <Avatar id={contact.id} nickname={contact.nickname} />
              <span className={styles.name}>{contact.nickname}</span>
              <span className={styles.date}>{formatDate(conversation.lastMessageTimestamp)}</span>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}