import en from './en.json';
import type { Locale } from './locales.ts';
import pt from './pt.json';

export type Dictionary = typeof pt;

// The annotation makes the type check fail when a key exists in only one language.
const dictionaries: Record<Locale, Dictionary> = { pt, en };

export const useTexts = (locale: Locale): Dictionary => dictionaries[locale];

/** Fills `{name}` placeholders in a single pass. */
export const fill = (template: string, values: Record<string, string | number>): string =>
  template.replace(/\{(\w+)\}/g, (placeholder, key: string) => String(values[key] ?? placeholder));
