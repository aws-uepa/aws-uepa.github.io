import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import satori from 'satori';
import sharp from 'sharp';
import weave from '../assets/brand/weave.svg?raw';
import { BRAND_PAIRS, type BrandColor } from './catalog.ts';
import { mosaic } from './mosaic.ts';
import { site } from './site.ts';

interface OgImage {
  seed: string;
  title: string;
  detail?: string | undefined;
  color?: BrandColor | undefined;
}

type Style = Record<string, string | number>;
interface Node {
  type: string;
  props: {
    style: Style;
    children?: string | Node[];
    src?: string;
    width?: number;
    height?: number;
  };
}

const WIDTH = 1200;
const HEIGHT = 630;
const CELL = 70;
const COLUMNS = 5;
const BAR = CELL;

const require = createRequire(import.meta.url);
const font = readFile(
  require.resolve('@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff'),
);

const box = (style: Style, children?: string | Node[]): Node => ({
  type: 'div',
  props: { style: { display: 'flex', ...style }, ...(children !== undefined && { children }) },
});

const weaveImage = (size: number): Node => ({
  type: 'img',
  props: {
    style: {},
    width: size,
    height: size,
    src: `data:image/svg+xml;base64,${Buffer.from(weave).toString('base64')}`,
  },
});

export async function renderOgImage({
  seed,
  title,
  detail,
  color,
}: OgImage): Promise<Uint8Array<ArrayBuffer>> {
  const tiles = mosaic({ seed, columns: COLUMNS, rows: 8, density: 0.6, color }).map(
    ({ x, y, fill }) =>
      box({
        position: 'absolute',
        left: x * CELL,
        top: y * CELL,
        width: CELL,
        height: CELL,
        background: fill,
      }),
  );
  const accent = color ? BRAND_PAIRS[color].vivid : BRAND_PAIRS.purple.vivid;

  const svg = await satori(
    box(
      { width: '100%', height: '100%', flexDirection: 'column', background: '#000', color: '#fff' },
      [
        box({ flexGrow: 1 }, [
          box({ flexGrow: 1, flexDirection: 'column', justifyContent: 'center', padding: 64 }, [
            box(
              { fontSize: title.length > 45 ? 56 : 72, lineHeight: 1.1, letterSpacing: '-0.04em' },
              title,
            ),
            ...(detail ? [box({ marginTop: 32, fontSize: 32, color: '#C5C5CC' }, detail)] : []),
          ]),
          box(
            { position: 'relative', width: CELL * COLUMNS, height: HEIGHT - BAR, flexShrink: 0 },
            tiles,
          ),
        ]),
        box({ height: BAR, borderTop: '1px solid #3D3D42', fontSize: 28 }, [
          weaveImage(BAR),
          box(
            { alignItems: 'center', background: '#fff', color: '#000', padding: '0 24px' },
            'Student Builder Group',
          ),
          box(
            { alignItems: 'center', background: accent, color: '#000', padding: '0 24px' },
            site.university.shortName,
          ),
          box(
            { alignItems: 'center', padding: '0 24px', color: '#C5C5CC' },
            new URL(site.url).host,
          ),
        ]),
      ],
    ) as Parameters<typeof satori>[0],
    {
      width: WIDTH,
      height: HEIGHT,
      fonts: [{ name: 'IBM Plex Mono', data: await font, weight: 400, style: 'normal' }],
    },
  );
  return new Uint8Array(await sharp(Buffer.from(svg)).png({ palette: true }).toBuffer());
}
