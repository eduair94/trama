import { bodyOf } from '@/lib/api';
import { Copy, forgetCopies, Ids, isKept, keepCopy } from '@/lib/audit';
import { isOwnForm, tooMany } from '@/lib/requests';

const say = (status: number) => new Response(null, { status, headers: { 'Cache-Control': 'private, no-store' } });
/** `MAX_COPY`, in any letters. */
const MOST = 250_000;
const given = (request: Request, most: number) => bodyOf(request, most).catch(() => undefined);

/** A copy of a conversation, that its reader said yes to. Neither who they are nor whether they have an account is looked at. */
export async function POST(request: Request) {
  if (!isOwnForm(request)) return say(403);
  if (tooMany(request, 'copias', 60)) return say(429);
  const { data } = Copy.safeParse(await given(request, MOST));
  if (!data) return say(400);
  // So that nobody takes the ones of the day from everybody else.
  if (!isKept(data.id) && tooMany(request, 'copias-nuevas', 10, 24 * 60)) return say(429);
  return say(keepCopy(data) ? 204 : 429);
}

/** Erases the ones that this browser sent. */
export async function DELETE(request: Request) {
  if (!isOwnForm(request)) return say(403);
  if (tooMany(request, 'copias-borrar', 120)) return say(429);
  const { data } = Ids.safeParse(await given(request, 20_000));
  if (!data) return say(400);
  forgetCopies(data.ids);
  return say(204);
}
