import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { CERTIFICATIONS, EVENT_TYPES, PROJECT_ICONS } from './lib/catalog.ts';

const localized = z.strictObject({ pt: z.string().min(1), en: z.string().min(1) });

const events = defineCollection({
  loader: glob({
    base: './src/content/events',
    pattern: '*/event.yaml',
    generateId: ({ entry }) => entry.replace('/event.yaml', ''),
  }),
  schema: ({ image }) =>
    z.strictObject({
      type: z.enum(EVENT_TYPES),
      role: z.enum(['organizer', 'co-organizer', 'supporter']),
      start: z.coerce.date(),
      /** Leave empty when the end time was never published. */
      end: z.coerce.date().optional(),
      online: z.boolean(),
      venue: z.strictObject({ name: z.string(), address: z.string(), city: z.string() }).optional(),
      meetupId: z.string().regex(/^\d+$/).optional(),
      registrations: z.int().positive().optional(),
      officialUrl: z.url().optional(),
      cover: z.strictObject({ src: image(), alt: localized }).optional(),
      gallery: z.array(z.strictObject({ src: image(), alt: localized })).default([]),
      draft: z.boolean().default(false),
    }),
});

const eventTexts = defineCollection({
  loader: glob({ base: './src/content/events', pattern: '*/{pt,en}.md' }),
  schema: z.strictObject({ title: z.string(), summary: z.string().min(50).max(200) }),
});

const team = defineCollection({
  loader: glob({ base: './src/content/team', pattern: '*.yaml' }),
  schema: ({ image }) =>
    z.strictObject({
      name: z.string(),
      order: z.int(),
      role: localized,
      photo: image(),
      certifications: z.array(z.enum(CERTIFICATIONS)).default([]),
      links: z.strictObject({
        linkedin: z.url().optional(),
        github: z.url().optional(),
        builderCenter: z.url().optional(),
      }),
    }),
});

const highlights = defineCollection({
  loader: glob({ base: './src/content/highlights', pattern: '*.yaml' }),
  schema: ({ image }) =>
    z.strictObject({
      date: z.coerce.date(),
      photo: z.strictObject({ src: image(), alt: localized }),
      title: localized,
      text: localized,
      source: z.strictObject({ name: z.string(), url: z.url() }),
    }),
});

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '*.yaml' }),
  schema: ({ image }) =>
    z.strictObject({
      name: z.string(),
      order: z.int(),
      /** Drawn over a mosaic when the project has no image. */
      icon: z.enum(PROJECT_ICONS),
      image: image().optional(),
      text: localized,
      repository: z.url(),
      website: z.url().optional(),
    }),
});

const faq = defineCollection({
  loader: glob({ base: './src/content/faq', pattern: '*.yaml' }),
  schema: z.strictObject({
    order: z.int(),
    onHome: z.boolean().default(false),
    question: localized,
    answer: localized,
  }),
});

const pages = defineCollection({
  loader: glob({ base: './src/content/pages', pattern: '*/{pt,en}.md' }),
  schema: ({ image }) =>
    z.strictObject({
      title: z.string(),
      description: z.string().min(50).max(165),
      updated: z.coerce.date(),
      photo: z.strictObject({ src: image(), alt: z.string() }).optional(),
    }),
});

export const collections = { events, eventTexts, team, highlights, projects, faq, pages };
