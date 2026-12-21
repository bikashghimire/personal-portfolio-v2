import { describe, expect, it } from 'vitest';
import { processMessage } from '../chatbot-engine';

describe('chatbot engine', () => {
  it('does not treat ordinary possessive words as greetings', () => {
    const response = processMessage('Tell me about his experience');

    expect(response.text).toContain('professional roles');
    expect(response.text).not.toContain("portfolio assistant");
  });

  it('answers every suggested portfolio topic', () => {
    expect(processMessage("What are Bikash's skills?").text).toContain("Bikash's skills");
    expect(processMessage('Tell me about his experience').text).toContain('professional roles');
    expect(processMessage('What projects has he built?').text).toContain('projects');
    expect(processMessage("What's his education?").text).toContain("education");
    expect(processMessage('How can I contact him?').text).toContain('reach Bikash');
  });

  it('uses documented achievements without asserting an unsupported award', () => {
    const achievements = processMessage('What are his achievements?').text;
    expect(achievements).toContain('five tools end to end');
    expect(achievements).toContain('100,000+ npm downloads');
    expect(achievements).not.toContain('Innovation Award');
    expect(processMessage('Tell me about his achievements').text).toContain('five tools end to end');
    const designSystems = processMessage('Tell me about design systems').text;
    expect(designSystems).toContain('100,000+ npm downloads');
    expect(designSystems).not.toContain('Innovation Award');
  });
});
