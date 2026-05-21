import { render, screen } from '@testing-library/react';

import ConversationPage from '../page';

async function setup() {
  const pageComponent = await ConversationPage({
    params: Promise.resolve({ conversationId: 'conversation-id' }),
  });

  render(pageComponent);
}

describe('ConversationPage', () => {
  it('should render the MessageSender component', async () => {
    await setup();

    const messageSenderElement = screen.getByTestId('message-sender');

    expect(messageSenderElement).toBeInTheDocument();
  });
});
