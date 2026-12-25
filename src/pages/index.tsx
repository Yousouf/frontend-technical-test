import Layout from '../components/Layout'
import { useConversations } from '../hooks/useConversations'
import styles from '../styles/Conversation.module.css'

export default function HomePage() {
  const conversations = useConversations()

  return (
    <Layout conversations={conversations}>
      <p className={styles.info}>Choisissez une conversation</p>
    </Layout>
  )
}