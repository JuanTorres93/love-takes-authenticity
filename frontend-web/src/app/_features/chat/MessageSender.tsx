'use client';

import { useState } from 'react';

import { twMerge } from 'tailwind-merge';

function MessageSender({
  onSend,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { onSend: (message: string) => void }) {
  const { className, ...rest } = props;

  const [message, setMessage] = useState('');

  function handleSend() {
    onSend(message);

    setMessage('');
  }

  return (
    <div className={twMerge('', className)} {...rest} data-testid="message-sender">
      <input
        type="text"
        data-testid="message-editor"
        placeholder="Type a message..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <button data-testid="send-button" onClick={handleSend}>
        Send
      </button>
    </div>
  );
}

export default MessageSender;
