import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';

import MessageSender from '../MessageSender';

async function setup() {
  const onSendMock = vi.fn();

  render(<MessageSender onSend={onSendMock} />);

  const messageEditor = screen.getByTestId('message-editor');
  const sendButton = screen.getByTestId('send-button');

  return { messageEditor, sendButton, onSendMock };
}

describe('MessageSender', () => {
  it('should render the message editor', async () => {
    const { messageEditor } = await setup();

    expect(messageEditor).toBeInTheDocument();
  });

  it('should render send button', async () => {
    const { sendButton } = await setup();

    expect(sendButton).toBeInTheDocument();
  });

  it('should call onSend when clicking the send button', async () => {
    const { sendButton, onSendMock } = await setup();

    userEvent.click(sendButton);

    await waitFor(() => {
      expect(onSendMock).toHaveBeenCalled();
    });
  });
});
