import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import MessageSender from '../MessageSender';

async function setup() {
  render(<MessageSender />);

  const messageEditor = screen.getByTestId('message-editor');
  const sendButton = screen.getByTestId('send-button');

  return { messageEditor, sendButton };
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
});
