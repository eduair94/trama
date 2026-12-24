import type { MetadataRoute } from 'next';
import { PROCESSES } from '@/content/processes';
import { all } from '@/lib/db';
import { DIRECTORY, PSYCHIATRISTS } from '@/lib/psychiatrists';
import { absolute } from '@/lib/site';

const PAGES = [
  '/',
  '/noticias',
  '/tratamientos',
  '/seguimiento',
  '/ayuda',
  '/psiquiatras',
  '/datos',
  '/profesionales',
  '/boletin',
  '/como-trabajamos',
  '/correcciones',
  '/contacto',
  '/privacidad',
  '/accesibilidad',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const stories = all<{ slug: string; updated_at: string }>(
    "SELECT slug, updated_at FROM stories WHERE status = 'published' ORDER BY id DESC LIMIT 40000",
  );
  return [
    ...PAGES.map((path) => ({ url: absolute(path) })),
    ...PROCESSES.map((process) => ({ url: absolute(`/seguimiento/${process.slug}`), lastModified: process.checkedOn })),
    ...PSYCHIATRISTS.map((person) => ({ url: absolute(`/psiquiatras/${person.slug}`), lastModified: DIRECTORY.checkedOn })),
    ...stories.map((story) => ({ url: absolute(`/noticias/${story.slug}`), lastModified: story.updated_at })),
  ];
}

/** Read at request time: the address and the stories are not known when the site is built. */
export const dynamic = 'force-dynamic';
