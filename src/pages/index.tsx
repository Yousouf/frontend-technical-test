import Layout from '../components/Layout'
import { useConversations } from '../hooks/useConversations'
import styles from '../styles/Conversation.module.css'

export default function HomePage() {
  const { conversations, hasError, refresh } = useConversations()

  return (
    <Layout conversations={conversations} hasError={hasError} onRetry={refresh} isHome>
      <p className={styles.info}>Choisissez une conversation</p>
    </Layout>
  )
}