import type { PagePath } from './pages';
import { absolute } from './site';

/** The page above this one, for a page that belongs to a list. */
export interface Trail {
  section: PagePath;
  label: string;
  path: string;
}
/** Where a page sits, for search engines: its section, then itself. `Heading` shows the same to the reader. */
export const trailData = ({ section, label, path }: Trail, title: string) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: label, item: absolute(section) },
    { '@type': 'ListItem', position: 2, name: title, item: absolute(path) },
  ],
});
