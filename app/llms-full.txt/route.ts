import { pagesRead } from '@/lib/passages';
import { absolute, SITE } from '@/lib/site';
import { pageText } from '@/lib/tools';

/** The pages that explain. Lists that change, such as services and news, are asked for one by one. */
const EXPLAINS =
  /^\/(?:$|ayuda|guia|ley-de-salud-mental|consulta|familias|apps|tratamientos|datos|como-trabajamos|(?:trastornos|adicciones|beneficios)(?:\/|$))/;

export function GET() {
  const pages = pagesRead()
    .filter((path) => EXPLAINS.test(path))
    .map((path) => {
      const { title, text } = pageText(path);
      return `# ${title}\n${absolute(path)}\n\n${text}`;
    });
  return new Response([`${SITE.name}, ${SITE.url}. Licencia CC BY 4.0.`, ...pages].join('\n\n---\n\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  });
}

/** Read at request time, from what the pages say today. */
export const dynamic = 'force-dynamic';
