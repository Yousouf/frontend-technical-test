import Head from 'next/head'
import Image from 'next/image'
import type { ReactNode } from 'react'
import logo from '../assets/lbc-logo.webp'
import type { Conversation } from '../types/conversation'
import ConversationList from './ConversationList'
import styles from './Layout.module.css'

interface Props {
  conversations?: Conversation[]
  selectedId?: number
  children: ReactNode
}

export default function Layout({ conversations = [], selectedId, children }: Props) {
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
          <ConversationList conversations={conversations} selectedId={selectedId} />
        </section>

        <section className={styles.content}>{children}</section>
      </main>
    </div>
  )
}