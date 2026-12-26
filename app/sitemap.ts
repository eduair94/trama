import type { MetadataRoute } from 'next';
import { BENEFITS } from '@/content/benefits';
import { CONCERNS } from '@/content/concerns';
import { PROCESSES } from '@/content/processes';
import { SERVICES } from '@/content/services';
import { all } from '@/lib/db';
import { addressOf as benefitsAt, FILTER_PAGES as BENEFIT_PAGES } from '@/lib/benefits';
import { pathOf } from '@/lib/concerns';
import { issuePath, type Edition } from '@/lib/newsletter';
import { PAGES } from '@/lib/pages';
import { addressOf, DEPARTMENT_PAGES, hasWork, PSYCHIATRISTS } from '@/lib/psychiatrists';
import { addressOf as servicesAt, FILTER_PAGES } from '@/lib/services';
import { RESEARCH, THEME_COUNTS, themeAddress } from '@/lib/research';
import { assistantReady } from '@/lib/settings';
import { absolute, type Topic } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const stories = all<{ slug: string; updated_at: string }>(
    "SELECT slug, updated_at FROM stories WHERE status = 'published' ORDER BY id DESC LIMIT 40000",
  );
  const topics = all<{ topic: Topic; updated_at: string }>(
    "SELECT topic, max(updated_at) updated_at FROM stories WHERE status = 'published' GROUP BY topic",
  );
  const issues = all<{ day: string; edition: Edition }>('SELECT day, edition FROM issues ORDER BY day DESC LIMIT 1000');
  const page = (path: string, lastModified?: string) => ({ url: absolute(path), ...(lastModified && { lastModified }) });
  return [
    ...Object.keys(PAGES)
      .filter((path) => path !== '/asistente' || assistantReady())
      .map((path) => page(path)),
    ...topics.map(({ topic, updated_at }) => page(`/noticias?tema=${topic}`, updated_at)),
    ...PROCESSES.map((process) => page(`/seguimiento/${process.slug}`, process.checkedOn)),
    ...THEME_COUNTS.map(({ theme }) => page(themeAddress(theme), RESEARCH.checkedOn)),
    ...DEPARTMENT_PAGES.map((depto) => page(addressOf({ depto }))),
    ...PSYCHIATRISTS.filter(hasWork).map((person) => page(`/psiquiatras/${person.slug}`)),
    ...FILTER_PAGES.map((filters) => page(servicesAt(filters))),
    ...SERVICES.map((service) => page(`/servicios/${service.slug}`, service.checkedOn)),
    ...CONCERNS.map((concern) => page(pathOf(concern), concern.checkedOn)),
    ...BENEFIT_PAGES.map((filters) => page(benefitsAt(filters))),
    ...BENEFITS.map((benefit) => page(`/beneficios/${benefit.slug}`, benefit.checkedOn)),
    ...issues.map(({ day, edition }) => page(issuePath(edition, day), day)),
    ...stories.map((story) => page(`/noticias/${story.slug}`, story.updated_at)),
  ];
}

/** Read at request time: the address and the stories are not known when the site is built. */
export const dynamic = 'force-dynamic';
