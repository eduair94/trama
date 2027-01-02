import { bodyOf } from '@/lib/api';
import { siteWordsFrom } from '@/lib/filters';
import { PAGES } from '@/lib/pages';
import { isOwnForm, tooMany } from '@/lib/requests';
import { openingsOf, searchAll } from '@/lib/tools';
import { helpGoesFirst, inDanger } from '@/lib/words';

export interface Finding {
  help: boolean;
  /** Show help before even the assistant. A personal question can have the phone without being urgent. */
  urgent?: boolean;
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
  const words = siteWordsFrom(typed);
  const { hits, instead } = words ? searchAll(words, 8) : { hits: [] };
  // A matching passage can outscore help. Put the page first even if the passages filled the list.
  const urgent = inDanger(words) || inDanger(instead);
  const line = PAGES['/ayuda'];
  const found = openingsOf(urgent ? [{ id: '/ayuda', title: line.title, text: line.description }, ...hits] : hits).slice(0, 8);
  const help = urgent || helpGoesFirst(typed?.trim(), !found.length || Boolean(instead));
  return Response.json({ help, found, ...(urgent ? { urgent } : { instead }) } satisfies Finding, {
    headers: { 'Cache-Control': 'private, no-store' },
  });
}
