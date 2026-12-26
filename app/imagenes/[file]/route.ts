import { imageBytes } from '@/lib/articles';

/** A picture of /temas, kept in the database. Its address changes with it, so nobody has to ask for it twice. */
export async function GET(request: Request, { params }: { params: Promise<{ file: string }> }) {
  const image = imageBytes((await params).file);
  if (!image) return new Response('No existe', { status: 404 });
  const isThisOne = new URL(request.url).searchParams.get('v') === image.sha.slice(0, 10);
  return new Response(Uint8Array.from(image.bytes), {
    headers: { 'Content-Type': 'image/webp', 'Cache-Control': `public, max-age=${isThisOne ? '31536000, immutable' : '3600'}` },
  });
}
