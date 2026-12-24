import { absolute, SITE, TOPICS } from '@/lib/site';
import { findStories } from '@/lib/stories';
import { escape } from '@/pipeline/newsletter';

export function GET() {
  const items = findStories({ size: 50 }).stories.map(
    (story) =>
      `<item><title>${escape(story.title)}</title><link>${absolute(`/noticias/${story.slug}`)}</link><guid>${absolute(`/noticias/${story.slug}`)}</guid><category>${TOPICS[story.topic].label}</category><pubDate>${new Date(`${story.happened_on}T12:00:00-03:00`).toUTCString()}</pubDate><description>${escape(story.summary)}</description></item>`,
  );
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>${SITE.name}</title><link>${SITE.url}</link><atom:link href="${absolute('/feed.xml')}" rel="self" type="application/rss+xml"/><description>${escape(SITE.description)}</description><language>es-UY</language>${items.join('')}</channel></rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8', 'Cache-Control': 'public, max-age=600' } });
}
