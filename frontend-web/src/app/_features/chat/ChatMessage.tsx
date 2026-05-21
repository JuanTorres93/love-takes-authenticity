import { MessageDTO } from 'shared';
import { twMerge } from 'tailwind-merge';

import { extractHoursAndMinutesFromDateISOString } from '../../_utils/extractInfoFromDateISOString';

function ChatMessage({
  message,
  ...props
}: { message: MessageDTO } & React.HTMLAttributes<HTMLDivElement>) {
  const { className, ...rest } = props;

  const { hours, minutes } = extractHoursAndMinutesFromDateISOString(message.sentAt);

  return (
    <div className={twMerge('', className)} {...rest}>
      {message.content}

      <span>{hours}</span>

      <span>{minutes}</span>
    </div>
  );
}

export default ChatMessage;
