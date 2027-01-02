/** Lower case, no accents, straight quotes, single spaces: for comparing texts, never for showing them. */
export function plain(text: string) {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[“”«»„"']|[‘’]/g, '')
    .replace(/[\u2010-\u2015]/g, '-')
    .replace(/\s+/g, ' ')
    .trim();
}
/** A title without what one catalog writes and another does not: accents, signs, spaces. */
export const titleKey = (title: string) => plain(title).replace(/[^a-z0-9]+/g, '');

export function slugify(text: string, max = 70) {
  const words = plain(text)
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .split(' ');
  let slug = '';
  for (const word of words) {
    if (slug.length + word.length + 1 > max) break;
    slug += (slug && '-') + word;
  }
  return slug || 'nota';
}

export const clip = (text: string, max: number) => (text.length <= max ? text : `${text.slice(0, text.lastIndexOf(' ', max - 1))}…`);

/** The value of a JSON column that holds a list of strings. */
export const list = (json: string): string[] => JSON.parse(json) as string[];

export const plural = (count: number, one: string, many: string) => `${count} ${count === 1 ? one : many}`;

/** 21.8 as "21,80" (or "21,8" with one digit) and 5704 as "5.704", whatever locale data the server has. */
export const decimal = (value: number, digits = 2) => value.toFixed(digits).replace('.', ',');
export const thousands = (value: number) => String(value).replace(/\B(?=(\d{3})+$)/g, '.');

/** The language of a title or a quote, by its short words: what the catalog `said` when it has none of them. */
export function languageOf(text: string, said = 'es') {
  // In Spanish "y" turns into "e" before the sound of an i.
  const words = plain(text)
    .replace(/\be (?=h?i)/g, '')
    .split(/[^a-z]+/);
  const count = (list: RegExp) => words.filter((word) => list.test(word)).length;
  const [es, en, pt] = [
    count(/^(?:el|la|los|las|del|en|y|una|un|con|para|por|al|su)$/),
    count(/^(?:the|of|and|in|for|with|an|on|from|to|by|among)$/),
    count(/^(?:o|os|da|das|dos|na|no|nas|em|e|uma|um|com|sem|ao)$/),
  ];
  if (!es && !en && !pt) return said;
  return en > es && en > pt ? 'en' : pt > es ? 'pt' : 'es';
}

/** The names of these authors without the first one, which strangers share. Some records give a last name alone. */
export const surnames = (authors: string[]) =>
  new Set(
    authors.flatMap((name) => {
      const all = plain(name).split(/\s+/);
      return (all.length > 1 ? all.slice(1) : all).flatMap((word) => word.match(/[a-z]{4,}/g) ?? []);
    }),
  );
/** A figure and its sign stay in the same line. */
export const tied = (text: string) => text.replace(/(\d) %/g, '$1\u00a0%');
