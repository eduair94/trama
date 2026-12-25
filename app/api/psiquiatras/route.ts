import { searchIn } from '@/lib/filters';
import { listingOf } from '@/lib/psychiatrists';
import { pageOf } from '@/lib/requests';

/** The same list as the page, for whoever is already in it: filters change and more cards come without loading it again. */
export function GET(request: Request) {
  const search = searchIn(new URL(request.url).searchParams);
  return Response.json(listingOf(search, pageOf(search.desde)), {
    // Only in the browser of whoever searched: a shared copy would keep what people look for.
    headers: { 'Cache-Control': 'private, max-age=300', 'X-Robots-Tag': 'noindex' },
  });
}
