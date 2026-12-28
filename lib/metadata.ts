import type { Metadata } from 'next';
import { cardAddress, cardOf, CARD_SIZE, type Card } from './cards';
import { PAGES, pageInfo, type PagePath } from './pages';
import { absolute, SITE, TITLE_ROOM } from './site';

interface Options {
  /** What the address asks for when it differs from the page's own: a filter or a page number. */
  canonical?: string;
  title?: string;
  description?: string;
  /** Path of the page whose share image it uses; its own by default. */
  card?: string;
  /** False keeps it out of search engines: an endless mix of filters, or a step of a form. */
  index?: boolean;
  article?: { published: string; modified: string };
}

/** A title that fills a search result goes without the name of the site, which would only cut it. */
const fits = (title: string) => `${title} | ${SITE.name}`.length <= TITLE_ROOM;

const image = (path: string, card: Card) => ({
  url: cardAddress(path, card),
  ...CARD_SIZE,
  type: 'image/png',
  alt: [card.title, card.note].filter(Boolean).join('. '),
});

/** The address of a page's share image, for structured data. */
export const shareImage = (path: string) => absolute(cardAddress(path, cardOf(path)!));

/**
 * Everything the head of a page says. Next.js joins these objects one level deep, so a page that set only a part of
 * `openGraph` or `alternates` would lose the site name, the feed or the image: this always writes them whole.
 */
export function pageMetadata(
  path: string,
  {
    canonical = path,
    title = pageInfo(path)?.title,
    description = pageInfo(path)?.description,
    card = path,
    index = true,
    article,
  }: Options = {},
): Metadata {
  const shown = cardOf(card) ? card : '/';
  const images = [image(shown, cardOf(shown)!)];
  const words = { title: title!, description };
  return {
    title: path === '/' || !fits(title!) ? { absolute: title! } : title,
    description,
    alternates: { canonical, types: { 'application/rss+xml': '/feed.xml' } },
    openGraph: {
      ...words,
      url: canonical,
      siteName: SITE.name,
      locale: 'es_UY',
      images,
      ...(article ? { type: 'article', publishedTime: article.published, modifiedTime: article.modified } : { type: 'website' }),
    },
    twitter: { card: 'summary_large_image', ...words, images },
    // Large previews are off unless a page allows them.
    robots: index ? { index: true, follow: true, 'max-image-preview': 'large' } : { index: false },
  };
}

/** For what has no words of its own to share: a page that is not there, the step of a form. The site is what they show. */
export const siteCard = (): Metadata => {
  const { openGraph, twitter } = pageMetadata('/');
  return { openGraph: { ...openGraph, url: undefined }, twitter };
};

/** For pages with a fixed address, whose words are in `lib/pages.ts`. */
export const staticMetadata = (path: PagePath): Metadata => pageMetadata(path);
