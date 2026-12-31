import { createHash } from 'node:crypto';
import type { SymbolName } from '@/components/symbols';
import { PLACES } from '@/content/practice';
import { PROCESSES } from '@/content/processes';
import { FORMATS, THEMES } from '@/content/research-vocabulary';
import { longDate, shortDate, today } from './dates';
import { EDITIONS, issueOf } from './newsletter';
import { pageInfo, type Tone } from './pages';
import { articleBySlug, labelOf } from './articles';
import { AREAS, benefitBySlug, whereOf as whereGiven } from './benefits';
import { concernAt, SECTIONS, type SectionKey } from './concerns';
import { jobBySlug, placeOf } from './jobs';
import { isPlace } from './practice';
import { deadlines } from './processes';
import { KINDS, serviceBySlug, whereOf } from './services';
import { isDelicateTheme, isTheme, workBySlug } from './research';
import { TOPICS } from './site';
import { situationBySlug } from './situations';
import { movedTo, storyBySlug } from './stories';
import { needsHelpFirst, synthesisById } from './syntheses';
import { clip } from './text';

/** What the share image of a page says. */
export interface Card {
  /** What kind of page it is, when the title does not say it. */
  kicker?: string;
  title: string;
  /** Only facts that stay true: whoever shares the link keeps the image for months. */
  note?: string;
  tone: Tone;
  symbol: SymbolName;
  sensitive?: boolean;
}

/** Raise it when the drawing changes, so the networks ask for the images again. */
const DRAWING = 1;
export const CARD_SIZE = { width: 1200, height: 630 };

const story = (slug: string): Card | undefined => {
  // A story joined to another one keeps showing the image wherever its old address was shared.
  const found = storyBySlug(slug) ?? storyBySlug(movedTo(slug) ?? '');
  return (
    found && {
      kicker: TOPICS[found.topic].label,
      title: found.title,
      note: longDate(found.happened_on),
      tone: 'blue',
      symbol: TOPICS[found.topic].symbol,
      sensitive: isDelicate(found.sensitive),
    }
  );
};

const commitment = (slug: string): Card | undefined => {
  const process = PROCESSES.find((candidate) => candidate.slug === slug);
  if (!process) return undefined;
  const next = deadlines([process], today()).find((entry) => entry.status !== 'late');
  return {
    kicker: 'Seguimiento',
    title: process.title,
    // Always with what is due: a date alone under "Cierre del Vilardebó" would read as the day it closes.
    note: next && `${shortDate(next.milestone.date)}${next.milestone.estimated ? ' (estimada)' : ''}: ${clip(next.milestone.title, 90)}`,
    tone: 'red',
    symbol: process.symbol,
    sensitive: process.sensitive,
  };
};

const theme = (key: string): Card | undefined =>
  isTheme(key)
    ? {
        kicker: 'Investigación en Uruguay',
        title: THEMES[key].label,
        note: THEMES[key].covers,
        tone: 'black',
        symbol: 'libro',
        sensitive: isDelicateTheme(key),
      }
    : undefined;

const place = (key: string): Card | undefined =>
  isPlace(key)
    ? { kicker: 'Investigación en Uruguay', title: PLACES[key].title, tone: 'black', symbol: PLACES[key].symbol, sensitive: true }
    : undefined;

const synthesis = (id: string): Card | undefined => {
  const found = synthesisById(id);
  return (
    found && {
      kicker: 'Investigación en Uruguay',
      title: found.title,
      note: 'Lo que dicen juntos varios trabajos, con sus límites',
      tone: 'black',
      symbol: 'libro',
      sensitive: needsHelpFirst(found),
    }
  );
};

const work = (slug: string): Card | undefined => {
  const found = workBySlug(slug);
  return (
    found && {
      kicker: 'Investigación en Uruguay',
      title: clip(found.title, 150),
      note: `${FORMATS[found.format]}, ${found.year}`,
      tone: 'black',
      symbol: 'libro',
      sensitive: found.themes.some(isDelicateTheme),
    }
  );
};

const issue = (day: string, edition: string): Card | undefined => {
  const found = issueOf(day, edition === 'profesional' ? 'profesional' : 'general');
  return (
    found && {
      kicker: `Boletín. ${EDITIONS[found.edition]}`,
      title: found.subject,
      note: longDate(found.day),
      tone: 'blue',
      symbol: 'carta',
      // Its subject is the title of any story of the week, and the page of an issue always shows the help box.
      sensitive: true,
    }
  );
};

const service = (slug: string): Card | undefined => {
  const found = serviceBySlug(slug);
  return (
    found && { kicker: KINDS[found.kind].label, title: found.name, note: whereOf(found), tone: 'blue', symbol: 'casa', sensitive: true }
  );
};

