import { dataOf } from '@/lib/account';
import { goTo } from '@/lib/requests';
import { visitor } from '@/lib/visitor';

/** Everything we have about whoever asks, as a file. */
export async function GET() {
  const reader = await visitor();
  if (!reader) return goTo('/cuenta?estado=entrar');
  return new Response(JSON.stringify(dataOf(reader), null, 2), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Content-Disposition': 'attachment; filename="mis-datos-en-trama.json"',
      'Cache-Control': 'private, no-store',
    },
  });
}
