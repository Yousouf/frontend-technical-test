import styles from './ErrorMessage.module.css'

interface Props {
  children: string
  onRetry: () => void
}

export default function ErrorMessage({ children, onRetry }: Props) {
  return (
    <div className={styles.error} role="alert">
      <p className={styles.text}>{children}</p>
      <button type="button" className={styles.button} onClick={onRetry}>
        Réessayer
      </button>
    </div>
  )
}