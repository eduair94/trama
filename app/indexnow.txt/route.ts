import { shownKey } from '@/lib/indexnow';

/** Search engines read here the key that `pipeline/announce.ts` sends them. */
export function GET() {
  const key = shownKey();
  return new Response(key ?? 'Todavía no hay clave.', {
    status: key ? 200 : 404,
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-cache' },
  });
}

/** The first message makes the key, long after the site was built. */
export const dynamic = 'force-dynamic';
