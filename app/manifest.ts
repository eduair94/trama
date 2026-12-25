import type { MetadataRoute } from 'next';
import { PALETTE } from '@/components/symbols';
import { SITE } from '@/lib/site';

/** Lets a reader add the site to their phone. On an iPhone it is the only way to get notices. */
const manifest = (): MetadataRoute.Manifest => ({
  name: `${SITE.name}: salud mental en Uruguay`,
  short_name: SITE.name,
  description: SITE.description,
  lang: 'es-UY',
  start_url: '/',
  display: 'standalone',
  background_color: PALETTE.cream,
  theme_color: PALETTE.blue,
  icons: [
    { src: '/icons/192.png', sizes: '192x192', type: 'image/png' },
    { src: '/icons/512.png', sizes: '512x512', type: 'image/png' },
    { src: '/icons/recortable.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
  ],
});
export default manifest;
