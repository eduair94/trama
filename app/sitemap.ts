import type { MetadataRoute } from 'next';
import { BENEFITS } from '@/content/benefits';
import { CONCERNS } from '@/content/concerns';
import { placeKeys } from '@/content/practice';
import { PROCESSES } from '@/content/processes';
import { SERVICES } from '@/content/services';
import { SITUATIONS } from '@/content/situations';
import { SYNTHESES, SYNTHESES_CHECKED_ON } from '@/content/syntheses';
import { articlePath, categoryKeys, countByCategory } from '@/lib/articles';
import { all } from '@/lib/db';
import { addressOf as benefitsAt, FILTER_PAGES as BENEFIT_PAGES } from '@/lib/benefits';
import { pathOf } from '@/lib/concerns';
import { jobPath, openJobs } from '@/lib/jobs';
import { issuePath, type Edition } from '@/lib/newsletter';
import { PAGES } from '@/lib/pages';
import { placePath } from '@/lib/practice';
import { addressOf, DEPARTMENT_PAGES, hasWork, PSYCHIATRISTS, TOWN_PAGES } from '@/lib/psychiatrists';
import { addressOf as servicesAt, FILTER_PAGES } from '@/lib/services';
import { RESEARCH, tellsResults, THEME_COUNTS, themeAddress, workPath, WORKS } from '@/lib/research';
import { absolute, type Topic } from '@/lib/site';
import { guidePath, readerKeys } from '@/lib/situations';
import { synthesisPath } from '@/lib/syntheses';

export default function sitemap(): MetadataRoute.Sitemap {
  const stories = all<{ slug: string; updated_at: string }>(
    "SELECT slug, updated_at FROM stories WHERE status = 'published' ORDER BY id DESC LIMIT 40000",
  );
  const topics = all<{ topic: Topic; updated_at: string }>(
    "SELECT topic, max(updated_at) updated_at FROM stories WHERE status = 'published' GROUP BY topic",
  );
  // The moment it changed, not the day it was checked: the index of the pages reads again what has another one.
  const articles = all<{ slug: string; loaded_at: string }>(
    'SELECT slug, loaded_at FROM articles ORDER BY published_on DESC, slug LIMIT 5000',
  );
  const shelves = countByCategory();
  const issues = all<{ day: string; edition: Edition }>('SELECT day, edition FROM issues ORDER BY day DESC LIMIT 1000');
  const page = (path: string, lastModified?: string) => ({ url: absolute(path), ...(lastModified && { lastModified }) });
  return [
    ...Object.keys(PAGES).map((path) => page(path)),
    ...topics.map(({ topic, updated_at }) => page(`/noticias?tema=${topic}`, updated_at)),
    ...PROCESSES.map((process) => page(`/seguimiento/${process.slug}`, process.checkedOn)),
    ...placeKeys.map((place) => page(placePath(place), RESEARCH.checkedOn)),
    ...SYNTHESES.map((synthesis) => page(synthesisPath(synthesis), synthesis.checkedOn ?? SYNTHESES_CHECKED_ON)),
    ...THEME_COUNTS.map(({ theme }) => page(themeAddress(theme), RESEARCH.checkedOn)),
    // Without a date: a month's reading of the catalog changes few of them, and each one is told when it comes in.
    ...WORKS.filter(tellsResults).map((work) => page(workPath(work))),
    ...DEPARTMENT_PAGES.map((depto) => page(addressOf({ depto }))),
    ...TOWN_PAGES.map((town) => page(addressOf({ q: town }))),
    ...PSYCHIATRISTS.filter(hasWork).map((person) => page(`/psiquiatras/${person.slug}`)),
    ...FILTER_PAGES.map((filters) => page(servicesAt(filters))),
    ...SERVICES.map((service) => page(`/servicios/${service.slug}`, service.checkedOn)),
    ...SITUATIONS.flatMap((situation) => readerKeys.map((reader) => page(guidePath(situation, reader), situation.checkedOn))),
    ...CONCERNS.map((concern) => page(pathOf(concern), concern.checkedOn)),
    ...categoryKeys.filter((key) => shelves.has(key)).map((key) => page(`/temas?sobre=${key}`)),
    ...articles.map(({ slug, loaded_at }) => page(articlePath(slug), loaded_at)),
    ...BENEFIT_PAGES.map((filters) => page(benefitsAt(filters))),
    ...BENEFITS.map((benefit) => page(`/beneficios/${benefit.slug}`, benefit.checkedOn)),
    ...openJobs().map((job) => page(jobPath(job), job.updated_at)),
    ...issues.map(({ day, edition }) => page(issuePath(edition, day), day)),
    ...stories.map((story) => page(`/noticias/${story.slug}`, story.updated_at)),
  ];
}

/** Read at request time: the address and the stories are not known when the site is built. */
export const dynamic = 'force-dynamic';
