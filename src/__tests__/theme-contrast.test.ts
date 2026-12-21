import { describe, expect, it } from 'vitest';
import css from '@/index.css?raw';

type RGB = [number, number, number];

function color(value: string): RGB {
  if (value.startsWith('#')) {
    return [1, 3, 5].map((index) => parseInt(value.slice(index, index + 2), 16) / 255) as RGB;
  }
  const [hue, saturation, lightness] = value.match(/[\d.]+/g)!.map(Number);
  const h = hue / 360;
  const s = saturation / 100;
  const l = lightness / 100;
  const channel = (offset: number) => {
    const k = (offset + h * 12) % 12;
    return l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1));
  };
  return [channel(0), channel(8), channel(4)];
}

function contrast(first: string, second: string): number {
  const luminance = (value: string) => color(value).reduce((sum, channel, index) => {
    const linear = channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
    return sum + linear * [0.2126, 0.7152, 0.0722][index];
  }, 0);
  const values = [luminance(first), luminance(second)].sort((a, b) => b - a);
  return (values[0] + 0.05) / (values[1] + 0.05);
}

const root = css.match(/@layer base\s*\{\s*:root\s*\{([^}]+)\}/)?.[1] ?? '';
const dark = css.match(/\.dark\s*\{([^}]*--background[^}]+)\}/)?.[1] ?? '';
const token = (block: string, name: string) => {
  const value = block.match(new RegExp(`--${name}:\\s*([^;]+);`))?.[1];
  if (!value) throw new Error(`Missing ${name} color token`);
  return value.trim();
};

describe('theme color contrast', () => {
  it.each([['light', root], ['dark', dark]])('%s theme text meets WCAG AA on shared surfaces', (_theme, block) => {
    for (const [foreground, background] of [
      ['foreground', 'background'],
      ['card-foreground', 'card'],
      ['popover-foreground', 'popover'],
      ['primary-foreground', 'primary'],
      ['secondary-foreground', 'secondary'],
      ['accent-foreground', 'accent'],
      ['muted-foreground', 'background'],
      ['muted-foreground', 'card'],
      ['muted-foreground', 'secondary'],
    ]) {
      expect(contrast(token(block, foreground), token(block, background)), `${foreground} on ${background}`).toBeGreaterThanOrEqual(4.5);
    }
  });

  it('keeps the fixed ink section readable independently of the selected theme', () => {
    const ink = token(root, 'ink-surface');
    expect(contrast(token(root, 'ink-foreground'), ink)).toBeGreaterThanOrEqual(4.5);
    expect(contrast('#d8f52b', ink)).toBeGreaterThanOrEqual(4.5);
    expect(contrast('#a9b2bd', ink)).toBeGreaterThanOrEqual(4.5);
    expect(css).toMatch(/\.ink-section\s*\{\s*background:\s*var\(--ink-surface\);\s*color:\s*var\(--ink-foreground\);/);
  });
});
