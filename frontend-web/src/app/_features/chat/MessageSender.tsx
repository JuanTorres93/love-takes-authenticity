import { twMerge } from 'tailwind-merge';

function MessageSender({ ...props }: React.HTMLAttributes<HTMLDivElement>) {
  const { className, ...rest } = props;

  return (
    <div className={twMerge('', className)} {...rest} data-testid="message-sender">
      <input type="text" data-testid="message-editor" placeholder="Type a message..." />

      <button data-testid="send-button">Send</button>
    </div>
  );
}

export default MessageSender;
