import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { HASH_LINKS } from '../../src/lib/hash-links.ts';
import { DIST, isServed, ORIGIN, pages, redirects } from './pages.ts';

const each = pages.map((page) => [page.path, page.root] as const);
type Root = (typeof each)[number][1];

const attribute = (root: Root, selector: string, name: string) =>
  root.querySelector(selector)?.getAttribute(name) ?? '';

const jsonLd = (root: Root) =>
  JSON.parse(root.querySelector('script[type="application/ld+json"]')?.text ?? '{}')['@graph'];

describe.each(each)('%s', (path, root) => {
  it('declares its own address as canonical', () => {
    expect(attribute(root, 'link[rel=canonical]', 'href')).toBe(new URL(path, ORIGIN).href);
  });

  it('links both languages to pages that exist', () => {
    const alternates = root.querySelectorAll('link[rel=alternate][hreflang]');
    expect(alternates.map((link) => link.getAttribute('hreflang'))).toEqual([
      'pt-BR',
      'en',
      'x-default',
    ]);
    expect(alternates.filter((link) => !isServed(link.getAttribute('href') ?? ''))).toEqual([]);
  });

  it('has one main heading, a title and a description that fits a search result', () => {
    const description = attribute(root, 'meta[name=description]', 'content');
    expect(root.querySelectorAll('h1')).toHaveLength(1);
    expect(root.querySelector('title')?.text.length).toBeLessThanOrEqual(80);
    expect(description.length).toBeGreaterThanOrEqual(50);
    expect(description.length).toBeLessThanOrEqual(200);
  });

  it('has a social image that exists', () => {
    const image = attribute(root, 'meta[property="og:image"]', 'content');
    expect(image.startsWith(`${ORIGIN}/og/`)).toBe(true);
    expect(isServed(image)).toBe(true);
  });

  it('has no broken internal link or file', () => {
    const references = root
      .querySelectorAll('[href], [src]')
      .map((node) => node.getAttribute('href') ?? node.getAttribute('src') ?? '')
      .filter((url) => url.startsWith('/') || url.startsWith(ORIGIN));
    expect(references.filter((url) => !isServed(url))).toEqual([]);
  });

  it('describes the organization in structured data', () => {
    const organization = jsonLd(root).find(
      (item: { '@type': string }) => item['@type'] === 'Organization',
    );
    expect(organization).toMatchObject({
      url: `${ORIGIN}/`,
      name: 'AWS Student Builder Group UEPA',
    });
  });
});

describe('event pages', () => {
  const events = each.filter(([path]) => /\/(eventos|events)\//.test(path));

  it.each(events)('%s has the fields Google requires for events', (_, root) => {
    const event = jsonLd(root).find((item: { '@type': string }) => item['@type'] === 'Event');
    expect(event).toMatchObject({
      name: expect.any(String),
      startDate: expect.stringMatching(/^\d{4}-\d{2}-\d{2}T/),
      location: expect.any(Object),
    });
    expect(isServed(event.image[0])).toBe(true);
  });
});

describe('whole site', () => {
  it('has a different title on every page', () => {
    const titles = each.map(([, root]) => root.querySelector('title')?.text);
    expect(new Set(titles).size).toBe(titles.length);
  });

  it('lists exactly the indexable pages in the sitemap', () => {
    const sitemap = readFileSync(`${DIST}/sitemap-0.xml`, 'utf8');
    const listed = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url);
    expect(listed.sort()).toEqual(pages.map(({ path }) => new URL(path, ORIGIN).href).sort());
  });

  it('sends every redirect to a page that exists', () => {
    expect(redirects.map(({ path }) => path).sort()).toEqual([
      '/manifesto',
      '/privacy',
      '/program',
      '/socials',
      '/terms',
    ]);
    expect(Object.values(HASH_LINKS).filter((target) => !isServed(target))).toEqual([]);
  });

  it('lets every crawler in and points to the sitemap', () => {
    const robots = readFileSync(`${DIST}/robots.txt`, 'utf8');
    expect(robots).not.toContain('Disallow');
    expect(robots).toContain(`Sitemap: ${ORIGIN}/sitemap-index.xml`);
  });
});
