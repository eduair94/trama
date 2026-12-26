import type { PagePath } from './pages';
import { shareImage } from './metadata';
import type { Service } from './services';
import { absolute, SITE } from './site';

/* What the pages tell search engines about themselves (schema.org). Only what the page also shows. */

const CONTEXT = { '@context': 'https://schema.org' };
const PUBLISHER = { '@type': 'Organization', '@id': `${SITE.url}/#sitio`, name: SITE.name, url: SITE.url, logo: absolute('/icon.svg') };

export const websiteData = () => ({
  ...CONTEXT,
  '@type': 'WebSite',
  name: SITE.name,
  // For when Google finds the name too common to show it: in the order we prefer.
  alternateName: ['Trama Salud', new URL(SITE.url).host],
  url: SITE.url,
  description: SITE.description,
  inLanguage: 'es-UY',
  publisher: { ...PUBLISHER, sameAs: [SITE.repo] },
});

export const articleData = (article: {
  type?: 'NewsArticle' | 'Article';
  path: string;
  title: string;
  summary: string;
  published: string;
  modified: string;
  sources: string[];
}) => ({
  ...CONTEXT,
  '@type': article.type ?? 'NewsArticle',
  headline: article.title,
  description: article.summary,
  datePublished: article.published,
  dateModified: article.modified,
  inLanguage: 'es-UY',
  mainEntityOfPage: absolute(article.path),
  image: shareImage(article.path),
  author: PUBLISHER,
  publisher: PUBLISHER,
  isBasedOn: article.sources,
});

/** The figures belong to whoever published them: Trama only puts them in one file. */
export const datasetData = (set: {
  path: PagePath;
  file: string;
  name: string;
  description: string;
  from: number;
  to: number;
  creator: string;
  source: string;
}) => ({
  ...CONTEXT,
  '@type': 'Dataset',
  name: set.name,
  description: set.description,
  url: absolute(set.path),
  inLanguage: 'es-UY',
  isAccessibleForFree: true,
  creator: { '@type': 'GovernmentOrganization', name: set.creator },
  publisher: PUBLISHER,
  isBasedOn: set.source,
  temporalCoverage: `${set.from}/${set.to}`,
  spatialCoverage: 'Uruguay',
  distribution: { '@type': 'DataDownload', encodingFormat: 'text/csv', contentUrl: absolute(set.file) },
});

/** What a service says about itself. The type stays general: only its pages say what each one is licensed for. */
export const serviceData = (service: Service) => {
  const phone = service.phones.find((own) => !own.other);
  return {
    ...CONTEXT,
    '@type': 'Organization',
    name: service.name,
    description: service.summary,
    ...(service.site && { url: service.site }),
    ...(phone && { telephone: phone.number }),
    ...(service.mail && { email: service.mail }),
    mainEntityOfPage: absolute(`/servicios/${service.slug}`),
    location: service.places.map((place) => ({
      '@type': 'Place',
      ...(place.name && { name: place.name }),
      address: {
        '@type': 'PostalAddress',
        ...(place.address && { streetAddress: place.address }),
        ...(place.city && { addressLocality: place.city }),
        addressRegion: place.department,
        addressCountry: 'UY',
      },
    })),
  };
};
