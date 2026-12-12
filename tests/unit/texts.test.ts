import { describe, expect, it } from 'vitest';
import en from '../../src/i18n/en.json';
import { fill } from '../../src/i18n/index.ts';
import pt from '../../src/i18n/pt.json';
import { ROUTES } from '../../src/i18n/routes.ts';
import { formatDate, formatDeadline } from '../../src/lib/format.ts';
import { mosaic } from '../../src/lib/mosaic.ts';

/** Lists every text as "path: placeholders", so lists of different sizes also differ. */
const shape = (value: unknown, path = ''): string[] =>
  typeof value === 'string'
    ? [`${path}: ${[...value.matchAll(/\{\w+\}/g)].map(String).sort().join()}`]
    : Object.entries(value as object).flatMap(([key, child]) => shape(child, `${path}.${key}`));

describe('translations', () => {
  it('given both languages, when compared, then keys, list sizes and placeholders match', () => {
    expect(shape(en)).toEqual(shape(pt));
  });

  it('given the route table, when read, then no address repeats', () => {
    const paths = Object.values(ROUTES).flatMap(({ pt, en }) => [pt, en]);
    expect(new Set(paths).size).toBe(paths.length);
  });
});

describe('fill', () => {
  it('given a value that looks like a placeholder, when filled, then it is not filled again', () => {
    expect(fill('{a} {b}', { a: '{b}', b: 'x' })).toBe('{b} x');
  });

  it('given a missing value, when filled, then keeps the placeholder visible', () => {
    expect(fill('Hi {name}', {})).toBe('Hi {name}');
  });
});

describe('dates', () => {
  it('given a late night in Belém, when formatted, then keeps the local day', () => {
    expect(formatDate(new Date('2027-02-14T02:30:00Z'), 'pt')).toBe('13 de fevereiro de 2027');
  });

  it('given an AWS deadline, when formatted, then shows the Pacific day', () => {
    const deadline = new Date('2027-01-24T23:59:00-08:00');
    expect(formatDeadline(deadline, 'pt')).toBe('24 de janeiro de 2027');
  });
});

describe('mosaic', () => {
  const options = { seed: 'game-day', columns: 8, rows: 6, density: 0.5 };

  it('given the same seed, when drawn twice, then the picture is the same', () => {
    expect(mosaic(options)).toEqual(mosaic(options));
  });

  it('given another seed, when drawn, then the picture changes', () => {
    expect(mosaic(options)).not.toEqual(mosaic({ ...options, seed: 'ctf' }));
  });
});
