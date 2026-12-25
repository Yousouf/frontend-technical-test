import type { FormEvent } from 'react'
import { useState } from 'react'
import { sendMessage } from '../api/messaging'
import { getLoggedUserId } from '../utils/getLoggedUserId'
import styles from './MessageForm.module.css'

interface Props {
  conversationId: number
  onSent: () => void
}

export default function MessageForm({ conversationId, onSent }: Props) {
  const [text, setText] = useState('')
  const [isSending, setIsSending] = useState(false)
  const [hasError, setHasError] = useState(false)
  const body = text.trim()

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    if (!body || isSending) return

    setIsSending(true)
    setHasError(false)

    try {
      await sendMessage({
        conversationId,
        authorId: getLoggedUserId(),
        timestamp: Math.floor(Date.now() / 1000),
        body,
      })
      setText('')
      onSent()
    } catch {
      // the text stays in the field so the user can try again
      setHasError(true)
    }

    setIsSending(false)
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      {hasError && (
        <p className={styles.error} role="alert">
          Votre message n’a pas été envoyé. Réessayez.
        </p>
      )}
      <input
        type="text"
        className={styles.input}
        value={text}
        onChange={(event) => setText(event.target.value)}
        readOnly={isSending}
        maxLength={1000}
        placeholder="Écrivez votre message"
        aria-label="Votre message"
        autoComplete="off"
      />
      <button
        type="submit"
        className={styles.button}
        disabled={!body || isSending}
        aria-label="Envoyer"
      >
        →
      </button>
    </form>
  )
}