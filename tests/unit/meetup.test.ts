import { readFileSync } from 'node:fs';
import { describe, expect, it, vi } from 'vitest';
import { loadMeetupEvents, type MeetupEvent, parseCalendar } from '../../src/lib/meetup.ts';

const ics = readFileSync(new URL('./fixtures/meetup.ics', import.meta.url), 'utf8');

const saved: MeetupEvent = {
  id: '1',
  title: 'Saved event',
  start: '2027-01-01T22:00:00.000Z',
  end: '2027-01-01T23:00:00.000Z',
  url: 'https://www.meetup.com/some-group/events/1/',
};

describe('parseCalendar', () => {
  it('given a feed, when parsed, then lists confirmed events by date', () => {
    expect(parseCalendar(ics).map(({ id }) => id)).toEqual(['100', '200']);
  });

  it('given a time in Pará, when parsed, then stores it in UTC', () => {
    expect(parseCalendar(ics)[0]).toEqual({
      id: '100',
      title: 'Earlier event, with a comma',
      start: '2027-01-10T22:00:00.000Z',
      end: '2027-01-11T00:00:00.000Z',
      url: 'https://www.meetup.com/some-group/events/100/',
    });
  });

  it('given the daylight saving rules Meetup still sends, when parsed, then ignores them', () => {
    const [, february] = parseCalendar(ics);
    expect(february?.start).toBe('2027-02-13T11:00:00.000Z');
  });

  it('given an event without a Meetup address, when parsed, then fails', () => {
    const withoutUrl = ics.replace(/^URL.*\r?\n/gm, '');
    expect(() => parseCalendar(withoutUrl)).toThrow('Unexpected Meetup event');
  });
});

describe('loadMeetupEvents', () => {
  it('given Meetup online, when loaded, then ignores the saved copy', async () => {
    const warn = vi.fn();
    const events = await loadMeetupEvents({
      fetchCalendar: async () => ics,
      snapshot: [saved],
      warn,
    });
    expect(events).toHaveLength(2);
    expect(warn).not.toHaveBeenCalled();
  });

  it.each([
    ['offline', () => Promise.reject(new Error('network down'))],
    ['answering something else', async () => '<html>maintenance</html>'],
  ])('given Meetup %s, when loaded, then warns and uses the saved copy', async (_, feed) => {
    const warn = vi.fn();
    const events = await loadMeetupEvents({ fetchCalendar: feed, snapshot: [saved], warn });
    expect(events).toEqual([saved]);
    expect(warn).toHaveBeenCalledOnce();
  });
});
