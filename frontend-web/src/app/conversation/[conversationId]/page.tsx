import MessageSender from '@/app/_features/chat/MessageSender';

export default async function ConversationPage({
  params,
}: {
  params: Promise<{ conversationId: string }>;
}) {
  const { conversationId } = await params;

  // TODO IMPORTANT: Wire get conversation use case

  return (
    <div>
      Conversation {conversationId}
      <MessageSender />
    </div>
  );
}
