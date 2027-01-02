import type { PagePath } from './pages';
import { shareImage } from './metadata';
import { jobPath, lastDay, type Job } from './jobs';
import { placesOf, workPath, type Work } from './research';
import { PATTERN_FILES, PATTERNS_TOOL } from './schizophrenia-studies';
import type { Service } from './services';
import { absolute, SITE } from './site';
import { WEBSITE_ID } from './trail';

/* What the pages tell search engines about themselves (schema.org). Only what the page also shows. What a page is and where it sits: `pageData`. */

const CONTEXT = { '@context': 'https://schema.org' };
const PUBLISHER = {
  '@type': 'Organization',
  '@id': `${SITE.url}/#sitio`,
  name: SITE.name,
  url: SITE.url,
  logo: { '@type': 'ImageObject', url: absolute('/icons/512.png'), width: 512, height: 512 },
};

export const websiteData = () => ({
  ...CONTEXT,
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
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
  isAccessibleForFree: true,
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
  creator: { '@type': 'Organization', name: set.creator },
  publisher: PUBLISHER,
  isBasedOn: set.source,
  temporalCoverage: `${set.from}/${set.to}`,
  spatialCoverage: 'Uruguay',
  distribution: { '@type': 'DataDownload', encodingFormat: 'text/csv', contentUrl: absolute(set.file) },
});

interface Listed {
  description: string;
  from: number;
  to: number;
  modified: string;
}
/** A list of works. Each one belongs to its authors: what is ours is the list and its order. */
const listData = (name: string, path: PagePath, file: string, place: string, set: Listed) => ({
  ...CONTEXT,
  '@type': 'Dataset',
  name,
  description: set.description,
  url: absolute(path),
  inLanguage: 'es-UY',
  isAccessibleForFree: true,
  license: SITE.license,
  creator: PUBLISHER,
  dateModified: set.modified,
  temporalCoverage: `${set.from}/${set.to}`,
  spatialCoverage: place,
  distribution: { '@type': 'DataDownload', encodingFormat: 'text/csv', contentUrl: absolute(file) },
});
export const catalogueData = (set: Listed) =>
  listData('Catálogo de investigación en salud mental en Uruguay', '/investigacion', '/investigacion/trabajos.csv', 'Uruguay', set);
/** The map of AI that looks at people and of augmented reality (`lib/ai-studies.ts`). */
export const studiesData = (set: Listed) =>
  listData('IA que mira y realidad aumentada en salud mental', '/investigacion/ia/mapa', '/investigacion/ia/estudios.csv', 'Mundo', set);

/** The catalogue of schizophrenia, cameras, voice and AI. Whoever looks for it does so in English too. */
export const patternsData = (set: Listed) => ({
  ...listData(
    'Esquizofrenia, cámaras, voz e inteligencia artificial: catálogo de estudios',
    '/investigacion/ia/esquizofrenia',
    PATTERN_FILES.csv,
    'Mundo',
    set,
  ),
  alternateName: 'Schizophrenia detection from video, voice and language with artificial intelligence: catalogue of studies',
  keywords: [
    'schizophrenia detection',
    'psychosis',
    'computer vision',
    'facial expression analysis',
    'eye tracking',
    'speech analysis',
    'natural language processing',
    'machine learning',
    'digital phenotyping',
    'esquizofrenia',
    'inteligencia artificial',
    'tesis',
  ],
  distribution: [
    ['text/csv', PATTERN_FILES.csv],
    ['application/x-bibtex', PATTERN_FILES.bib],
    ['application/x-research-info-systems', PATTERN_FILES.ris],
    ['application/json', `/api/v1/${PATTERNS_TOOL.path}`],
  ].map(([encodingFormat, file]) => ({ '@type': 'DataDownload', encodingFormat, contentUrl: absolute(file!) })),
});

/** The page of a work: ours is what it says about it, and the work belongs to whoever signs it. */
export const workData = (work: Work) => ({
  ...CONTEXT,
  '@type': 'WebPage',
  '@id': absolute(workPath(work)),
  publisher: PUBLISHER,
  mainEntity: {
    '@type': work.format === 'articulo' ? 'ScholarlyArticle' : 'CreativeWork',
    name: work.title,
    url: work.url,
    sameAs: placesOf(work).map(({ href }) => href),
    datePublished: String(work.year),
    inLanguage: work.lang ?? 'es',
    author: work.authors.map((name) => ({ '@type': 'Person', name })),
    ...(work.where && { publisher: { '@type': 'Organization', name: work.where } }),
  },
});

/** Only for what an institution sent us: a call of somebody else has its own page, and it is the one to index. */
export const jobData = (job: Job) => ({
  ...CONTEXT,
  '@type': 'JobPosting',
  title: job.title,
  description: `${job.summary}\n\n${job.apply}`,
  datePosted: job.published_on,
  validThrough: lastDay(job),
  hiringOrganization: { '@type': 'Organization', name: job.employer, sameAs: job.url },
  ...(job.departments.length
    ? {
        jobLocation: job.departments.map((name) => ({
          '@type': 'Place',
          address: { '@type': 'PostalAddress', addressRegion: name, addressCountry: 'UY' },
        })),
      }
    : { jobLocationType: 'TELECOMMUTE', applicantLocationRequirements: { '@type': 'Country', name: 'UY' } }),
  url: absolute(jobPath(job)),
});

/** What a program can ask. */
export const apiData = (description: string) => ({
  ...CONTEXT,
  '@type': 'WebAPI',
  name: 'API de Trama',
  description,
  url: absolute('/desarrolladores'),
  documentation: absolute('/api/openapi.json'),
  inLanguage: 'es-UY',
  isAccessibleForFree: true,
  provider: PUBLISHER,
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
