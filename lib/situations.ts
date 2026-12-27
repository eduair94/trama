import { SITUATIONS } from '@/content/situations';
import type { Source } from './processes';

/** Who is reading: somebody close to the person, or the person. The first one is the plain address. */
export const READERS = { cerca: 'Es alguien cercano', mi: 'Me pasa a mí' } as const;
export type Reader = keyof typeof READERS;
export const readerKeys = Object.keys(READERS) as Reader[];

/** One thing to do, or not to do. `why` is always there: a reason is remembered under pressure, an order is not. */
export interface Tip {
  title: string;
  detail?: string;
  why: string;
  sources: Source[];
}
/** What to do at one time: while it happens, in the hours after, so that it does not happen again. */
export interface Moment {
  id: string;
  title: string;
  tips: Tip[];
}
/** The guide as one of the two readers needs it. */
export interface Side {
  /** For search engines: the words that reader looks for. */
  title: string;
  heading: string;
  lead: string;
  moments: Moment[];
  avoid: Tip[];
}
/** Who can help and why that one: a phone, an entry of the directory by its `slug`, or a page of the site. */
export type Place = { why: string } & (
  { phone: string; name: string; source: Source } | { service: string } | { href: string; name: string }
);
/** Something that happens at home and cannot wait for an appointment. */
export interface Situation {
  slug: string;
  name: string;
  summary: string;
  /** What needs an emergency service now, as each reader sees it. */
  urgent: Record<Reader, string[]>;
  sides: Record<Reader, Side>;
  places: Place[];
  /** Addresses of the site that go deeper. */
  related: (readonly [href: string, name: string])[];
  /** What we looked for in Uruguay and did not find. */
  unknowns: string[];
  checkedOn: string;
}

export const situationBySlug = (slug: string) => SITUATIONS.find((situation) => situation.slug === slug);
export const readerOf = (asked: unknown): Reader => (asked === 'mi' ? 'mi' : 'cerca');
export const guidePath = ({ slug }: Pick<Situation, 'slug'>, reader: Reader = 'cerca') =>
  `/que-hacer/${slug}${reader === 'mi' ? '?para=mi' : ''}`;
/** Every page a side leans on, once each, in the order it is quoted. */
export const sourcesOf = ({ moments, avoid }: Side): Source[] => [
  ...new Map(
    [...moments.flatMap(({ tips }) => tips), ...avoid].flatMap(({ sources }) => sources).map((source) => [source.url, source]),
  ).values(),
];
/** The guides that name a page of the site as one that goes deeper. */
export const situationsAbout = (path: string) => SITUATIONS.filter(({ related }) => related.some(([href]) => href === path));
