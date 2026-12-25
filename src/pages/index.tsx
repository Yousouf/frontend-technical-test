import Head from 'next/head'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import logo from '../assets/lbc-logo.webp'
import ConversationList from '../components/ConversationList'
import styles from '../styles/Home.module.css'
import type { Conversation } from '../types/conversation'
import { getLoggedUserId } from '../utils/getLoggedUserId'

export default function HomePage() {
  const [conversations, setConversations] = useState<Conversation[]>([])
  const userId = getLoggedUserId()

  useEffect(() => {
    const loadConversations = async () => {
      const response = await fetch(`http://localhost:3005/conversations/${userId}`)
      setConversations(await response.json())
    }

    loadConversations()
  }, [userId])

  return (
    <div className={styles.page}>
      <Head>
        <title>Messages - leboncoin</title>
      </Head>

      <header className={styles.header}>
        <Image src={logo} alt="leboncoin" width={115} height={36} priority />
      </header>

      <main className={styles.main}>
        <section className={styles.list}>
          <h1 className={styles.title}>Messages</h1>
          <ConversationList conversations={conversations} />
        </section>

        <section className={styles.content}>
          <p>Choisissez une conversation</p>
        </section>
      </main>
    </div>
  )
}