import { BadgeCheck, Dices, Flag, Network, Users } from '@lucide/astro';
import { DARK_CLASS, VIVID_CLASS } from './brand-class.ts';
import { EVENT_COLORS, type EventType } from './catalog.ts';

export const EVENT_ICONS = {
  meetup: Users,
  ctf: Flag,
  'game-day': Dices,
  certification: BadgeCheck,
  'community-day': Network,
} as const satisfies Record<EventType, unknown>;

export const vividClass = (type: EventType) => VIVID_CLASS[EVENT_COLORS[type]];
export const darkClass = (type: EventType) => DARK_CLASS[EVENT_COLORS[type]];
