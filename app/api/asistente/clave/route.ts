import * as z from 'zod';
import { bodyOf } from '@/lib/api';
import { ReaderKey } from '@/lib/assistant';
import { nameOf, PROVIDER_IDS } from '@/lib/engines';
import { modelsFor, NoAnswer } from '@/lib/models';
import { isOwnForm, tooMany } from '@/lib/requests';

const Given = z.object({ by: z.enum(PROVIDER_IDS), key: ReaderKey });
/** What this endpoint says: the models a key opens, or what is wrong with it. */
export type KeyAnswer = { models: string[] } | { error: string };
const say = (answer: KeyAnswer, status = 200) => Response.json(answer, { status, headers: { 'Cache-Control': 'private, no-store' } });

/** Tries the key that a reader brings, before they ask something with it. It is not kept. */
export async function POST(request: Request) {
  if (!isOwnForm(request)) return say({ error: 'Sólo se puede desde el sitio.' }, 403);
  if (tooMany(request, 'asistente-clave', 10)) return say({ error: 'Probaste muchas claves seguidas. Esperá unos minutos.' }, 429);
  const { data } = Given.safeParse(await bodyOf(request, 2_000).catch(() => undefined));
  if (!data) return say({ error: 'Eso no parece una clave. Copiala entera, sin espacios.' }, 400);
  try {
    return say({ models: await modelsFor(data.by, data.key) });
  } catch (error) {
    const refused = error instanceof NoAnswer && error.why === 'key';
    return say(
      {
        error: refused
          ? `${nameOf(data)} no aceptó esa clave. Fijate que esté entera y que siga activa.`
          : `No pudimos preguntarle a ${nameOf(data)} si la clave sirve. Probá de nuevo en un rato.`,
      },
      refused ? 400 : 502,
    );
  }
}
