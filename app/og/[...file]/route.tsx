import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { setTimeout } from 'node:timers/promises';
import { ImageResponse } from 'next/og';
import { ShareCard } from '@/components/share-card';
import { cardOf, cardPath, CARD_SIZE, cardVersion } from '@/lib/cards';

const font = (file: string) => readFileSync(join(process.cwd(), 'assets/fonts', file));
const fonts = [
  { name: 'Rambla', data: font('Rambla-Regular.ttf'), weight: 400 as const },
  { name: 'Rambla', data: font('Rambla-Bold.ttf'), weight: 700 as const },
];

/** The last ones drawn, whatever the address carries after "?". */
const KEEP = 200;
const drawn = new Map<string, Promise<ArrayBuffer>>();

/**
 * Drawing holds the only web process for a third of a second. They go one at a time, with a pause in which the pages
 * that wait are finished, and a long queue is turned away: a burst of images must never delay the help page.
 */
const QUEUE = 8;
const PAUSE_MS = 100;
/** One that never ends must not stop the ones behind it. */
const LIMIT_MS = 10_000;
const tooLate = async () => {
  await setTimeout(LIMIT_MS);
  throw new Error('The share image took too long');
};
let waiting = 0;
let last: Promise<unknown> = Promise.resolve();
const inTurn = (make: () => Promise<ArrayBuffer>) => {
  waiting++;
  const image = last.then(() => setTimeout(PAUSE_MS)).then(() => Promise.race([make(), tooLate()]));
  last = image.catch(() => undefined).finally(() => waiting--);
  return image;
};

/** Nothing when too many are waiting. */
const draw = (key: string, make: () => Promise<ArrayBuffer>) => {
  const known = drawn.get(key);
  if (!known && waiting >= QUEUE) return undefined;
  const image = known ?? inTurn(make);
  drawn.delete(key);
  drawn.set(key, image);
  image.catch(() => drawn.delete(key));
  if (drawn.size > KEEP) drawn.delete(drawn.keys().next().value!);
  return image;
};

/** The share image of a page: `/og/noticias/<slug>.png`. An hour of cache, so a story that is withdrawn takes its image with it. */
export async function GET(_: Request, { params }: { params: Promise<{ file: string[] }> }) {
  const card = cardOf(cardPath((await params).file));
  if (!card) return new Response('No existe', { status: 404 });
  const image = await draw(cardVersion(card), () => new ImageResponse(<ShareCard card={card} />, { ...CARD_SIZE, fonts }).arrayBuffer());
  if (!image) return new Response('Probá en un momento', { status: 503, headers: { 'Retry-After': '10', 'Cache-Control': 'no-store' } });
  return new Response(image, { headers: { 'Content-Type': 'image/png', 'Cache-Control': 'public, max-age=3600' } });
}
