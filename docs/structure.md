# Structure

```
src/
  assets/
    brand/               logos
    certs/               certification badges
    photos/hero.jpg      photo at the top of the home page
  content/
    events/<address>/    event.yaml, pt.md, en.md and photos
    team/                one .yaml and one photo per person
    highlights/          awards and milestones, with photos
    projects/            open source projects
    faq/                 one question per file
    pages/               about, conduct, privacy and terms
  data/
    site.yaml            address, names, links, numbers and deadlines
    meetup-snapshot.json copy of the Meetup calendar
  i18n/                  interface texts and the table of addresses
  pages/                 one file per address, without logic
  views/                 the content of each page, used in both languages
  components/            reusable parts
  layouts/Base.astro     common structure and metadata
  lib/                   rules: agenda, dates, structured data, images
  styles/global.css      colors, fonts and base styles
  content.config.ts      schema of each type of content
scripts/                 helper commands
tests/unit               rules of src/lib and translations
tests/site               the HTML in dist/
tests/e2e                navigation and accessibility in a browser
```

## How a page is built

`src/pages/eventos.astro` only sets the language and calls `src/views/Events.astro`. The view gets the data from `src/lib`, the texts from `src/i18n`, and uses `src/layouts/Base.astro` for the title, the description and the metadata.

## Add a page

1. Add the address in both languages to `src/i18n/routes.ts`.
2. Add the texts to `src/i18n/pt.json` and `src/i18n/en.json`.
3. Create the view in `src/views` and the two files in `src/pages` and `src/pages/en`.
4. Add the title of the social image to `src/pages/og/[...path].png.ts`.

Accessibility and link tests find new pages in `dist/` by themselves.
