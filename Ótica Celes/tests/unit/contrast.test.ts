import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

/** Lê as cores reais de tokens.css e confere o contraste WCAG das combinações usadas em texto. */
const css = readFileSync(new URL('../../src/styles/tokens.css', import.meta.url), 'utf8');
const token = (name: string): string => {
  const match = css.match(new RegExp(`--${name}:\\s*(#[0-9a-fA-F]{6})`));
  if (!match?.[1]) throw new Error(`token --${name} não encontrado`);
  return match[1];
};

const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
};
const ratio = (a: string, b: string) => {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (l1! + 0.05) / (l2! + 0.05);
};

const pairs: [fg: string, bg: string, min: number][] = [
  ['ink', 'paper', 4.5],
  ['ink', 'sand', 4.5],
  ['ink-muted', 'paper', 4.5],
  ['ink-muted', 'sand', 4.5],
  ['gold-ink', 'paper', 4.5],
  ['gold-ink', 'sand', 4.5],
  // Botão principal no escuro: texto grafite sobre dourado.
  ['black', 'gold', 4.5],
  ['gold', 'black', 4.5],
  ['gold', 'black-2', 4.5],
  // Hover do botão principal no claro: texto claro sobre dourado escuro.
  ['paper', 'gold-ink', 4.5],
  ['black', 'gold-soft', 4.5],
  ['on-dark', 'black', 4.5],
  ['on-dark', 'black-2', 4.5],
  ['on-dark-muted', 'black', 4.5],
  ['on-dark-muted', 'black-2', 4.5],
  ['success', 'paper', 4.5],
  ['success', 'sand', 4.5],
  ['success-on-dark', 'black', 4.5],
];

describe('contraste (WCAG 2.2 AA)', () => {
  for (const [fg, bg, min] of pairs) {
    it(`--${fg} sobre --${bg} ≥ ${min}:1`, () => {
      expect(ratio(token(fg), token(bg))).toBeGreaterThanOrEqual(min);
    });
  }

  it('o dourado claro não serve como texto em fundo claro (por isso nunca é usado assim)', () => {
    expect(ratio(token('gold'), token('paper'))).toBeLessThan(3);
  });

  it('o amarelo vivo antigo não volta à paleta', () => {
    expect(css).not.toMatch(/--yellow\s*:/);
  });
});
