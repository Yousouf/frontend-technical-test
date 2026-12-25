import { useState } from 'react'
import styles from './ErrorMessage.module.css'

interface Props {
  children: string
  onRetry: () => Promise<void>
}

export default function ErrorMessage({ children, onRetry }: Props) {
  const [isRetrying, setIsRetrying] = useState(false)

  const handleClick = async () => {
    setIsRetrying(true)
    await onRetry()
    setIsRetrying(false)
  }

  return (
    <div className={styles.error} role="alert">
      <p className={styles.title}>Ce n’est pas vous, c’est nous</p>
      <p className={styles.text}>
        Nos serveurs ont un petit problème. {children} Nous réessayons automatiquement.
      </p>
      <button type="button" className={styles.button} onClick={handleClick} disabled={isRetrying}>
        {isRetrying ? 'Nouvel essai...' : 'Réessayer maintenant'}
      </button>
    </div>
  )
}