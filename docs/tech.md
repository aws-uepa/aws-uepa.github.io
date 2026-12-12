# Tech

| For | Tool |
|---|---|
| Static pages | [Astro](https://docs.astro.build) |
| Styles | [Tailwind CSS](https://tailwindcss.com/docs) 4, with colors in `src/styles/global.css` |
| Formatting and lint | [Biome](https://biomejs.dev) |
| Unit tests and checks on the built site | [Vitest](https://vitest.dev) |
| Browser and accessibility tests | [Playwright](https://playwright.dev) with axe |
| Performance | [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci) |

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Opens the site in development mode, drafts included |
| `npm run build` | Builds the site into `dist/` |
| `npm run preview` | Serves `dist/` |
| `npm run lint` | Checks formatting and common mistakes |
| `npm run format` | Fixes the formatting |
| `npm run check` | Checks types and content |
| `npm test` | Checks dates, agenda, translations and photos |
| `npm run test:site` | Checks links, titles, addresses and structured data in `dist/` |
| `npm run test:e2e` | Opens every page on a computer and a phone and looks for accessibility problems |
| `npm run lighthouse` | Measures five pages, three times each |
| `npm run events:sync` | Creates drafts for new Meetup events |
| `npm run photo` | Prepares a photo for the site |
| `npm run notify` | Sends the published pages to the search engines that support IndexNow. The deploy runs it |

`test:site`, `test:e2e` and `lighthouse` read `dist/`, so run `npm run build` first.

## Decisions

- **Little JavaScript.** The menu uses the `popover` attribute and the questions use `<details>`. Check whether HTML solves the problem before installing an interface library.
- **The language is part of the address.** Portuguese at the root, English under `/en`. The table of addresses is `src/i18n/routes.ts`.
- **Content has a schema** in `src/content.config.ts` and `src/lib/site.ts`. A wrong field stops the build and the message names the file.
- **The Meetup calendar is read at build time.** When Meetup is offline, the build uses `src/data/meetup-snapshot.json` and logs a warning.
- **Versions are pinned** in `package.json`. Dependabot proposes updates every month.
- **`overrides` in `package.json`** pins two indirect dependencies to versions without known vulnerabilities. Remove it once Astro uses them.

## CI limits

A pull request is blocked when Lighthouse gives less than 90 for performance or 95 for the other categories, and when axe finds any accessibility problem.
