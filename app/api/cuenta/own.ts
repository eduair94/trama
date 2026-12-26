import type { Account } from '@/lib/account';
import { answerForm, cameFrom, formOf, isOwnForm, tooMany } from '@/lib/requests';
import { visitor } from '@/lib/visitor';

export type Reader = Account & { session: string };

/** A form that changes something of the reader's account. `work` answers where to go next. `max`: of the form, in bytes. */
export const own =
  (work: (form: FormData, reader: Reader, request: Request) => Response | Promise<Response>, max?: number) => async (request: Request) => {
    if (!isOwnForm(request)) return new Response('Origen no permitido', { status: 403 });
    const reader = await visitor();
    if (!reader) return answerForm(request, '/cuenta?estado=entrar', false, { changed: true });
    if (tooMany(request, 'cuenta', 120)) return answerForm(request, '/cuenta?estado=limite');
    return work(await formOf(request, max), reader, request);
  };
/** The answer of one that did what was asked. */
export const done = (request: Request, to: string, cookies: string[] = []) => answerForm(request, to, true, { changed: true, cookies });
/** The answer of a button that is on or off: back to the page it is on. */
export const turned = (request: Request) => answerForm(request, cameFrom(request), true, { changed: true, stays: true });
