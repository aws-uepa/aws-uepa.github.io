import type { Locale } from './locales.ts';

export const ROUTES = {
  home: { pt: '/', en: '/en' },
  about: { pt: '/sobre', en: '/en/about' },
  events: { pt: '/eventos', en: '/en/events' },
  team: { pt: '/equipe', en: '/en/team' },
  faq: { pt: '/faq', en: '/en/faq' },
  startGroup: { pt: '/criar-um-sbg', en: '/en/start-a-group' },
  builderCenter: { pt: '/builder-center', en: '/en/builder-center' },
  links: { pt: '/links', en: '/en/links' },
  conduct: { pt: '/codigo-de-conduta', en: '/en/code-of-conduct' },
  privacy: { pt: '/privacidade', en: '/en/privacy' },
  terms: { pt: '/termos', en: '/en/terms' },
} as const satisfies Record<string, Record<Locale, string>>;

export type RouteKey = keyof typeof ROUTES;
export type LocalizedPath = Record<Locale, string>;

export const eventPath = (slug: string): LocalizedPath => ({
  pt: `${ROUTES.events.pt}/${slug}`,
  en: `${ROUTES.events.en}/${slug}`,
});
