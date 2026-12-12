# Edit texts, numbers and links

| What | Where |
|---|---|
| Links, e-mail, address, number of members and deadlines | `src/data/site.yaml` |
| Frequently asked questions | `src/content/faq/` |
| Awards and milestones | `src/content/highlights/` |
| Open source projects | `src/content/projects/` |
| About, Code of Conduct, Privacy and Terms | `src/content/pages/` |
| Titles, buttons, and the guides about starting a group and Builder Center | `src/i18n/pt.json` and `src/i18n/en.json` |

- Always change both languages. `npm test` fails when a text is missing in one of them.
- Parts between braces, such as `{date}`, are filled by the site. Keep them.
- When you change a number in `site.yaml`, change the date in `asOf` too.
- When you change a file in `src/content/pages`, update its `updated` date.
- A question with `onHome: true` also appears on the home page.
- A highlight needs a photo and a `source`, with the name and the link of who published it.
- A project without an `image` gets a mosaic with its `icon`: `book`, `game`, `lab`, `subtitles` or `flag`.
