import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MessageDTO } from 'shared';

import { extractHoursAndMinutesFromDateISOString } from '@/app/_utils/extractInfoFromDateISOString';

import ChatMessage from '../ChatMessage';

async function setup() {
  const message: MessageDTO = {
    id: 'message-id',
    conversationId: 'conversation-id',
    content: 'Hello, this is a message.',
    senderId: 'user-id',
    sentAt: new Date('2024-01-02T03:04:05Z').toISOString(),
  };

  render(<ChatMessage message={message} />);

  return {
    message,
  };
}

describe('ChatMessage', () => {
  it('should render the message content', async () => {
    const { message } = await setup();

    const messageElement = screen.getByText(message.content);

    expect(messageElement).toBeInTheDocument();
  });

  it('should show hour and minutes', async () => {
    const { message } = await setup();

    const { hours, minutes } = extractHoursAndMinutesFromDateISOString(message.sentAt);

    const hoursElement = screen.getByText(hours);
    const minutesElement = screen.getByText(minutes);

    expect(hoursElement).toBeInTheDocument();
    expect(minutesElement).toBeInTheDocument();
  });
});
