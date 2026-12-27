import { bodyOf } from '@/lib/api';
import { wordsFrom } from '@/lib/filters';
import { isOwnForm, tooMany } from '@/lib/requests';
import { searchAll } from '@/lib/tools';
import { helpGoesFirst, inDanger } from '@/lib/words';

export interface Finding {
  help: boolean;
  found: { href: string; title: string; text: string }[];
  /** Nothing has a word as it was typed: what was found is for these. */
  instead?: string;
}

/** What the box of the header shows while somebody types. A POST: what is looked for stays out of every address and record. */
export async function POST(request: Request) {
  if (!isOwnForm(request)) return new Response('Origen no permitido', { status: 403 });
  if (tooMany(request, 'buscar', 400)) return new Response('Demasiadas búsquedas', { status: 429 });
  const body = (await bodyOf(request, 2_000).catch(() => null)) as { q?: unknown } | null;
  const typed = typeof body?.q === 'string' ? body.q : undefined;
  const words = wordsFrom(typed);
  const { hits, instead } = words ? searchAll(words, 8) : { hits: [] };
  const found = hits.map(({ id, title, text }) => ({ href: id, title, text }));
  // The search takes the first words; who may be in danger can say it in the last ones.
  const help = helpGoesFirst(typed?.trim(), !found.length || Boolean(instead));
  return Response.json({ help, found, ...(!inDanger(instead) && { instead }) } satisfies Finding, {
    headers: { 'Cache-Control': 'private, no-store' },
  });
}
