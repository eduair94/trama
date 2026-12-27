import { describe, expect, test } from 'vitest';
import { TOOLS } from '@/content/accessibility';
import { CONCERNS } from '@/content/concerns';
import { SITUATIONS } from '@/content/situations';
import { cardOf } from '@/lib/cards';
import { pathOf, waysInto } from '@/lib/concerns';
import { isMissing } from '@/lib/missing';
import { pageInfo } from '@/lib/pages';
import { serviceBySlug } from '@/lib/services';
import { guidePath, readerKeys, readerOf, situationsAbout, sourcesOf } from '@/lib/situations';
import { DIALLABLE, linked, unique, wellWritten } from './support';

/** A place of the site: a page with a fixed address, or one of a list that has it. */
const exists = (href: string) => {
  const path = href.replace(/[?#].*/, '');
  return Boolean(pageInfo(path)) || (cardOf(path) !== undefined && !isMissing(path));
};

describe('what to do in a crisis', () => {
  test('addresses are unique', () => unique(SITUATIONS.map(({ slug }) => slug)));

  describe.each(SITUATIONS.map((situation) => [situation.slug, situation] as const))('%s', (slug, situation) => {
    test('it says what is urgent, where to go and why there', () => {
      expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
      expect(situation.checkedOn).toMatch(/^\d{4}-\d\d-\d\d$/);
      for (const place of situation.places) {
        expect(place.why.trim()).not.toBe('');
        if ('phone' in place) expect(place.phone).toMatch(DIALLABLE);
        // A name written wrong would quietly take the place off the page.
        else if ('service' in place) expect(serviceBySlug(place.service), place.service).toBeDefined();
        else expect(exists(place.href), place.href).toBe(true);
      }
      // Somebody who can answer now, before any page.
      expect('phone' in situation.places[0]!).toBe(true);
      unique(situation.related.map(([href]) => href));
      for (const [href] of situation.related) expect(exists(href), href).toBe(true);
      // Shared by message, it never travels without the help line.
      expect(cardOf(guidePath(situation))?.sensitive).toBe(true);
    });

    test.each(readerKeys)('for "%s", every step gives its reason and its source', (reader) => {
      const { title, heading, lead, moments, avoid } = situation.sides[reader];
      const urgent = situation.urgent[reader];
      expect(urgent.length).toBeGreaterThan(0);
      expect(title.length).toBeLessThanOrEqual(60);
      unique([...moments.map(({ id }) => id), 'evitar', 'lugares', 'falta', 'fuentes']);
      const tips = [...moments.flatMap((moment) => moment.tips), ...avoid];
      for (const moment of moments) unique(moment.tips.map((tip) => tip.title));
      expect(avoid.length).toBeGreaterThan(0);
      for (const tip of tips) {
        expect(tip.why.trim(), tip.title).not.toBe('');
        expect(tip.sources.length, tip.title).toBeGreaterThan(0);
      }
      linked(sourcesOf(situation.sides[reader]).map(({ url }) => url));
      // All together, as a reader meets them: a page that names suicide has stricter words.
      wellWritten([
        ...[situation.name, situation.summary, title, heading, lead, ...urgent, ...situation.unknowns],
        ...moments.map((moment) => moment.title),
        ...tips.flatMap((tip) => [tip.title, tip.detail ?? 'ok', tip.why]),
        ...situation.places.flatMap((place) => [place.why, 'name' in place ? place.name : 'ok']),
      ]);
    });
  });

  test('an address that asks for nobody in particular is for whoever is close', () => {
    expect([undefined, 'mi', 'cerca', 'otro'].map(readerOf)).toEqual(['cerca', 'mi', 'cerca', 'cerca']);
    expect(readerKeys.map((reader) => guidePath({ slug: 'x' }, reader))).toEqual(['/que-hacer/x', '/que-hacer/x?para=mi']);
  });
  test('a page finds the guides that lead to it', () => {
    expect(situationsAbout('/trastornos/esquizofrenia-y-psicosis').map(({ slug }) => slug)).toContain('oye-voces');
    expect(situationsAbout('/trastornos/no-existe')).toEqual([]);
  });
  test('both readers have where to begin in every addiction and disorder', () => {
    for (const concern of CONCERNS) {
      const { cerca, mi } = waysInto(concern);
      if (concern.shelf === 'familia') expect([cerca, mi]).toEqual([pathOf(concern), undefined]);
      else {
        expect(mi, concern.slug).toBe(`${pathOf(concern)}#empezar`);
        expect(cerca, concern.slug).toBeDefined();
        expect(exists(cerca!), cerca).toBe(true);
        if (cerca!.endsWith('#acompanar')) expect(concern.near?.length, concern.slug).toBeGreaterThan(0);
      }
    }
  });
});

test('every accessibility tool says what it does and links to who makes it', () => {
  const tools = TOOLS.flatMap((group) => group.tools);
  unique(tools.map(({ name }) => name));
  linked(tools.map(({ source }) => source.url));
  wellWritten(tools.flatMap(({ name, detail }) => [name, detail]));
});
