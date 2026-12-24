/**
 * What may be measured, and only after the reader says yes. Reading about a treatment, a psychiatrist or how to
 * get help says something about a person's health, so the list names the pages that are measured: a new page is
 * not until someone adds it here, and neither is an address with a parameter that is not named (what a person
 * searches for, the key of a mail link).
 */
const MEASURED = [
  /^\/$/,
  /^\/(?:noticias|seguimiento)(?:\/[a-z0-9-]+)?$/,
  /^\/boletin(?:\/\d{4}-\d\d-\d\d)?$/,
  /^\/(?:datos|profesionales|como-trabajamos|correcciones|privacidad|accesibilidad)$/,
];
const PAGE_STATE = ['tema', 'pagina', 'para', 'edicion'];
/** Of the newsletter page, only what the form itself answers: that somebody confirmed or left is between them and us. */
const FORM_STATE = ['pendiente', 'correo', 'limite', 'envio', 'sin-correo'];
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

/** Both tools read the address the reader came from: when it is one of ours that is not measured, this load is not either. */
export const cameFromPrivate = (referrer: string, origin: string) =>
  referrer !== '' && new URL(referrer).origin === origin && !mayMeasure(referrer, origin);

export function withoutClickIds(address: string) {
  const url = new URL(address);
  for (const name of CLICK_IDS) url.searchParams.delete(name);
  return url.toString();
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
/** A browser that asks sites not to share data (`Sec-GPC: 1`) has answered no, whatever was answered before. */
export const refusesSharing = (headers: Pick<Headers, 'get'>) => headers.get('sec-gpc') === '1';
export const hasAgreed = (answer: string | undefined, headers: Pick<Headers, 'get'>) => answer === 'si' && !refusesSharing(headers);
/** The same, asked in the page: a no given in another tab counts here from that moment. */
export const stillAgrees = () =>
  document.cookie.split('; ').includes(`${ANSWER_COOKIE}=si`) && !(navigator as { globalPrivacyControl?: boolean }).globalPrivacyControl;

/** Analytics' own cookies carry this prefix and stay on this host: cambio-uruguay.com and its other sites never see them. */
export const GA_COOKIE_PREFIX = 'trama';
const DAYS = 180;
/** The answer, which the page can read (stillAgrees), and with a no, the end of what a yes had left. */
export const answerCookies = (answer: Answer, { gaId }: Tools) => [
  `${ANSWER_COOKIE}=${answer}; Path=/; Secure; SameSite=Lax; Max-Age=${DAYS * 86_400}`,
  ...(answer === 'no' && gaId
    ? [`${GA_COOKIE_PREFIX}_ga`, `${GA_COOKIE_PREFIX}_ga_${gaId.replace(/^G-/, '')}`].map((name) => `${name}=; Path=/; Max-Age=0`)
    : []),
];
export const GA_COOKIE_SECONDS = DAYS * 86_400;

/** Where the scripts of the tools may send and fetch, for the content policy. No advertising host. */
export const MEASUREMENT_HOSTS =
  'https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com https://*.clarity.ms';
