import { READING_COOKIE } from './reading';

/**
 * What may be measured, and only after the reader says yes. Reading about a treatment, a psychiatrist or how to
 * get help says something about a person's health, so the list names the pages that are measured: a new page is
 * not until someone adds it here, and neither is an address with a parameter that is not named (what a person
 * searches for, the key of a mail link). How somebody reads says it too: `/accesibilidad` is out, whoever keeps reading
 * settings is not measured (`stillAgrees`, app/layout.tsx), and what is marked `data-unmeasured` ends the measurement when it is pressed.
 */
const MEASURED = [
  /^\/$/,
  /^\/(?:noticias|seguimiento)(?:\/[a-z0-9-]+)?$/,
  // An offer of work, never with the filters of its list: a profession and a department can be one person.
  /^\/trabajo(?:\/(?!publicar$|confirmar$|baja$)[a-z0-9-]+)?$/,
  /^\/boletin(?:\/\d{4}-\d\d-\d\d)?$/,
  /^\/(?:datos|profesionales|como-trabajamos|correcciones|privacidad)$/,
];
const PAGE_STATE = ['tema', 'pagina', 'para', 'edicion'];
/** Of the newsletter page, only what the form itself answers: that somebody confirmed or left is between them and us. */
const FORM_STATE = ['pendiente', 'correo', 'limite', 'sin-correo'];
const CAMPAIGN = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
/** What other sites add to a link: it does not stop the measurement, and it is not passed on. */
const CLICK_IDS = ['fbclid', 'gclid', 'gbraid', 'wbraid', 'srsltid', 'igsh', 'msclkid'];

export function mayMeasure(address: string, origin: string) {
  const url = new URL(address, origin);
  return (
    url.origin === origin &&
    MEASURED.some((page) => page.test(url.pathname)) &&
    [...url.searchParams].every(([name, value]) =>
      name === 'estado' ? FORM_STATE.includes(value) : [...PAGE_STATE, ...CAMPAIGN, ...CLICK_IDS].includes(name),
    )
  );
}

/** What a page says when something opens on it that is not to be measured, as the search over the page (`Finder`). */
export const UNMEASURED = 'trama:sin-medir';

/** Both tools read the address the reader came from: when it is one of ours that is not measured, this load is not either. */
export const cameFromPrivate = (referrer: string, origin: string) =>
  referrer !== '' && new URL(referrer).origin === origin && !mayMeasure(referrer, origin);

export function withoutClickIds(address: string) {
  const url = new URL(address);
  const marks = CLICK_IDS.filter((name) => url.searchParams.has(name));
  for (const name of marks) url.searchParams.delete(name);
  return marks.length ? url.toString() : address;
}

export type Tools = { gaId?: string; clarityId?: string };
/** Set in production only (deploy/box13/production.env); without them there is no question and no script. */
export const measurementTools = (): Tools => ({
  gaId: process.env.GA_ID || undefined,
  clarityId: process.env.CLARITY_ID || undefined,
});
export const companies = ({ gaId, clarityId }: Tools) => [gaId && 'Google', clarityId && 'Microsoft'].filter(Boolean).join(' y ');

export const ANSWER_COOKIE = 'medicion';
export type Answer = 'si' | 'no';
export const isAnswer = (value: unknown): value is Answer => value === 'si' || value === 'no';
/** A yes is to the companies the question named: when one is added the number goes up, and whoever had said yes is asked again. */
export const YES = 'si-2';
export const hasAnswered = (cookie: string | undefined) => cookie === YES || cookie === 'no';
/** A browser that asks sites not to share data (`Sec-GPC: 1`) has answered no, whatever was answered before. */
export const refusesSharing = (headers: Pick<Headers, 'get'>) => headers.get('sec-gpc') === '1';
export const hasAgreed = (answer: string | undefined, headers: Pick<Headers, 'get'>) => answer === YES && !refusesSharing(headers);
/**
 * The same, asked in the page: a no given in another tab counts here from that moment. So do the reading settings, which
 * somebody may choose on a page that is not measured before opening one that is, without loading the site again.
 */
export const stillAgrees = () => {
  const kept = document.cookie.split('; ');
  return (
    kept.includes(`${ANSWER_COOKIE}=${YES}`) &&
    !kept.some((cookie) => cookie.startsWith(`${READING_COOKIE}=`)) &&
    !(navigator as { globalPrivacyControl?: boolean }).globalPrivacyControl
  );
};

/** Analytics' own cookies carry this prefix and stay on this host: cambio-uruguay.com and its other sites never see them. */
export const GA_COOKIE_PREFIX = 'trama';
const DAYS = 180;
/** The answer, which the page can read (stillAgrees), and with a no, the end of what a yes had left. */
export const answerCookies = (answer: Answer, { gaId }: Tools) => [
  `${ANSWER_COOKIE}=${answer === 'si' ? YES : answer}; Path=/; Secure; SameSite=Lax; Max-Age=${DAYS * 86_400}`,
  ...(answer === 'no' && gaId
    ? [`${GA_COOKIE_PREFIX}_ga`, `${GA_COOKIE_PREFIX}_ga_${gaId.replace(/^G-/, '')}`].map((name) => `${name}=; Path=/; Max-Age=0`)
    : []),
];
export const GA_COOKIE_SECONDS = DAYS * 86_400;

/** Where Analytics may send and fetch, for the content policy. No advertising host. */
const ANALYTICS_HOSTS = 'https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com';
/** Clarity sends its recording and may ask for no image: the only one it asks for leaves Microsoft's advertising cookie. */
export const MEASUREMENT_HOSTS = { connect: `${ANALYTICS_HOSTS} https://*.clarity.ms`, image: ANALYTICS_HOSTS };
