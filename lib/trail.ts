import type { PagePath } from './pages';
import { absolute, SITE } from './site';

/** The page above this one, for a page that belongs to a list. */
export interface Trail {
  section: PagePath;
  label: string;
  path: string;
}

/** What tells the site apart in the data of every page (lib/structured.ts). */
export const WEBSITE_ID = `${SITE.url}/#web`;

const LIST = 'CollectionPage';
/** What a page is, when schema.org has a word for it. */
const KINDS: Partial<Record<PagePath, string>> = {
  '/noticias': LIST,
  '/seguimiento': LIST,
  '/tratamientos': LIST,
  '/tratamientos/medicamentos': LIST,
  '/servicios': LIST,
  '/rehabilitacion': LIST,
  '/internacion': LIST,
  '/psiquiatras': LIST,
  '/adicciones': LIST,
  '/trastornos': LIST,
  '/temas': LIST,
  '/indice': LIST,
  '/beneficios': LIST,
  '/apps': LIST,
  '/recursos': LIST,
  '/investigacion': LIST,
  '/investigacion/trabajos': LIST,
  '/investigacion/ia': LIST,
  '/investigacion/ia/estudios': LIST,
  '/investigacion/ia/esquizofrenia/estudios': LIST,
  '/profesionales': LIST,
  '/profesionales/novedades': LIST,
  '/trabajo': LIST,
  '/boletin': LIST,
  '/como-trabajamos': 'AboutPage',
  '/contacto': 'ContactPage',
};

/**
 * What a page is and where it sits, for search engines: `Heading` shows the same to the reader. `path`: its canonical
 * address, with the filter when that makes it a page of its own.
 */
export const pageData = ({ path, title, trail }: { path: string; title: string; trail?: Trail }) => {
  const url = path === '/' ? SITE.url : absolute(path);
  const place = `${url}#camino`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': KINDS[path.replace(/\?.*/, '') as PagePath] ?? 'WebPage',
        '@id': url,
        url,
        name: title,
        inLanguage: 'es-UY',
        isPartOf: { '@type': 'WebSite', '@id': WEBSITE_ID, name: SITE.name, url: SITE.url },
        ...(trail && { breadcrumb: { '@id': place } }),
      },
      ...(trail
        ? [
            {
              '@type': 'BreadcrumbList',
              '@id': place,
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: trail.label, item: absolute(trail.section) },
                { '@type': 'ListItem', position: 2, name: title, item: absolute(trail.path) },
              ],
            },
          ]
        : []),
    ],
  };
};
