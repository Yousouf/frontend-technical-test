import type { FormEvent } from 'react'
import { useState } from 'react'
import type { Message } from '../types/message'
import { getLoggedUserId } from '../utils/getLoggedUserId'
import styles from './MessageForm.module.css'

interface Props {
  conversationId: number
  onSent: (message: Message) => void
}

export default function MessageForm({ conversationId, onSent }: Props) {
  const [text, setText] = useState('')
  const body = text.trim()

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    if (!body) return

    // json-server saves only what we send, so we need more fields than in the swagger
    const message = {
      conversationId,
      authorId: getLoggedUserId(),
      timestamp: Math.floor(Date.now() / 1000),
      body,
    }

    const response = await fetch(`http://localhost:3005/messages/${conversationId}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(message),
    })
    const { id } = await response.json()

    onSent({ ...message, id })
    setText('')
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        type="text"
        className={styles.input}
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Écrivez votre message"
        aria-label="Votre message"
        autoComplete="off"
      />
      <button type="submit" className={styles.button} disabled={!body} aria-label="Envoyer">
        →
      </button>
    </form>
  )
}