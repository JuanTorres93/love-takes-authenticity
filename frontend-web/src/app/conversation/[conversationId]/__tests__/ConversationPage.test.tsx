import { render, screen } from '@testing-library/react';

import ConversationPage from '../page';

async function setup() {
  const pageComponent = await ConversationPage({
    params: Promise.resolve({ conversationId: 'conversation-id' }),
  });

  render(pageComponent);
}

describe('ConversationPage', () => {
  it('should render the DisplayConversation component', async () => {
    await setup();

    const displayConversationElement = screen.getByTestId('display-conversation');

    expect(displayConversationElement).toBeInTheDocument();
  });
});
