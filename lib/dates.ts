/** Dates are ISO days (`2026-12-24`) in Montevideo time; Uruguay has no daylight saving (UTC-3). */
const ZONE = 'America/Montevideo';
const dayFormat = new Intl.DateTimeFormat('en-CA', { timeZone: ZONE, year: 'numeric', month: '2-digit', day: '2-digit' });
const MONTHS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'set', 'oct', 'nov', 'dic'];
const LONG_MONTHS = [
  'enero',
  'febrero',
  'marzo',
  'abril',
  'mayo',
  'junio',
  'julio',
  'agosto',
  'setiembre',
  'octubre',
  'noviembre',
  'diciembre',
];

export const dayOf = (moment: Date | string) => dayFormat.format(new Date(moment));
export const today = () => dayOf(new Date());
export const addDays = (day: string, days: number) =>
  new Date(Date.parse(`${day}T12:00:00Z`) + days * 86_400_000).toISOString().slice(0, 10);
/** Whether a text is a day that exists: neither "2027-02-31" nor "2027-13-01". */
export const isDay = (text: string) =>
  /^\d{4}-\d\d-\d\d$/.test(text) && !Number.isNaN(Date.parse(`${text}T12:00:00Z`)) && addDays(text, 0) === text;
export const daysBetween = (from: string, to: string) =>
  Math.round((Date.parse(`${to}T12:00:00Z`) - Date.parse(`${from}T12:00:00Z`)) / 86_400_000);
/** 0 is Sunday. */
export const weekday = (day: string) => new Date(`${day}T12:00:00Z`).getUTCDay();

const parts = (day: string) => {
  const [year = '', month = '', date = ''] = day.split('-');
  return { year, month: Number(month) - 1, date: date ? String(Number(date)) : '' };
};

/** "24 dic 2026"; a day with only a year or a month is written as far as it is known. */
export function shortDate(day: string) {
  const { year, month, date } = parts(day);
  return [date, MONTHS[month], year].filter(Boolean).join(' ');
}

/** "24 de diciembre de 2026" */
export function longDate(day: string) {
  const { year, month, date } = parts(day);
  return [date, LONG_MONTHS[month], year].filter(Boolean).join(' de ');
}
