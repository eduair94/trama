import type { MetadataRoute } from 'next';
import { PRIVATE_PAGES } from '@/lib/share';
import { absolute } from '@/lib/site';

/**
 * Lists with filters are an endless mix of addresses: on 2026-12-25 one crawler asked for 47,000 mixes of
 * /investigacion/trabajos in two hours, seven pages a second. Crawlers get the pages of the sitemap, and of the
 * filters only one at a time; each topic of the news, each kind of /temas and each kind of treatment keeps its pages, which hold other
 * stories.
 */
const MIXES = [
  '/investigacion/trabajos?',
  '/investigacion/ia/estudios?',
  '/investigacion/ia/esquizofrenia/estudios?',
  '/investigacion/ia/resultado-positivo?',
  '/contacto?',
  '/profesionales/aportar?',
  '/trabajo?',
  '/buscar?',
  '/*?*&',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: ['/', '/noticias?tema=', '/temas?sobre=', '/tratamientos?tipo='],
      disallow: ['/api/', ...PRIVATE_PAGES, ...MIXES],
    },
    sitemap: absolute('/sitemap.xml'),
  };
}

/** Read at request time: the address and the stories are not known when the site is built. */
export const dynamic = 'force-dynamic';
