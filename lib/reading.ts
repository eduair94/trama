/**
 * How somebody wants to read the site. It is kept in one cookie of ours, only when something was chosen: the server
 * reads it, so a page arrives already with those letters and colours. The first answer of each question is the usual one.
 */
export const READING = {
  letra: { legend: 'Tamaño de la letra', options: { normal: 'Normal', grande: 'Grande', mayor: 'Más grande', doble: 'El doble' } },
  espacio: { legend: 'Espacio entre letras y renglones', options: { normal: 'Normal', amplio: 'Amplio' } },
  colores: {
    legend: 'Colores',
    options: { equipo: 'Los de tu equipo', claro: 'Fondo claro', oscuro: 'Fondo oscuro', contraste: 'Contraste máximo' },
  },
  enlaces: { legend: 'Enlaces', options: { normal: 'Normal', subrayados: 'Todos subrayados' } },
  regla: { legend: 'Regla para no perder el renglón', options: { no: 'No', si: 'Sí' } },
  voz: { legend: 'Velocidad de la voz', options: { normal: 'Normal', lenta: 'Lenta', rapida: 'Rápida' } },
} as const;
export type Question = keyof typeof READING;
export type Reading = Record<Question, string>;
export const questions = Object.keys(READING) as Question[];

const usual = (question: Question) => Object.keys(READING[question].options)[0]!;
export const USUAL = Object.fromEntries(questions.map((question) => [question, usual(question)])) as Reading;
export const RATES: Record<string, number> = { lenta: 0.75, normal: 1, rapida: 1.3 };

export const READING_COOKIE = 'lectura';
const DAYS = 365;

/** Reads `letra.grande_colores.oscuro`. Whatever is not one of our answers is the usual one. */
export function readingFrom(cookie: string | undefined): Reading {
  const chosen = new Map((cookie ?? '').split('_').map((part) => part.split('.') as [string, string | undefined]));
  return Object.fromEntries(
    questions.map((question) => {
      const answer = chosen.get(question);
      return [question, answer && Object.hasOwn(READING[question].options, answer) ? answer : USUAL[question]];
    }),
  ) as Reading;
}
/** Only what was changed: with everything as usual there is nothing to keep. */
export const changesIn = (reading: Reading) => questions.filter((question) => reading[question] !== USUAL[question]);
export const cookieValue = (reading: Reading) =>
  changesIn(reading)
    .map((question) => `${question}.${reading[question]}`)
    .join('_');
/** What `document.cookie` takes. With nothing to keep, the cookie ends. */
export function readingCookie(reading: Reading) {
  const value = cookieValue(reading);
  return `${READING_COOKIE}=${value}; Path=/; Max-Age=${value ? DAYS * 86_400 : 0}; SameSite=Lax; Secure`;
}
/** What the page carries for `globals.css`: one attribute for each thing that was changed. The voice is not something to see. */
export const readingMarks = (reading: Reading): Record<string, string> =>
  Object.fromEntries(
    changesIn(reading)
      .filter((question) => question !== 'voz')
      .map((question) => [`data-${question}`, reading[question]]),
  );
