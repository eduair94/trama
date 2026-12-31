import { describe, expect, test } from 'vitest';
import { SIGNED } from '@/content/signed';
import { canBe, onlyOne, pageOf, signedWorks } from '@/lib/authors';
import { PSYCHIATRISTS } from '@/lib/psychiatrists';
import { WORKS } from '@/lib/research';
import { plain } from '@/lib/text';
import { toLookUpIn } from '@/pipeline/research';

const byId = new Map(WORKS.map((work) => [work.id, work]));
const listed = Object.entries(SIGNED).flatMap(([slug, works]) =>
  Object.entries(works).map(([id, [name, says]]) => ({ slug, id, name, says, person: PSYCHIATRISTS.find((one) => one.slug === slug) })),
);

describe('the works that a psychiatrist signed', () => {
  test('a signature fits a name of the register with its words in order and a surname at the end', () => {
    const register = 'TAMARA DIAZ SANZ FERNANDEZ';
    for (const name of ['Tamara Díaz-Sanz', 'Tamara Diaz Sanz', 'Tamara Díaz Sanz Fernández'])
      expect(canBe(name, register), name).toBe(true);
    for (const name of ['Tamara Fernández', 'Tamara', 'T. Díaz Sanz', 'Tamara Sanz Díaz', 'Marta Díaz Sanz'])
      expect(canBe(name, register), name).toBe(false);
    expect(canBe('Alcira Frontini', 'MARIA ALCIRA FRONTINI LUVIZIO')).toBe(true);
    expect(canBe('Juan P. Irigoyen', 'JUAN PEDRO IRIGOYEN TELLECHEA')).toBe(true);
  });
  test('each one is signed with that name, by the only person it fits', () => {
    for (const { id, name, slug, person } of listed) {
      // The catalog loses a work, or the register a person: the entry goes nowhere, and the monthly issue names it.
      expect(byId.get(id)?.authors, `${id}, ${slug}`).toContain(name);
      if (person) expect(onlyOne(name)?.slug, name).toBe(slug);
    }
  });
  test('the document says so, or a longer signature that another work proves', () => {
    for (const { slug, id, name, says } of listed) {
      if (says) expect(plain(says), `${slug} ${id}`).toMatch(/p(?:siq|isq)uiatr/);
      else {
        expect(name.split(/[ -]/).length, `${slug} ${id}`).toBeGreaterThan(2);
        expect(Object.values(SIGNED[slug]!).some(([, other]) => other)).toBe(true);
      }
      expect(says).not.toMatch(/@/);
    }
  });
  test('the page of the work and the one of the person lead to each other', () => {
    for (const { id, name, person } of listed) {
      if (!person) continue;
      expect(pageOf(byId.get(id)!, name)).toBe(`/psiquiatras/${person.slug}`);
      expect(signedWorks(person)).toContain(byId.get(id));
    }
    expect(pageOf(WORKS[0]!, 'Nadie Que Exista')).toBeUndefined();
  });
  test('the job tells the signatures of the new works that somebody has to look up', () => {
    const work = { ...WORKS[0]!, id: 'nuevo:1', authors: ['Tamara Díaz-Sanz', 'Nadie Que Exista'] };
    expect(toLookUpIn(WORKS, [...WORKS, work])).toEqual([expect.stringMatching(/^FIRMA Tamara Díaz-Sanz: .*nuevo:1/)]);
  });
});
