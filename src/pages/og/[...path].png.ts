import { getCollection } from 'astro:content';
import type { APIRoute, GetStaticPaths } from 'astro';
import { useTexts } from '../../i18n/index.ts';
import { LOCALES } from '../../i18n/locales.ts';
import { eventPath, ROUTES } from '../../i18n/routes.ts';
import { type BrandColor, EVENT_COLORS } from '../../lib/catalog.ts';
import { getSiteEvents } from '../../lib/events.ts';
import { formatDate } from '../../lib/format.ts';
import { ogImagePath } from '../../lib/og.ts';
import { renderOgImage } from '../../lib/og-image.ts';

type Card = {
  path: string;
  title: string;
  detail?: string;
  color?: BrandColor;
};

const toParam = (path: string) => ogImagePath(path).replace(/^\/og\/|\.png$/g, '');

async function listCards(): Promise<Card[]> {
  const events = await getSiteEvents();
  const prose = await getCollection('pages');
  return LOCALES.flatMap((locale) => {
    const t = useTexts(locale);
    const proseTitle = (page: string) =>
      prose.find(({ id }) => id === `${page}/${locale}`)?.data.title ?? page;
    return [
      { path: ROUTES.home[locale], title: t.home.title },
      { path: ROUTES.events[locale], title: t.events.metaTitle },
      { path: ROUTES.team[locale], title: t.team.title },
      { path: ROUTES.faq[locale], title: t.faq.title },
      { path: ROUTES.links[locale], title: t.links.title },
      { path: ROUTES.startGroup[locale], title: t.startGroup.title, color: 'green' },
      { path: ROUTES.builderCenter[locale], title: t.builderCenter.title, color: 'blue' },
      ...(['about', 'conduct', 'privacy', 'terms'] as const).map((page) => ({
        path: ROUTES[page][locale],
        title: proseTitle(page),
      })),
      ...events.map((event) => ({
        path: eventPath(event.slug)[locale],
        title: event.texts[locale].data.title,
        detail: `${formatDate(event.start, locale)}, ${event.data.venue?.city ?? t.events.online}`,
        color: EVENT_COLORS[event.data.type],
      })),
    ] satisfies Card[];
  });
}

export const getStaticPaths = (async () => [
  { params: { path: '404' }, props: { path: '/404', title: useTexts('pt').notFound.title } },
  ...(await listCards()).map((card) => ({ params: { path: toParam(card.path) }, props: card })),
]) satisfies GetStaticPaths;

export const GET: APIRoute<Card> = async ({ props }) =>
  new Response(await renderOgImage({ ...props, seed: props.path }), {
    headers: { 'Content-Type': 'image/png' },
  });
