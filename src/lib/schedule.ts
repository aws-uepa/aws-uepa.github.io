interface Scheduled {
  start: Date;
  end: Date;
}

const byStart = (a: Scheduled, b: Scheduled) => a.start.getTime() - b.start.getTime();

/** An event stays in the upcoming list until it ends. */
export function splitByDate<T extends Scheduled>(events: T[], now: Date) {
  return {
    upcoming: events.filter((event) => event.end > now).sort(byStart),
    past: events.filter((event) => event.end <= now).sort((a, b) => byStart(b, a)),
  };
}
