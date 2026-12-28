/* The few marks an answer of the assistant may carry, read into pieces: nothing a model writes gets to the page as HTML. */

export type Bit = { text: string; strong?: boolean; href?: string };
export type Block = { kind: 'text' | 'title'; bits: Bit[] } | { kind: 'list' | 'steps'; items: Bit[][]; from?: number };

const LINK = /\[([^\]\n]+)\]\(([^()\s]+)\)/;
/** What is bold may begin with the star of a phone: ***0767**. */
const MARK = new RegExp(`${LINK.source}|\\*\\*(\\*?[^*\\n]+)\\*\\*`);
/** The words of a line, with what is bold and what is a link. */
export function bitsOf(line: string, strong?: boolean): Bit[] {
  const found = MARK.exec(line);
  if (!found) return line ? [{ text: line, ...(strong && { strong }) }] : [];
  const [whole, words, href, bold] = found;
  const inner: Bit[] = href ? [{ text: words!.replaceAll('**', ''), href, ...(strong && { strong }) }] : bitsOf(bold!, true);
  return [...bitsOf(line.slice(0, found.index), strong), ...inner, ...bitsOf(line.slice(found.index + whole.length), strong)];
}

/** A star that belongs to a phone, as some models write it: `**\\*1997**` and `** *1997**` are both ***1997**. */
const tidy = (text: string) => text.replaceAll('\\*', '*').replace(/\*\* +(\*\d[\d ]*)\*\*/g, '**$1**');

const ITEM = /^\s*[-*•]\s+(.*)$/;
const STEP = /^\s*(\d{1,2})[.)]\s+(.*)$/;
const TITLE = /^#{1,6}\s+(.*)$/;
export function blocksOf(text: string): Block[] {
  const blocks: Block[] = [];
  /** Whether the line follows the one above it, or an empty one came between them. */
  let together = false;
  const add = (kind: 'list' | 'steps', words: string, from?: number) => {
    const last = blocks.at(-1);
    if (last?.kind === kind) last.items.push(bitsOf(words));
    else blocks.push({ kind, items: [bitsOf(words)], ...(from && { from }) });
  };
  for (const line of tidy(text).split('\n')) {
    const words = line.trim();
    if (!words) {
      together = false;
      continue;
    }
    const last = blocks.at(-1);
    const item = ITEM.exec(line)?.[1];
    const [, number, step] = STEP.exec(line) ?? [];
    const title = TITLE.exec(words)?.[1];
    if (item) add('list', item);
    else if (step) add('steps', step, Number(number));
    else if (title) blocks.push({ kind: 'title', bits: bitsOf(title.replaceAll('**', '')) });
    else if (together && last?.kind === 'text') last.bits.push({ text: ' ' }, ...bitsOf(words));
    else if (together && last && 'items' in last) last.items.at(-1)!.push({ text: ' ' }, ...bitsOf(words));
    else blocks.push({ kind: 'text', bits: bitsOf(words) });
    together = true;
  }
  return blocks;
}

/** The same links, each to where `to` says; one without a place to go keeps its words. */
export const withLinks = (text: string, to: (href: string) => string | undefined) =>
  text.replace(new RegExp(LINK, 'g'), (_, words: string, href: string) => {
    const good = to(href);
    return good ? `[${words}](${good})` : words;
  });

/** An answer without its marks, to copy it. Links keep their address. */
export const withoutMarks = (text: string, home: string) =>
  tidy(text)
    .replace(new RegExp(LINK, 'g'), (_, words: string, href: string) => `${words} (${href.startsWith('/') ? home : ''}${href})`)
    .replaceAll('**', '')
    .replace(/^#+\s+/gm, '');
