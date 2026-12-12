import { type CollectionEntry, getCollection } from 'astro:content';
import snapshot from '../data/meetup-snapshot.json';
import { LOCALES, type Locale } from '../i18n/locales.ts';
import { fetchCalendar, loadMeetupEvents, type MeetupEvent } from './meetup.ts';
import { splitByDate } from './schedule.ts';
import { site } from './site.ts';

export interface SiteEvent {
  slug: string;
  data: CollectionEntry<'events'>['data'];
  start: Date;
  end: Date;
  texts: Record<Locale, CollectionEntry<'eventTexts'>>;
}

let calendar: Promise<MeetupEvent[]> | undefined;

const meetupEvents = () => {
  calendar ??= loadMeetupEvents({
    fetchCalendar: () => fetchCalendar(site.links.meetup),
    snapshot,
    warn: console.warn,
  });
  return calendar;
};

export async function getSiteEvents(): Promise<SiteEvent[]> {
  const [entries, texts, scheduled] = await Promise.all([
    getCollection('events', ({ data }) => import.meta.env.DEV || !data.draft),
    getCollection('eventTexts'),
    meetupEvents(),
  ]);

  const findText = (slug: string, locale: Locale) => {
    const text = texts.find(({ id }) => id === `${slug}/${locale}`);
    if (!text) throw new Error(`Missing src/content/events/${slug}/${locale}.md`);
    return text;
  };

  return entries.map(({ id, data }) => {
    const live = scheduled.find((event) => event.id === data.meetupId);
    return {
      slug: id,
      data,
      // Meetup wins because a date changed there reaches attendees first.
      start: live ? new Date(live.start) : data.start,
      end: live ? new Date(live.end) : (data.end ?? data.start),
      texts: Object.fromEntries(
        LOCALES.map((locale) => [locale, findText(id, locale)]),
      ) as SiteEvent['texts'],
    };
  });
}

export async function getAgenda(now = new Date()) {
  const events = await getSiteEvents();
  const known = new Set(events.map(({ data }) => data.meetupId));
  return {
    ...splitByDate(events, now),
    /** Published on Meetup but without a page on this site yet. */
    onlyOnMeetup: (await meetupEvents()).filter((event) => !known.has(event.id)),
  };
}

export const meetupUrl = (event: SiteEvent) =>
  event.data.meetupId && `${site.links.meetup}events/${event.data.meetupId}/`;
