import ICAL from 'ical.js';

export interface MeetupEvent {
  id: string;
  title: string;
  start: string;
  end: string;
  url: string;
}

interface LoadOptions {
  fetchCalendar: () => Promise<string>;
  snapshot: MeetupEvent[];
  warn: (message: string) => void;
}

const FETCH_TIMEOUT_MS = 10_000;

/** Reads the public calendar feed of a Meetup group. It only lists upcoming events. */
export function parseCalendar(ics: string): MeetupEvent[] {
  const calendar = new ICAL.Component(ICAL.parse(ics));
  return calendar
    .getAllSubcomponents('vevent')
    .filter((component) => component.getFirstPropertyValue('status') !== 'CANCELLED')
    .map(toMeetupEvent)
    .sort((a, b) => a.start.localeCompare(b.start));
}

function toMeetupEvent(component: ICAL.Component): MeetupEvent {
  const event = new ICAL.Event(component);
  const url = String(component.getFirstPropertyValue('url') ?? '');
  const id = /\/events\/(\d+)/.exec(url)?.[1];
  if (!id || !event.summary) throw new Error(`Unexpected Meetup event: ${event.uid}`);
  return {
    id,
    title: event.summary,
    start: toUtc(component, 'dtstart'),
    end: toUtc(component, 'dtend'),
    url,
  };
}

/**
 * Meetup's feed still carries the daylight saving rules Brazil abolished in 2019, which would
 * move summer events by one hour. The time zone name is right, so the offset comes from the system.
 */
function toUtc(component: ICAL.Component, field: 'dtstart' | 'dtend'): string {
  const property = component.getFirstProperty(field);
  const time = property?.getFirstValue();
  if (!property || !(time instanceof ICAL.Time)) throw new Error(`Event without ${field}`);

  const wallClock = Date.UTC(
    time.year,
    time.month - 1,
    time.day,
    time.hour,
    time.minute,
    time.second,
  );
  const timeZone = property.getFirstParameter('tzid') || 'UTC';
  return new Date(wallClock - offsetAt(wallClock, timeZone)).toISOString();
}

function offsetAt(timestamp: number, timeZone: string): number {
  const name = new Intl.DateTimeFormat('en-US', { timeZone, timeZoneName: 'longOffset' })
    .formatToParts(timestamp)
    .find(({ type }) => type === 'timeZoneName')?.value;
  const [, sign, hours, minutes] = /GMT([+-])(\d{2}):(\d{2})/.exec(name ?? '') ?? [];
  if (!sign) return 0;
  return (sign === '-' ? -1 : 1) * (Number(hours) * 60 + Number(minutes)) * 60_000;
}

export async function fetchCalendar(groupUrl: string): Promise<string> {
  const response = await fetch(new URL('events/ical/', groupUrl), {
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
  });
  if (!response.ok) throw new Error(`Meetup answered ${response.status}`);
  return response.text();
}

/** A Meetup outage must not stop the site from being published, so it falls back to the snapshot. */
export async function loadMeetupEvents(options: LoadOptions): Promise<MeetupEvent[]> {
  try {
    return parseCalendar(await options.fetchCalendar());
  } catch (error) {
    options.warn(`Meetup calendar unavailable, using the saved copy. ${error}`);
    return options.snapshot;
  }
}
