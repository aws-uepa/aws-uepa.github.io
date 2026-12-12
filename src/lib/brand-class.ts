import type { BrandColor } from './catalog.ts';

// Full class names so that Tailwind finds them.
export const VIVID_CLASS: Record<BrandColor, string> = {
  orange: 'bg-orange text-black',
  green: 'bg-green text-black',
  blue: 'bg-blue text-black',
  purple: 'bg-purple text-black',
  pink: 'bg-pink text-black',
};

export const DARK_CLASS: Record<BrandColor, string> = {
  orange: 'bg-orange-dark text-white',
  green: 'bg-green-dark text-white',
  blue: 'bg-blue-dark text-white',
  purple: 'bg-purple-dark text-white',
  pink: 'bg-pink-dark text-white',
};
