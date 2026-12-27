import { get } from '@/lib/db';
import { isIndexed, pagesRead } from '@/lib/passages';
import { absolute, SITE } from '@/lib/site';
import { pageText, ToolError } from '@/lib/tools';

/** The pages that explain. Lists that change, such as services and news, are asked for one by one. */
const EXPLAINS =
  /^\/(?:$|ayuda|guia|ley-de-salud-mental|consulta|familias|apps|tratamientos|datos|como-trabajamos|(?:que-hacer|trastornos|adicciones|beneficios)(?:\/|$))/;

/** Made once for each time the pages are read: joining it all takes longer than any page of the site. */
let made: { of: string; text: string } | undefined;
function whole() {
  const { of } = get<{ of: string }>("SELECT count(*) || ' ' || coalesce(max(read_at), '') of FROM pages_read")!;
  if (made?.of === of) return made.text;
  const pages = pagesRead()
    .filter((path) => EXPLAINS.test(path))
    .flatMap((path) => {
      try {
        const { title, text } = pageText(path);
        return [`# ${title}\n${absolute(path)}\n\n${text}`];
      } catch (error) {
        // It left the site, and the job has not been here since.
        if (error instanceof ToolError) return [];
        throw error;
      }
    });
  const text = [`${SITE.name}, ${SITE.url}. Licencia CC BY 4.0.`, ...pages].join('\n\n---\n\n');
  made = { of, text };
  return text;
}

export function GET() {
  // In a new database the pages were not read yet: nobody should keep an empty answer.
  if (!isIndexed()) return new Response('Todavía no está listo.', { status: 503, headers: { 'Retry-After': '1800' } });
  return new Response(whole(), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  });
}

/** Read at request time, from what the pages say today. */
export const dynamic = 'force-dynamic';
