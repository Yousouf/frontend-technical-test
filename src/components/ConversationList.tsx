import type { Conversation } from '../types/conversation'
import { formatDate } from '../utils/formatDate'
import { getLoggedUserId } from '../utils/getLoggedUserId'
import Avatar from './Avatar'
import styles from './ConversationList.module.css'

interface Props {
  conversations: Conversation[]
}

export default function ConversationList({ conversations }: Props) {
  const userId = getLoggedUserId()

  // most recent first
  const sortedConversations = [...conversations].sort(
    (a, b) => b.lastMessageTimestamp - a.lastMessageTimestamp
  )

  return (
    <ul className={styles.list}>
      {sortedConversations.map((conversation) => {
        const isSender = conversation.senderId === userId
        const contactId = isSender ? conversation.recipientId : conversation.senderId
        const contactName = isSender ? conversation.recipientNickname : conversation.senderNickname

        return (
          <li key={conversation.id} className={styles.item}>
            <Avatar id={contactId} nickname={contactName} />
            <span className={styles.name}>{contactName}</span>
            <span className={styles.date}>{formatDate(conversation.lastMessageTimestamp)}</span>
          </li>
        )
      })}
    </ul>
  )
}