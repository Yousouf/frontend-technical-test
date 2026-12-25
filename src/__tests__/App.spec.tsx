import '@testing-library/jest-dom'
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { axe } from 'jest-axe'
import * as api from '../api/messaging'
import ConversationsProvider from '../components/ConversationsProvider'
import HomePage from '../pages'
import ConversationPage from '../pages/conversations/[id]'
import NewConversationPage from '../pages/conversations/new'
import db from '../server/db.json'

jest.mock('../api/messaging')
const mockedApi = jest.mocked(api)

const push = jest.fn()
let query = {}
jest.mock('next/router', () => ({
  useRouter: () => ({ push, query }),
}))

const renderPage = (page: React.ReactElement) =>
  render(page, { wrapper: ConversationsProvider })

const writeMessage = async (text: string) => {
  const input = await screen.findByLabelText('Votre message')
  fireEvent.change(input, { target: { value: text } })
  // act waits for the updates after the click
  await act(async () => {
    fireEvent.click(screen.getByRole('button', { name: 'Envoyer' }))
  })
  return input
}

beforeEach(() => {
  jest.resetAllMocks()
  query = { id: '1' }
  mockedApi.getConversations.mockResolvedValue(db.conversations)
  mockedApi.getMessages.mockResolvedValue(db.messages.filter((m) => m.conversationId === 1))
  mockedApi.getUsers.mockResolvedValue(db.users)
})

describe('HomePage', () => {
  it('should display the conversations', async () => {
    renderPage(<HomePage />)

    expect(await screen.findByText('Jeremie')).toBeInTheDocument()
    expect(screen.getByText('Patrick')).toBeInTheDocument()
    expect(screen.getByText('Elodie')).toBeInTheDocument()
  })

  it('should display an error, then the conversations after a retry', async () => {
    mockedApi.getConversations.mockRejectedValueOnce(new Error('Error 503'))
    renderPage(<HomePage />)

    fireEvent.click(await screen.findByRole('button', { name: 'Réessayer maintenant' }))

    expect(await screen.findByText('Jeremie')).toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })
})

describe('ConversationPage', () => {
  it('should display the messages', async () => {
    renderPage(<ConversationPage />)

    expect(await screen.findByText(/premier message/)).toBeInTheDocument()
    expect(screen.getByText(/troisième message/)).toBeInTheDocument()
  })

  it('should send a message and empty the field', async () => {
    mockedApi.sendMessage.mockResolvedValue({ id: 10 })
    renderPage(<ConversationPage />)

    const input = await writeMessage('  Bonjour  ')

    expect(input).toHaveValue('')
    expect(mockedApi.sendMessage).toHaveBeenCalledWith(
      expect.objectContaining({ conversationId: 1, authorId: 1, body: 'Bonjour' })
    )
  })

  it('should keep the text when the message is not sent', async () => {
    mockedApi.sendMessage.mockRejectedValue(new Error('Error 503'))
    renderPage(<ConversationPage />)

    const input = await writeMessage('Bonjour')

    expect(screen.getByText(/n’a pas été envoyé/)).toBeInTheDocument()
    expect(input).toHaveValue('Bonjour')
  })

  it('should not open a conversation between other users', async () => {
    query = { id: '5' }
    mockedApi.getConversations.mockResolvedValue([
      ...db.conversations,
      {
        id: 5,
        senderId: 2,
        senderNickname: 'Jeremie',
        recipientId: 3,
        recipientNickname: 'Patrick',
        lastMessageTimestamp: 1625648667,
      },
    ])
    renderPage(<ConversationPage />)

    expect(await screen.findByText('Cette conversation n’existe pas')).toBeInTheDocument()
    expect(mockedApi.getMessages).not.toHaveBeenCalled()
  })
})

describe('NewConversationPage', () => {
  // the names are also in the list on the left, but only the users are buttons
  const clickOnUser = async (name: string) => {
    const button = await screen.findByRole('button', { name })
    await waitFor(() => expect(button).toBeEnabled())
    await act(async () => {
      fireEvent.click(button)
    })
  }

  it('should create a conversation and open it', async () => {
    mockedApi.createConversation.mockResolvedValue({ id: 5 })
    renderPage(<NewConversationPage />)

    await clickOnUser('Nathalie')

    expect(push).toHaveBeenCalledWith('/conversations/5')
  })

  it('should open the existing conversation', async () => {
    renderPage(<NewConversationPage />)

    await clickOnUser('Elodie')

    expect(push).toHaveBeenCalledWith('/conversations/3')
    expect(mockedApi.createConversation).not.toHaveBeenCalled()
  })
})