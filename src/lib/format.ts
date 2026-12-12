import { HTML_LANG, type Locale } from '../i18n/locales.ts';
import { site } from './site.ts';

const formatter = (locale: Locale, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat(HTML_LANG[locale], { timeZone: site.timeZone, ...options });

export const formatDate = (date: Date, locale: Locale) =>
  formatter(locale, { day: 'numeric', month: 'long', year: 'numeric' }).format(date);

export const formatMonth = (date: Date, locale: Locale) =>
  formatter(locale, { month: 'long', year: 'numeric' }).format(date);

export const formatWeekday = (date: Date, locale: Locale) =>
  formatter(locale, { weekday: 'long' }).format(date);

export const formatTime = (date: Date, locale: Locale) =>
  formatter(locale, { hour: '2-digit', minute: '2-digit', hour12: false }).format(date);

/** AWS sets its deadlines at the end of the day in Pacific time. */
export const formatDeadline = (date: Date, locale: Locale) =>
  formatter(locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'America/Los_Angeles',
  }).format(date);

/** Calendar dates written without a time (YYYY-MM-DD) are stored as UTC midnight. */
export const formatPlainDate = (date: Date, locale: Locale) =>
  formatter(locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);

export const formatNumber = (value: number, locale: Locale) =>
  new Intl.NumberFormat(HTML_LANG[locale]).format(value);
