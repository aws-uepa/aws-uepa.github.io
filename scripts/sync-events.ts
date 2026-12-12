/**
 * Saves a copy of the Meetup calendar, used when Meetup is offline during a build,
 * and creates a draft for every event that does not have a page yet.
 */
import { access, mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { parse, stringify } from 'yaml';
import { fetchCalendar, type MeetupEvent, parseCalendar } from '../src/lib/meetup.ts';

const EVENTS_DIR = 'src/content/events';
const SNAPSHOT = 'src/data/meetup-snapshot.json';

const readYaml = async (path: string) => parse(await readFile(path, 'utf8'));

const toSlug = ({ title, start }: MeetupEvent) =>
  `${title}-${start.slice(0, 4)}`
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

async function knownMeetupIds(): Promise<Set<string>> {
  const folders = await readdir(EVENTS_DIR);
  const events = await Promise.all(
    folders.map((folder) => readYaml(join(EVENTS_DIR, folder, 'event.yaml'))),
  );
  return new Set(events.map(({ meetupId }) => meetupId));
}

async function createDraft(event: MeetupEvent): Promise<string> {
  const folder = join(EVENTS_DIR, toSlug(event));
  const exists = await access(folder).then(
    () => true,
    () => false,
  );
  if (exists) throw new Error(`${folder} already exists. Add meetupId: "${event.id}" to it.`);

  await mkdir(folder);
  const data = {
    draft: true,
    type: 'meetup',
    role: 'organizer',
    start: event.start,
    end: event.end,
    online: true,
    meetupId: event.id,
  };
  const text = (summary: string) => `---\n${stringify({ title: event.title, summary })}---\n`;
  await writeFile(join(folder, 'event.yaml'), stringify(data));
  await writeFile(
    join(folder, 'pt.md'),
    text('Escreva um resumo do evento em uma frase, com 50 a 200 caracteres.'),
  );
  await writeFile(
    join(folder, 'en.md'),
    text('Write a one-sentence summary of the event, from 50 to 200 characters.'),
  );
  return folder;
}

const { links } = await readYaml('src/data/site.yaml');
const events = parseCalendar(await fetchCalendar(links.meetup));
await writeFile(SNAPSHOT, `${JSON.stringify(events, null, 2)}\n`);

const known = await knownMeetupIds();
const created = await Promise.all(events.filter(({ id }) => !known.has(id)).map(createDraft));
console.log(`${events.length} upcoming event(s) saved to ${SNAPSHOT}.`);
for (const folder of created) console.log(`Draft created: ${folder}`);
