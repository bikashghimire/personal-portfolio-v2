import { describe, it, expect, vi, beforeEach } from 'vitest';
import {  screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Hero from '../Hero';
import { render as customRender } from '@/test/utils/test-utils';

// Mock the PDF import
vi.mock('@/assets/images/ghimire_bikash_cv.pdf', () => ({
  default: '/mock-resume.pdf',
}));

// Mock fetch
global.fetch = vi.fn();

describe('Hero', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders hero section with name and title', () => {
    customRender(<Hero />);

    expect(screen.getByText('Bikash Ghimire')).toBeInTheDocument();
    expect(screen.getByText('Full Stack Developer')).toBeInTheDocument();
  });

  it('renders location badge', () => {
    customRender(<Hero />);

    // Location badge should be present (could be Helsinki or Oulu based on screen size)
    const locationBadges = screen.getAllByText(/Finland/);
    expect(locationBadges.length).toBeGreaterThan(0);
  });

  it('renders a specific introduction', () => {
    customRender(<Hero />);

    expect(
      screen.getByText('I build design systems and full-stack applications, from reusable interfaces to APIs and deployment.'),
    ).toBeInTheDocument();
    expect(screen.getByText(/Design Systems & Frontend Platforms/)).toHaveTextContent('React, TypeScript, Node.js, NestJS, PostgreSQL');
    expect(screen.getByText(/Design Systems & Frontend Platforms/)).toHaveTextContent('AI-Augmented Engineering');
    expect(screen.queryByText('TOKENS')).not.toBeInTheDocument();
  });

  it('renders CTA buttons', () => {
    customRender(<Hero />);

    // Check for button text content (buttons might be rendered as different elements)
    // Use getAllByText since responsive design shows different text on different screen sizes
    const discoverButtons = screen.getAllByText('View selected work');
    const downloadButtons = screen.getAllByText(/Download Resume|Resume/);
    expect(discoverButtons.length).toBeGreaterThan(0);
    expect(downloadButtons.length).toBeGreaterThan(0);
  });

  it('scrolls to projects when the selected work button is clicked', async () => {
    const user = userEvent.setup();
    const scrollIntoViewSpy = vi.fn();
    Element.prototype.scrollIntoView = scrollIntoViewSpy;

    const projectsSection = document.createElement('div');
    projectsSection.id = 'projects';
    document.body.appendChild(projectsSection);

    customRender(<Hero />);

    await user.click(screen.getByRole('button', { name: 'View selected work' }));

    await waitFor(() => {
      expect(scrollIntoViewSpy).toHaveBeenCalledWith({ behavior: 'smooth' });
    });

    expect(scrollIntoViewSpy.mock.instances[0]).toBe(projectsSection);
    document.body.removeChild(projectsSection);
  });

  it('avoids smooth scrolling when reduced motion is requested', async () => {
    const user = userEvent.setup();
    const scrollIntoViewSpy = vi.fn();
    Element.prototype.scrollIntoView = scrollIntoViewSpy;
    const media = vi.spyOn(window, 'matchMedia').mockReturnValue({ matches: true } as MediaQueryList);
    const projectsSection = document.createElement('div');
    projectsSection.id = 'projects';
    document.body.appendChild(projectsSection);

    customRender(<Hero />);
    await user.click(screen.getByRole('button', { name: 'View selected work' }));

    expect(scrollIntoViewSpy).toHaveBeenCalledWith({ behavior: 'auto' });
    projectsSection.remove();
    media.mockRestore();
  });

  it('renders a downloadable resume link', () => {
    customRender(<Hero />);
    expect(screen.getByText('Download Resume').closest('a')).toHaveAttribute('download', 'ghimire_bikash_cv.pdf');
  });

  it('renders scroll indicator', () => {
    customRender(<Hero />);

    expect(screen.getByRole('button', { name: 'Scroll to selected work' })).toBeInTheDocument();
  });

  it('keeps the decorative system illustration out of the accessibility tree', () => {
    const { container } = customRender(<Hero />);

    expect(container.querySelector('.system-graphic')).toHaveAttribute('aria-hidden', 'true');
  });
});
