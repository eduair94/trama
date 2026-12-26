import { NATIONAL_LINE } from '@/content/help';
import { PAGES, type PagePath } from '@/lib/pages';
import { isOffered } from '@/lib/settings';
import { PRIVATE_PAGES } from '@/lib/share';
import { absolute, SITE } from '@/lib/site';
import { TOOLS } from '@/lib/tools';

/** What the site is and where each thing is, for a model that opens it (llmstxt.org). */
export function GET() {
  const pages = (Object.keys(PAGES) as PagePath[]).filter((path) => isOffered(path) && !PRIVATE_PAGES.some((one) => path.startsWith(one)));
  const text = `# ${SITE.name}

> Salud mental en Uruguay: dónde pedir ayuda, servicios, beneficios, derechos, psiquiatras, investigación, compromisos del Estado y noticias. Cada dato enlaza a su fuente.

Línea de Prevención del Suicidio en Uruguay: ${NATIONAL_LINE.number}, o ${NATIONAL_LINE.mobile} desde un celular. ${NATIONAL_LINE.terms} Emergencia: 911.

Trama informa: no diagnostica, no atiende ni recomienda tratamientos o profesionales. Al citar, enlazá la página y decí el día que la página dice que se leyó la fuente. Contenido propio con licencia CC BY 4.0. Contacto: ${SITE.mail}.

## Para programas y asistentes

- [Servidor MCP](${absolute('/mcp')}): Streamable HTTP, sin clave, sólo lectura. Herramientas: ${TOOLS.map(({ name }) => name).join(', ')}
- [API](${absolute('/api/v1')}): JSON, sin clave
- [OpenAPI](${absolute('/api/openapi.json')}): descripción de la API
- [Cómo conectarlo](${absolute('/desarrolladores')}): Claude, ChatGPT, Cursor, VS Code y otros
- [Skill y complemento de Claude Code](${SITE.repo}/tree/main/plugins/trama): qué consulta usar para cada pregunta y cómo hablar del tema
- [Todo el texto](${absolute('/llms-full.txt')}): guías, trámites y temas en un solo archivo

## Páginas

${pages.map((path) => `- [${PAGES[path].title}](${absolute(path)}): ${PAGES[path].description}`).join('\n')}

## Datos

- [Mapa del sitio](${absolute('/sitemap.xml')})
- [Noticias en RSS](${absolute('/feed.xml')})
`;
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } });
}

/** The address of the site is not known when it is built. */
export const dynamic = 'force-dynamic';
