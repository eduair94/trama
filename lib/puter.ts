import type { Ask } from './conversation';
import { PUTER_MODELS, type Reason } from './engines';

/*
 * Puter runs a model in the reader's browser, on the free allowance of their own account. Its library is ours to serve
 * (`@heyputer/puter.js`, a fixed version): no script comes from another site. It loads only when the reader chooses it,
 * because then it talks to api.puter.com.
 */

interface Puter {
  auth: {
    signIn(options?: { attempt_temp_user_creation?: boolean }): Promise<unknown>;
    isSignedIn(): boolean;
    signOut(): void;
  };
  ai: { chat(messages: object[], options: { model: string; tools?: object[]; normalize?: boolean }): Promise<{ message?: object }> };
}
const scope = globalThis as { puter?: Puter; puter_socket_enabled?: boolean };

let loading: Promise<Puter> | undefined;
/** Asked for as soon as somebody points at its button: the window to sign in has to open within the press itself. */
export function loadPuter() {
  loading ??= (async () => {
    // One that is already there is used: the tests bring theirs.
    if (scope.puter) return scope.puter;
    // Read when the library starts. It is for files, which nobody here uses.
    scope.puter_socket_enabled = false;
    await import('@heyputer/puter.js');
    // With no allowance left it opens a window in English that covers the whole page, phones included, even when the next
    // model answers. It opens only one at a time: this one stays closed, and the reader is told in the conversation.
    document.head.append(document.createElement('usage-limit-dialog'));
    return scope.puter!;
  })();
  loading.catch(() => (loading = undefined));
  return loading;
}

/**
 * The document that is open can talk to Puter only when it began at `/asistente` (proxy.ts, next.config.ts), and as long
 * as leaving a measured page did not lock it (components/measurement.tsx).
 */
export const canReachPuter = () => {
  const [entry] = performance.getEntriesByType('navigation');
  // A browser that does not tell where it began is not loaded again for ever.
  const began = !entry || URL.parse(entry.name)?.pathname === '/asistente';
  return began && !document.querySelector('meta[http-equiv="Content-Security-Policy"]');
};

/** What it says when it refuses comes in several shapes. All the words of them. */
function wordsOf(error: unknown, depth = 0): string {
  if (typeof error === 'string' || typeof error === 'number') return String(error).toLowerCase();
  if (typeof error !== 'object' || !error || depth > 2) return '';
  const { code, errorCode, status, message, msg, error: inner } = error as Record<string, unknown>;
  return [code, errorCode, status, message, msg, inner].map((one) => wordsOf(one, depth + 1)).join(' ');
}
export function reasonFrom(error: unknown): Reason {
  const words = wordsOf(error);
  if (/insufficient|credit|funds|allowance|subscription|\b402\b/.test(words)) return 'credit';
  if (/too_many|rate.?limit|\b429\b/.test(words)) return 'busy';
  if (/unauthori[sz]ed|token|reauth|auth_|\b401\b/.test(words)) return 'session';
  return 'failed';
}

/** Why the window did not end well, or nothing when it did. */
export async function enterPuter(puter: Puter): Promise<string | undefined> {
  try {
    // First of all, so that the browser still counts it as part of the press. Without an account it makes one that needs no address.
    await puter.auth.signIn({ attempt_temp_user_creation: true });
    if (puter.auth.isSignedIn()) return undefined;
  } catch (error) {
    const words = wordsOf(error);
    if (/blocked/.test(words))
      return 'El navegador no dejó abrir la ventana de Puter. Permitile las ventanas emergentes a este sitio y probá de nuevo.';
    if (/closed|cancel/.test(words)) return 'Se cerró la ventana antes de terminar. Probá de nuevo.';
  }
  return 'No se pudo entrar en Puter. Probá de nuevo, o elegí otra forma.';
}
/** Also what the library leaves behind: the next person on this device does not get in. */
export async function leavePuter() {
  try {
    (await loadPuter()).auth.signOut();
  } finally {
    for (const place of Object.keys(localStorage)) if (place.startsWith('puter.')) localStorage.removeItem(place);
  }
}

/** The pictures go from here to Puter and never to our server, which asks for them by their place in the question. */
const PLACE = /^foto:(\d)$/;
const filled = (value: unknown, pictures: string[]): unknown => {
  if (typeof value === 'string') return pictures[Number(PLACE.exec(value)?.[1] ?? -1)] ?? value;
  if (Array.isArray(value)) return value.map((one) => filled(one, pictures));
  if (typeof value !== 'object' || !value) return value;
  return Object.fromEntries(Object.entries(value).map(([name, one]) => [name, filled(one, pictures)]));
};
export const placesOf = (pictures: string[]) => pictures.map((_, at) => `foto:${at}`);

/** Asks a model, and the next one when an account does not reach for the first or it is not there. */
export async function askPuter({ messages: given, tools }: Ask, pictures: string[] = []): Promise<{ message: object } | { error: Reason }> {
  let why: Reason = 'failed';
  const messages = pictures.length ? (filled(given, pictures) as object[]) : given;
  try {
    const puter = await loadPuter();
    if (!puter.auth.isSignedIn()) return { error: 'session' };
    for (const model of PUTER_MODELS) {
      try {
        const { message } = await puter.ai.chat(messages, { model, normalize: true, ...(tools.length && { tools }) });
        if (message) return { message };
      } catch (error) {
        why = reasonFrom(error);
        if (why === 'session' || why === 'busy') break;
      }
    }
  } catch {
    // The library did not load.
  }
  return { error: why };
}