const concern = (section: SectionKey, slug: string): Card | undefined => {
  const found = concernAt(section, slug);
  return (
    found && {
      kicker: SECTIONS[section].label,
      title: found.name,
      note: 'Por dónde empezar, dónde atenderse y qué grupos hay en Uruguay',
      tone: 'blue',
      symbol: 'persona',
      sensitive: true,
    }
  );
};

const situation = (slug: string): Card | undefined => {
  const found = situationBySlug(slug);
  return (
    found && {
      kicker: 'Qué hacer',
      title: found.name,
      note: 'Paso a paso, para vos o para alguien cercano',
      tone: 'blue',
      symbol: 'persona',
      sensitive: true,
    }
  );
};

const benefit = (slug: string): Card | undefined => {
  const found = benefitBySlug(slug);
  return found && { kicker: `Beneficios. ${AREAS[found.area]}`, title: found.name, note: whereGiven(found), tone: 'blue', symbol: 'ley' };
};

const article = (slug: string): Card | undefined => {
  const found = articleBySlug(slug);
  return (
    found && {
      kicker: labelOf(found.category),
      title: found.heading,
      tone: 'blue',
      symbol: 'libro',
      sensitive: found.sensitive,
    }
  );
};

/** Without the day it closes: whoever shares it keeps the image, and an offer can get more time. */
const job = (slug: string): Card | undefined => {
  const found = jobBySlug(slug);
  return (
    found && {
      kicker: 'Trabajo en salud mental',
      title: clip(found.title, 110),
      note: clip(`${found.employer}. ${placeOf(found)}`, 110),
      tone: 'blue',
      symbol: 'persona',
    }
  );
};

/** Subjects that never travel without the help line. */
export const isDelicate = (subjects: string[]) => subjects.includes('suicidio') || subjects.includes('violencia');

/** What Rambla can write. For anything else `next/og` asks another company for a font in the middle of the drawing. */
const DRAWABLE = /[\x20-\x7e\u00a0-\u00ffŒœŠšŽžŸ–—‘’‚“”„†‡•…‰‹›€™−]/;
const WRITTEN: Record<string, string> = { '\u2010': '-', '\u2011': '-', '≥': '>=', '≤': '<=', α: 'alfa', β: 'beta', γ: 'gamma' };
const inOurLetters = (letter: string) =>
  DRAWABLE.test(letter) ? letter : (WRITTEN[letter] ?? [...letter.normalize('NFKD')].filter((part) => DRAWABLE.test(part)).join(''));
export const drawable = (text: string) => [...text.normalize('NFC')].map(inOurLetters).join('').replace(/ {2,}/g, ' ').trim();

/** The card of an address, or nothing when that page does not exist. Never takes words from the visitor. */
export function cardOf(path: string): Card | undefined {
  const card = wordsOf(path);
  return card && { ...card, title: drawable(card.title), note: card.note && drawable(card.note) };
}

function wordsOf(path: string): Card | undefined {
  const page = pageInfo(path);
  if (page) return { title: page.headline, tone: page.tone, symbol: page.symbol, sensitive: page.sensitive };
  const [, section, slug = '', edition = ''] = path.split('/');
  if (section === 'investigacion' && slug === 'temas') return theme(edition);
  if (section === 'investigacion' && slug === 'en-la-practica') return place(edition);
  if (section === 'investigacion' && slug === 'que-se-sabe') return synthesis(edition);
  if (section === 'investigacion' && slug === 'trabajos') return work(edition);
  if (section === 'noticias' && !edition) return story(slug);
  if (section === 'seguimiento' && !edition) return commitment(slug);
  if (section === 'servicios' && !edition) return service(slug);
  if ((section === 'adicciones' || section === 'trastornos') && !edition) return concern(section, slug);
  if (section === 'que-hacer' && !edition) return situation(slug);
  if (section === 'temas' && !edition) return article(slug);
  if (section === 'beneficios' && !edition) return benefit(slug);
  if (section === 'trabajo' && !edition) return job(slug);
  if (section === 'boletin') return issue(slug, edition);
  return undefined;
}

const HOME = 'inicio';
export const cardPath = (file: string[]) => {
  const path = file.join('/').replace(/\.png$/, '');
  return path === HOME ? '/' : `/${path}`;
};
/** Changes with the words of the card: the networks and the cache then see a new image. */
export const cardVersion = (card: Card) =>
  createHash('sha256')
    .update(JSON.stringify([DRAWING, card]))
    .digest('hex')
    .slice(0, 10);
export const cardAddress = (path: string, card: Card) => `/og${path === '/' ? `/${HOME}` : path}.png?v=${cardVersion(card)}`;
