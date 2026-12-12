import { BRAND_PAIRS, type BrandColor } from './catalog.ts';

export interface Tile {
  x: number;
  y: number;
  fill: string;
}

interface MosaicOptions {
  seed: string;
  columns: number;
  rows: number;
  /** Share of cells that receive a block, from 0 to 1. */
  density: number;
  /** One pair for an event of that colour, every pair when omitted. */
  color?: BrandColor | undefined;
}

/** Same seed, same picture: covers and social images must not change between builds. */
export function mosaic({ seed, columns, rows, density, color }: MosaicOptions): Tile[] {
  const random = seededRandom(seed);
  const pairs = color ? [BRAND_PAIRS[color]] : Object.values(BRAND_PAIRS);
  const tiles: Tile[] = [];
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < columns; x++) {
      const isFilled = random() < density;
      const pair = pairs[Math.floor(random() * pairs.length)];
      const isVivid = random() < 0.6;
      if (isFilled && pair) tiles.push({ x, y, fill: isVivid ? pair.vivid : pair.dark });
    }
  }
  return tiles;
}

/** Mulberry32 seeded with an FNV-1a hash. */
function seededRandom(seed: string): () => number {
  let state = 2166136261;
  for (const character of seed) {
    state = Math.imul(state ^ character.charCodeAt(0), 16777619);
  }
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
