import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { ShareCard } from '@/components/share-card';
import { cardOf, cardPath, CARD_SIZE, cardVersion } from '@/lib/cards';

const font = (file: string) => readFileSync(join(process.cwd(), 'assets/fonts', file));
const fonts = [
  { name: 'Rambla', data: font('Rambla-Regular.ttf'), weight: 400 as const },
  { name: 'Rambla', data: font('Rambla-Bold.ttf'), weight: 700 as const },
];

/** Drawing one takes a good part of a second of processor: the last ones are kept, whatever the address carries after "?". */
const KEEP = 200;
const drawn = new Map<string, Promise<ArrayBuffer>>();
const draw = (key: string, make: () => Promise<ArrayBuffer>) => {
  const ready = drawn.get(key) ?? make();
  drawn.delete(key);
  drawn.set(key, ready);
  ready.catch(() => drawn.delete(key));
  if (drawn.size > KEEP) drawn.delete(drawn.keys().next().value!);
  return ready;
};

/** The share image of a page: `/og/noticias/<slug>.png`. An hour of cache, so a story that is withdrawn takes its image with it. */
export async function GET(_: Request, { params }: { params: Promise<{ file: string[] }> }) {
  const card = cardOf(cardPath((await params).file));
  if (!card) return new Response('No existe', { status: 404 });
  const image = await draw(cardVersion(card), () => new ImageResponse(<ShareCard card={card} />, { ...CARD_SIZE, fonts }).arrayBuffer());
  return new Response(image, { headers: { 'Content-Type': 'image/png', 'Cache-Control': 'public, max-age=3600' } });
}
