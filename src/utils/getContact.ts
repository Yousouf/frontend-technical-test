import type { Conversation } from '../types/conversation'

export const getContact = (conversation: Conversation, userId: number) =>
  conversation.senderId === userId
    ? { id: conversation.recipientId, nickname: conversation.recipientNickname }
    : { id: conversation.senderId, nickname: conversation.senderNickname }