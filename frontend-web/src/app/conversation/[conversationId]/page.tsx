import { ConversationDTO, MessageDTO } from 'shared';

import DisplayConversation from './DisplayConversation';

const mockMessages: MessageDTO[] = [
  {
    id: 'message-id-1',
    conversationId: 'conversation-id',
    content: 'Hello, this is the first message.',
    senderId: 'user-id-1',
    sentAt: new Date('2024-01-02T03:04:05Z').toISOString(),
  },
  {
    id: 'message-id-2',
    conversationId: 'conversation-id',
    content: 'Hi! This is the second message.',
    senderId: 'user-id-2',
    sentAt: new Date('2024-01-02T03:05:00Z').toISOString(),
  },
];

const mockConversation: ConversationDTO = {
  id: 'conversation-id',
  participantIds: ['user-id-1', 'user-id-2'],
  messages: mockMessages,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

export default async function ConversationPage({
  params,
}: {
  params: Promise<{ conversationId: string }>;
}) {
  const { conversationId } = await params;

  // TODO IMPORTANT: Wire get conversation use case
  // TODO IMPORTANT: Wire send message use case

  return <DisplayConversation conversation={mockConversation} />;
}
