import type { AppProps } from 'next/app'
import ConversationsProvider from '../components/ConversationsProvider'
import '../styles/globals.css'

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ConversationsProvider>
      <Component {...pageProps} />
    </ConversationsProvider>
  )
}