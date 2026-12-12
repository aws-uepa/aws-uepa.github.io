# Visual guide

The look follows the AWS Builder Community identity: a square grid, vivid colors over black and monospaced headings. Show first, explain later. Every page opens with a short title and something to look at.

## Colors

| Pair | Vivid | Dark |
|---|---|---|
| Orange | `#FF6200` | `#A6360D` |
| Green | `#6EE750` | `#3B4400` |
| Blue | `#0578FF` | `#013357` |
| Purple | `#B052FF` | `#580E98` |
| Pink | `#FF4D8B` | `#8F0A3E` |

The background is black. Text over a vivid color is black, and text over a dark color is white. White text over a vivid color does not reach the minimum contrast of 4.5 set by WCAG.

Each event type has a color, defined in `src/lib/catalog.ts`: meetup is purple, CTF is green, Game Day is orange, certification is blue and community day is pink.

## Type

- Headings and numbers: IBM Plex Mono, regular.
- Body text: Inter.

The Amazon Ember fonts are not licensed for use in a public repository or site.

## Shapes

- Square corners and thin lines. No shadows and no gradients.
- **Mosaic** (`Mosaic.astro`) is the only ornament. The drawing depends on the text in `seed`, so a page always has the same one.
- **Fact tiles** (`FactTiles.astro`) show up to four numbers or short facts, one per color.
- **Icon covers** (`IconCover.astro`) replace the photo of an event or project that has none.

## Logo

- `logo.svg`, the grid with the mark of the university, at 160 px or more.
- `weave.svg`, the grid alone, at small sizes such as the menu and the tab icon.
- `aws.svg` must not be redrawn, recolored or combined with another symbol.

Icons come from [Lucide](https://lucide.dev/icons).
