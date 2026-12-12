export const EVENT_TYPES = ['meetup', 'ctf', 'game-day', 'certification', 'community-day'] as const;
export type EventType = (typeof EVENT_TYPES)[number];

export const CERTIFICATIONS = ['CLF', 'AIF', 'SAA', 'eJPT'] as const;
export type Certification = (typeof CERTIFICATIONS)[number];

export const CERTIFICATION_NAMES: Record<Certification, string> = {
  CLF: 'AWS Certified Cloud Practitioner',
  AIF: 'AWS Certified AI Practitioner',
  SAA: 'AWS Certified Solutions Architect - Associate',
  eJPT: 'eLearnSecurity Junior Penetration Tester',
};

/** Official brand pairs: every vivid colour has one dark partner. */
export const BRAND_PAIRS = {
  orange: { vivid: '#FF6200', dark: '#A6360D' },
  green: { vivid: '#6EE750', dark: '#3B4400' },
  blue: { vivid: '#0578FF', dark: '#013357' },
  purple: { vivid: '#B052FF', dark: '#580E98' },
  pink: { vivid: '#FF4D8B', dark: '#8F0A3E' },
} as const;
export type BrandColor = keyof typeof BRAND_PAIRS;

export const EVENT_COLORS: Record<EventType, BrandColor> = {
  meetup: 'purple',
  ctf: 'green',
  'game-day': 'orange',
  certification: 'blue',
  'community-day': 'pink',
};

export const PROJECT_ICONS = ['book', 'game', 'lab', 'subtitles', 'flag'] as const;
export type ProjectIcon = (typeof PROJECT_ICONS)[number];
