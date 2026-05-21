'use client';

import { ConversationDTO } from 'shared';
import { twMerge } from 'tailwind-merge';

import MessageSender from '@/app/_features/chat/MessageSender';

function DisplayConversation({
  conversation,
  ...props
}: { conversation: ConversationDTO } & React.HTMLAttributes<HTMLDivElement>) {
  const { className, ...rest } = props;

  // TODO IMPORTANT: Wire get conversation use case through backend service
  // TODO IMPORTANT: Wire send message use case through backend service

  function handleSend(message: string) {
    console.log('Sending message:', message);
  }

  return (
    <div className={twMerge('', className)} {...rest} data-testid="display-conversation">
      <MessageSender onSend={handleSend} />
    </div>
  );
}

export default DisplayConversation;
