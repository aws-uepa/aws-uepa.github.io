import { describe, expect, it } from 'vitest';
import { splitByDate } from '../../src/lib/schedule.ts';

const event = (name: string, start: string, end: string) => ({
  name,
  start: new Date(start),
  end: new Date(end),
});
const january = event('january', '2027-01-10T08:00:00-03:00', '2027-01-10T12:00:00-03:00');
const february = event('february', '2027-02-13T08:00:00-03:00', '2027-02-13T18:00:00-03:00');
const march = event('march', '2027-03-06T08:00:00-03:00', '2027-03-06T12:00:00-03:00');
const names = (events: { name: string }[]) => events.map(({ name }) => name);

describe('splitByDate', () => {
  it('given events on both sides of today, when split, then each list starts at the closest one', () => {
    const now = new Date('2027-02-20T12:00:00-03:00');
    const { upcoming, past } = splitByDate([january, march, february], now);
    expect(names(upcoming)).toEqual(['march']);
    expect(names(past)).toEqual(['february', 'january']);
  });

  it('given an event in progress, when split, then it is still upcoming', () => {
    const now = new Date('2027-02-13T17:59:00-03:00');
    expect(names(splitByDate([february], now).upcoming)).toEqual(['february']);
  });

  it('given the exact end time, when split, then the event is past', () => {
    expect(names(splitByDate([february], february.end).past)).toEqual(['february']);
  });
});
