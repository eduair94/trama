import { bodyOf } from '@/lib/api';
import { wordsFrom } from '@/lib/filters';
import { isOwnForm, tooMany } from '@/lib/requests';
import { searchAll } from '@/lib/tools';
import { helpGoesFirst } from '@/lib/words';

export interface Finding {
  help: boolean;
  found: { href: string; title: string; text: string }[];
}

/** What the box of the header shows while somebody types. A POST: what is looked for stays out of every address and record. */
export async function POST(request: Request) {
  if (!isOwnForm(request)) return new Response('Origen no permitido', { status: 403 });
  if (tooMany(request, 'buscar', 400)) return new Response('Demasiadas búsquedas', { status: 429 });
  const { q } = (await bodyOf(request, 2_000).catch(() => ({}))) as { q?: unknown };
  const words = wordsFrom(typeof q === 'string' ? q : undefined);
  const found = words ? searchAll(words, 8).map(({ id, title, text }) => ({ href: id, title, text })) : [];
  return Response.json({ help: helpGoesFirst(words, !found.length), found } satisfies Finding, {
    headers: { 'Cache-Control': 'private, no-store' },
  });
}
