import type { Answers } from '@/app/api/cuenta/conversaciones/route';
import { fitted, type Chat } from './chats';

/* The conversations of an account, asked for from the reader's browser. */

const PLACE = '/api/cuenta/conversaciones';
/**
 * `out`: their session ended, or it is somebody else's now. `off`: they said in another device that they are not to be kept. `wrong`: what was sent cannot
 * be taken, now or later.
 */
export type Trouble = 'out' | 'off' | 'wrong' | 'failed';
export const isTrouble = (answer: unknown): answer is Trouble => typeof answer === 'string';
/** Of what is sent while the page goes away, browsers take up to 64 kB. */
const LIGHT = 50_000;

async function answerOf<T extends keyof Answers>(asking: Promise<Response>): Promise<Answers[T] | Trouble> {
  try {
    const response = await asking;
    if (response.status === 401) return 'out';
    if (response.status === 409) return 'off';
    if (response.status === 400 || response.status === 413) return 'wrong';
    if (!response.ok) return 'failed';
    const answer = (await response.json()) as Answers[T] | { to: string };
    // What the endpoints of the account say to whoever is not in it, or asks too much.
    if ('to' in answer) return answer.to.includes('entrar') ? 'out' : 'failed';
    return answer;
  } catch {
    return 'failed';
  }
}
/** Those of one account: if somebody else signed in since the page opened, nothing of theirs is read nor written. */
export function remoteOf(who: number) {
  const account = String(who);
  const ask = <T extends 'lista' | 'una'>(rest: Record<string, string> = {}) =>
    answerOf<T>(fetch(`${PLACE}?${new URLSearchParams({ cuenta: account, ...rest })}`));
  const send = <T extends keyof Answers>(what: T, fields: Record<string, string> = {}) => {
    const body = new FormData();
    for (const [name, value] of Object.entries({ hacer: what, cuenta: account, ...fields })) body.set(name, value);
    const keepalive = Object.values(fields).join('').length < LIGHT;
    return answerOf<T>(fetch(PLACE, { method: 'POST', headers: { Accept: 'application/json' }, body, keepalive }));
  };
  return {
    list: () => ask<'lista'>(),
    read: (id: string) => ask<'una'>({ id }),
    save(chat: Chat) {
      const { id, title, at, version, turns } = fitted(chat);
      return send('guardar', { conversacion: JSON.stringify({ id, title, at, version, turns }) });
    },
    rename: (id: string, nombre: string) => send('nombre', { id, nombre }),
    remove: (id: string) => send('borrar', { id }),
    removeAll: () => send('todas'),
    /** `no` erases what there is; `despues` only says not now. */
    keep: (answer: 'si' | 'no' | 'despues') => send(answer),
  };
}
