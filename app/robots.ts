import type { MetadataRoute } from 'next';
import { absolute } from '@/lib/site';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/api/', '/revision', '/boletin/confirmar', '/boletin/baja'] },
    sitemap: absolute('/sitemap.xml'),
  };
}

/** Read at request time: the address and the stories are not known when the site is built. */
export const dynamic = 'force-dynamic';
