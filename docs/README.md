# Documentation

| Document | Read it to |
|---|---|
| [Make it yours](make-it-yours.md) | Use this project for another group |
| [Content rules](content-rules.md) | Know who the site is for and how to write for it |
| [Add an event](add-event.md) | Create the page of an event or add its photos |
| [Update the team](update-team.md) | Add or remove people and certifications |
| [Edit texts, numbers and links](edit-texts.md) | Change questions, highlights, projects, deadlines or contacts |
| [Visual guide](visual.md) | Change the look or create a component |
| [Tech](tech.md) | Learn the tools, commands and technical decisions |
| [Structure](structure.md) | Find where each thing lives |
| [Deploy](deploy.md) | Understand the deploy and the daily agenda |

## Rules that matter most

1. Never invent a fact. Dates, numbers, names and awards need a source.
2. Every text exists in both languages.
3. Texts and facts live in `src/content`, `src/data` and `src/i18n`, never inside a component.
4. Text over a vivid color is black. Text over a dark color is white.
5. A published address does not change. If it must, add a redirect in `astro.config.ts`.
