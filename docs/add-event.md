# Add an event

Each event is a folder in `src/content/events`. The name of the folder becomes the address: `game-day-2026` opens at `/eventos/game-day-2026` and `/en/events/game-day-2026`.

## Before the event

Publish it on Meetup first. It appears in the agenda of the site within a day, with a link to Meetup. Then create its page:

```sh
npm run events:sync
```

The command creates a folder for each Meetup event that has no page yet, with the date and the number of the event. Open the folder and complete it. The draft says the event is online, so change `online` and `venue` when it is in person.

**`event.yaml`**

```yaml
type: meetup            # meetup, ctf, game-day, certification or community-day
role: organizer         # organizer, co-organizer or supporter
start: 2026-11-11T08:00:00-03:00
end: 2026-11-11T12:00:00-03:00
online: false
venue:                  # remove when online
  name: UEPA, Campus XXII
  address: Avenida Independência, S/N
  city: Ananindeua
meetupId: "317168552"
```

**`pt.md`** and **`en.md`**

```markdown
---
title: AWS Game Day UEPA
summary: One sentence of 50 to 200 characters that explains the event to someone who never heard of it.
---

The text of the page goes here.
```

While `event.yaml` has `draft: true`, only `npm run dev` shows the page. Remove that line to publish it.

Until the event happens, the date and time on Meetup replace the ones in the file. When you reschedule, change both.

## After the event

1. Tell what happened in `pt.md` and `en.md`: topics, speakers and materials.
2. Write the number of Meetup sign-ups in `registrations`.
3. Choose one to four photos. This command shrinks a photo and removes the location saved by the phone:

   ```sh
   npm run photo -- ~/Downloads/photo.jpg src/content/events/game-day-2026/cover.jpg
   ```

4. Add the photos to `event.yaml`, with a description for people who use a screen reader:

   ```yaml
   cover:
     src: ./cover.jpg
     alt:
       pt: Participantes do Game Day segurando a bandeira do grupo
       en: Game Day participants holding the group's flag
   gallery:
     - src: ./match.jpg
       alt:
         pt: Equipe jogando AWS Builder Cards
         en: A team playing AWS Builder Cards
   ```

Without a cover, the site draws a mosaic with the color and the icon of the event type. The home page shows the latest events that have a cover. Only publish photos of people who agreed.

## Check

```sh
npm run dev
npm run check
npm test
```
