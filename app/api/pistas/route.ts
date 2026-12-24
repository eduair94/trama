import { z } from 'zod';
import { sameSecret, tooMany } from '@/lib/requests';
import { SOURCES } from '@/lib/sources';
import { saveItem } from '@/pipeline/collect';
import { mentionsSubject } from '@/pipeline/subject';

const pushed = new Set(SOURCES.filter((source) => source.reader === 'push').map((source) => source.id));
const Body = z.object({
  items: z
    .array(
      z.object({
        source: z.string().refine((id) => pushed.has(id)),
        url: z.url({ protocol: /^https$/ }).max(500),
        title: z.string().min(8).max(300),
        excerpt: z.string().max(700).default(''),
        published: z.iso.datetime({ offset: true }),
      }),
    )
    .min(1)
    .max(100),
});

/** Titles and links found from the owner's own machines, for sources this server cannot read. */
export async function POST(request: Request) {
  if (tooMany(request, 'pistas', 30)) return Response.json({ error: 'demasiados pedidos' }, { status: 429 });
  const token = /^Bearer (.+)$/.exec(request.headers.get('authorization') ?? '')?.[1] ?? '';
  if (!sameSecret(token, process.env.LEADS_TOKEN)) return Response.json({ error: 'no autorizado' }, { status: 401 });
  const body = Body.safeParse(await request.json().catch(() => null));
  if (!body.success) return Response.json({ error: 'pedido inválido', detail: z.prettifyError(body.error).slice(0, 500) }, { status: 400 });
  const items = body.data.items.filter(mentionsSubject);
  const saved = items.reduce((sum, item) => sum + saveItem(item.source, { ...item, published: new Date(item.published).toISOString() }), 0);
  return Response.json({ received: body.data.items.length, relevant: items.length, saved });
}
