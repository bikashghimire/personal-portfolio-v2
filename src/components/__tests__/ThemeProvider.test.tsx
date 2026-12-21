import { describe, it, expect, beforeEach, vi } from 'vitest';
import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeProvider, useTheme } from '../ThemeProvider';

// Test component that uses the theme
const TestComponent = () => {
  const { theme, setTheme } = useTheme();

  return (
    <div>
      <div data-testid="theme">{theme}</div>
      <button onClick={() => setTheme('light')}>Set Light</button>
      <button onClick={() => setTheme('dark')}>Set Dark</button>
      <button onClick={() => setTheme('system')}>Set System</button>
    </div>
  );
};

describe('ThemeProvider', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove('light', 'dark');
  });

  it('provides default theme', () => {
    render(
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>
    );

    expect(screen.getByTestId('theme')).toHaveTextContent('system');
  });

  it('uses defaultTheme prop when provided', () => {
    render(
      <ThemeProvider defaultTheme="dark">
        <TestComponent />
      </ThemeProvider>
    );

    expect(screen.getByTestId('theme')).toHaveTextContent('dark');
  });

  it('loads theme from localStorage', () => {
    localStorage.setItem('portfolio-theme', 'light');

    render(
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>
    );

    expect(screen.getByTestId('theme')).toHaveTextContent('light');
  });

  it('applies theme class to document element', () => {
    render(
      <ThemeProvider defaultTheme="dark">
        <TestComponent />
      </ThemeProvider>
    );

    expect(document.documentElement.classList.contains('dark')).toBe(true);
  });

  it('updates and persists the selected theme', async () => {
    const user = userEvent.setup();
    render(<ThemeProvider defaultTheme="dark"><TestComponent /></ThemeProvider>);

    await user.click(screen.getByRole('button', { name: 'Set Light' }));
    expect(document.documentElement).toHaveClass('light');
    expect(document.documentElement).not.toHaveClass('dark');
    expect(localStorage.getItem('portfolio-theme')).toBe('light');
  });

  it('follows changes to the system preference when system mode is selected', () => {
    let matches = false;
    let onChange: (() => void) | undefined;
    const media = vi.spyOn(window, 'matchMedia').mockReturnValue({
      get matches() { return matches; },
      addEventListener: (_event: string, listener: () => void) => { onChange = listener; },
      removeEventListener: vi.fn(),
    } as unknown as MediaQueryList);

    render(<ThemeProvider defaultTheme="system"><TestComponent /></ThemeProvider>);
    expect(document.documentElement).toHaveClass('light');

    act(() => { matches = true; onChange?.(); });
    expect(document.documentElement).toHaveClass('dark');
    expect(document.documentElement).not.toHaveClass('light');
    media.mockRestore();
  });

  it('uses default state when useTheme is used outside provider', () => {
    // Note: Due to how createContext works with initialState,
    // useContext outside a provider returns initialState, not undefined.
    // So the hook doesn't throw an error, but uses the default state.
    const ComponentWithoutProvider = () => {
      const { theme } = useTheme();
      return <div data-testid="theme">{theme}</div>;
    };

    // Component should render successfully with default state
    render(<ComponentWithoutProvider />);
    
    // Should use the default 'system' theme from initialState
    expect(screen.getByTestId('theme')).toHaveTextContent('system');
  });
});

