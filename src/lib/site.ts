import { z } from 'astro/zod';
import { parse } from 'yaml';
import raw from '../data/site.yaml?raw';

const dated = z.strictObject({ value: z.int().positive(), asOf: z.coerce.date() });

const siteSchema = z.strictObject({
  url: z.url(),
  name: z.string(),
  shortName: z.string(),
  formerName: z.string().optional(),
  officialName: z.string(),
  foundedIn: z.string(),
  timeZone: z.string(),
  email: z.email(),
  university: z.strictObject({
    name: z.string(),
    shortName: z.string(),
    campus: z.string(),
    url: z.url(),
  }),
  address: z.strictObject({
    street: z.string(),
    city: z.string(),
    region: z.string(),
    regionCode: z.string(),
    postalCode: z.string(),
    countryCode: z.string().length(2),
  }),
  googleSiteVerification: z.string(),
  indexNowKey: z.string().regex(/^[\da-f]{32}$/),
  links: z.strictObject({
    meetup: z.url(),
    builderCenterInvite: z.url(),
    whatsapp: z.url(),
    instagram: z.url(),
    linkedin: z.url(),
    youtube: z.url(),
    github: z.url(),
    drive: z.url(),
    eventSurvey: z.url(),
    satisfactionSurvey: z.url(),
  }),
  numbers: z.strictObject({
    members: dated,
    certified: dated,
    rating: z.strictObject({
      value: z.number().min(1).max(5),
      reviews: z.int().positive(),
      asOf: z.coerce.date(),
    }),
  }),
  referral: z.string(),
  startGroup: z.strictObject({
    deadline: z.coerce.date(),
    applicationUrl: z.url(),
    officialUrl: z.url(),
    checkedOn: z.coerce.date(),
  }),
  studentRewards: z.strictObject({
    officialUrl: z.url(),
    verifyUrl: z.url(),
    checkedOn: z.coerce.date(),
  }),
});

export const site = siteSchema.parse(parse(raw));
