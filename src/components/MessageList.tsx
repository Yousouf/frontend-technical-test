import { useEffect, useRef } from 'react'
import type { Message } from '../types/message'
import { formatDate, formatTime } from '../utils/formatDate'
import { getLoggedUserId } from '../utils/getLoggedUserId'
import styles from './MessageList.module.css'

interface Props {
  messages: Message[]
  contactName: string
}

export default function MessageList({ messages, contactName }: Props) {
  const listRef = useRef<HTMLDivElement>(null)

  // scroll to the last message
  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight
    }
  }, [messages.length])

  // oldest first
  const sortedMessages = [...messages].sort((a, b) => a.timestamp - b.timestamp)

  return (
    <div
      ref={listRef}
      className={styles.list}
      role="log"
      aria-label={`Messages avec ${contactName}`}
      tabIndex={0}
    >
      {messages.length === 0 && <p className={styles.empty}>Aucun message</p>}

      {sortedMessages.map((message, index) => {
        const isMine = message.authorId === getLoggedUserId()
        const day = formatDate(message.timestamp)
        const isNewDay = index === 0 || day !== formatDate(sortedMessages[index - 1].timestamp)

        return (
          <div key={message.id}>
            {isNewDay && <p className={styles.day}>{day}</p>}

            <div className={isMine ? styles.mine : styles.theirs}>
              {!isMine && <span className={styles.author}>{contactName}</span>}
              <p className={styles.bubble}>{message.body}</p>
              <span className={styles.time}>{formatTime(message.timestamp)}</span>
            </div>
          </div>
        )
      })}
    </div>
  )
}