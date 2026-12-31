import { SIGNED } from '@/content/signed';
import { PSYCHIATRISTS, type Psychiatrist } from './psychiatrists';
import { WORKS, type Work } from './research';
import { plain } from './text';

/*
 * Which works of the catalog a psychiatrist of the directory signed, from `content/signed.ts`. Whoever leaves the directory
 * leaves these links too.
 */

const wordsOf = (name: string) =>
  plain(name)
    .split(/[^a-z]+/)
    .filter((word) => word && !/^(?:de|del|la|las|los|y|da|do|di|dra?|prof)$/.test(word));
/** Whether a signature can be of the person of the register: its words are there, in that order, with a surname at the end. */
export function canBe(signature: string, register: string) {
  const [signed, full] = [wordsOf(signature), wordsOf(register)];
  if (signed.length < 2 || signed[0]!.length < 2 || !full.slice(0, -2).includes(signed[0]!)) return false;
  let from = 0;
  for (const word of signed) {
    const at = full.findIndex((one, index) => index >= from && (word.length === 1 ? one.startsWith(word) : one === word));
    if (at < 0) return false;
    from = at + 1;
  }
  // The last surname alone is not how anybody signs.
  const [first, second] = full.slice(-2);
  return signed.at(-1) === first || (signed.at(-1) === second && signed.at(-2) === first);
}
/** The only person of the register whose name fits a signature; nobody when two do. */
export function onlyOne(signature: string) {
  const fitting = PSYCHIATRISTS.filter(({ register }) => canBe(signature, register));
  return fitting.length === 1 ? fitting[0] : undefined;
}

const PEOPLE = new Map(PSYCHIATRISTS.map((person) => [person.slug, person]));
const SIGNERS = new Map<string, Map<string, Psychiatrist>>();
for (const [slug, works] of Object.entries(SIGNED)) {
  const person = PEOPLE.get(slug);
  if (!person) continue;
  for (const [id, [name]] of Object.entries(works)) SIGNERS.set(id, (SIGNERS.get(id) ?? new Map()).set(name, person));
}
/** The page of whoever signs a work with this name, when we know who it is. */
export const pageOf = ({ id }: Work, name: string) => {
  const person = SIGNERS.get(id)?.get(name);
  return person && `/psiquiatras/${person.slug}`;
};
/** The works of the catalog that a person of the directory signed, the newest first. */
export const signedWorks = ({ slug }: Psychiatrist) =>
  WORKS.filter(({ id }) => Object.hasOwn(SIGNED[slug] ?? {}, id)).sort((a, b) => b.year - a.year);
/** Names of a work that may be of the directory and that nobody looked up, for whoever reviews the catalog. */
export const toLookUp = (work: Work) => work.authors.filter((name) => !pageOf(work, name) && onlyOne(name));
