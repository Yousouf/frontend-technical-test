import Head from 'next/head'
import Image from 'next/image'
import type { ReactNode } from 'react'
import logo from '../assets/lbc-logo.webp'
import type { Conversation } from '../types/conversation'
import ConversationList from './ConversationList'
import styles from './Layout.module.css'
import ErrorMessage from './ErrorMessage'

interface Props {
  conversations?: Conversation[]
  selectedId?: number
  hasError: boolean
  onRetry: () => void
  children: ReactNode
}

export default function Layout({ conversations = [], selectedId, hasError, onRetry, children }: Props) {
  return (
    <div className={selectedId === undefined ? styles.listView : styles.conversationView}>
      <Head>
        <title>Messages - leboncoin</title>
      </Head>

      <header className={styles.header}>
        <Image src={logo} alt="leboncoin" width={115} height={36} priority />
      </header>

      <main className={styles.main}>
        <section className={styles.list}>
          <h1 className={styles.title}>Messages</h1>
          {hasError && (
            <ErrorMessage onRetry={onRetry}>
              Le serveur ne répond pas. Vos conversations ne sont peut-être pas à jour.
            </ErrorMessage>
          )}
          <ConversationList conversations={conversations} selectedId={selectedId} />
        </section>

        <section className={styles.content}>{children}</section>
      </main>
    </div>
  )
}