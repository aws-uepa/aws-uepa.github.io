# Make it yours

This project was designed to be reused by other AWS Student Builder Groups. You need a GitHub account and about an afternoon.

## 1. Get the code

Create a repository from this one with **Fork** or **Use this template**. On GitHub Pages, a repository named `<owner>.github.io` is served at `https://<owner>.github.io`, which is what the site expects.

In **Settings > Pages**, choose **GitHub Actions** as the source.

## 2. Change the facts

| What | Where |
|---|---|
| Address of the site, time zone, names, university, contacts, numbers and deadlines | `src/data/site.yaml` |
| Team, events, highlights, projects and questions | the folders in `src/content/` |
| Photo at the top of the home page | `src/assets/photos/hero.jpg` |

Delete the folders in `src/content/events` and the items of the other folders, then add yours. With the address of your Meetup group in `site.yaml`, this command saves your calendar and creates a draft for each upcoming event:

```sh
npm run events:sync
```

A wrong or missing field stops the build, and the message names the file.

## 3. Change the texts

Interface texts are in `src/i18n/pt.json` and `src/i18n/en.json`, and longer ones in `src/content/pages/`. Search both for the name of the university and the city.

The site has two languages. To replace Portuguese with yours:

1. Rename `pt.json` and each `pt.md` with the code of your language, such as `es`.
2. Change the code in `src/i18n/locales.ts`, `src/i18n/index.ts`, `src/i18n/routes.ts`, `src/content.config.ts` and `astro.config.ts`. `npm run check` points to the places that are left.
3. Translate the addresses in `src/i18n/routes.ts` and rename the files in `src/pages/` to match.

`npm test` fails when a text exists in only one language.

## 4. Change the logo

`src/assets/brand/logo.svg` is the grid of squares with the mark of the university, and `weave.svg` is the grid alone. Keep the grid and replace the mark with your own, then update `public/logo.png` and `public/apple-touch-icon.png`. The [visual guide](visual.md) explains where each one is used.

Remove the files listed in [NOTICE.md](../NOTICE.md): logos and photos are not covered by the licenses.

## 5. Before publishing

- Create your own `indexNowKey` in `src/data/site.yaml`, with `openssl rand -hex 16`.
- Update `README.md`, `LICENSE`, `CODE_OF_CONDUCT.md`, `SECURITY.md` and `.github/CODEOWNERS` with your names and contacts.
- Change the redirects in `astro.config.ts` and `src/lib/hash-links.ts`, or remove them.
- Run the checks listed in [CONTRIBUTING.md](../CONTRIBUTING.md).
- Keep the MIT notice of the original code. A link back is welcome.

Did you publish a site with this project? [Tell us](https://github.com/aws-uepa/aws-uepa.github.io/issues/new), we would love to see it.
