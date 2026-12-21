import { describe, expect, it } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Chatbot from '../Chatbot';
import { render } from '@/test/utils/test-utils';

describe('Chatbot accessibility', () => {
  it('names its controls and returns focus to the toggle on close', async () => {
    const user = userEvent.setup();
    render(<Chatbot />);

    const toggle = screen.getByRole('button', { name: 'Open chat' });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await user.click(toggle);

    expect(screen.getByRole('button', { name: 'Close chat' })).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('textbox', { name: 'Ask about Bikash' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Send message' })).toBeDisabled();
    await user.click(screen.getByRole('button', { name: 'Close chat window' }));
    expect(screen.getByRole('button', { name: 'Open chat' })).toHaveFocus();
  });
});
