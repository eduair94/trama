import { figures, harmIn, knownFigures } from './careful';
import type { From } from './conversation';
import { withLinks } from './marks';
import { PAGES } from './pages';
import { SITE } from './site';
import { plain } from './text';
import { isCrisis } from './words';

/*
 * What an answer of the assistant may say: what the tools returned for it. A figure, a phone or an address that is not
 * there was made up, and does not reach the reader.
 */

const PHONE = /(?<![\d$])(?:0800[ .-]?\d{4,5}|1950[ .-]?\d{4}|[24]\d{3}[ .-]?\d{4}|09\d[ .-]?\d{3}[ .-]?\d{3}|\*\d{4})(?!\d)/g;
/** What parts the words of an answer, addresses among them. */
const GAP = /([\s()[\]<>«»"]+)/;
/** An address or a mail, also one that no mark makes a link: the reader can copy it. */
const ENDINGS = 'uy|com|org|net|info|io|app|es|ar|br|cl|co|mx|ly|link|site|online';
const ADDRESS = new RegExp(`https?://|www\\.|@\\w|\\w\\.[a-z]{2,}/|\\w\\.(?:${ENDINGS})\\b`, 'i');
const isAddress = (word: string) => ADDRESS.test(word.slice(0, 300));
/** Only of a suicide does an answer speak with these words. */
const SURELY = /ahorc|degoll|estrangul/;
/** The star of *0767 is part of the number, and a model loses it among those of the bold words. */
const withStar = (text: string) =>
  text.replace(/(?<!\d[ .-]?|\*)(\**)0767\b/g, (whole, stars: string) => (stars.length % 2 ? whole : `${stars}*0767`));
/** Digits written together, however the page parts them. */
const joined = (text: string) => text.replace(/(\d)[ .-]+(?=\d)/g, '$1');
const isIn = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null;

export class Evidence {
  private text = '';
  /** `about`: what the reader wrote. An answer about suicide does not always say so. */
  constructor(private about = '') {}
  private harmIn(answer: string) {
    return harmIn(answer, isCrisis(this.about) || SURELY.test(plain(answer)));
  }
  private titles = new Map<string, string>();
  private outside = new Set<string>();
  private memory?: { known: Set<string>; together: string };

  /** Something said in the conversation, or that is true anyway: its figures may be repeated. */
  say(text: string) {
    this.text += `\n${text}`;
    this.memory = undefined;
  }
  /** What a tool returned, as the model got it. */
  add(result: unknown, asRead: string) {
    this.say(asRead);
    for (const [url] of asRead.matchAll(/https?:\/\/[^\s"\\)<>]+/g)) this.outside.add(url);
    this.note(result);
  }
  private note(value: unknown) {
    if (Array.isArray(value)) value.forEach((one) => this.note(one));
    else if (isIn(value)) {
      const { id, title, name } = value;
      const called = title ?? name;
      // The search adds the part of the page that it found: the shortest name is that of the page.
      if (
        typeof id === 'string' &&
        id.startsWith('/') &&
        typeof called === 'string' &&
        (this.titles.get(id)?.length ?? Infinity) > called.length
      )
        this.titles.set(id, called);
      Object.values(value).forEach((one) => this.note(one));
    }
  }

  /** Where a link of the answer goes: a page of the site or a source, only when the tools named it. */
  to(href: string): string | undefined {
    const path = href.startsWith(SITE.url) ? href.slice(SITE.url.length) || '/' : href;
    if (!path.startsWith('/')) return this.outside.has(path) ? path : undefined;
    const page = path.split('#')[0]!;
    const known = (one: string) => this.titles.has(one) || Object.hasOwn(PAGES, one);
    if (known(path)) return path;
    return known(page) || [...this.titles.keys()].some((one) => one.startsWith(`${page}#`)) ? page : undefined;
  }
  titleOf(href: string) {
    const page = href.split('#')[0]!;
    return (
      this.titles.get(href) ?? this.titles.get(page) ?? (Object.hasOwn(PAGES, page) ? PAGES[page as keyof typeof PAGES].title : undefined)
    );
  }
  /** The pages an answer says it used, and those it links, once each. */
  pagesOf(used: string[], answer: string): From[] {
    const linked = [...answer.matchAll(/\]\((\/[^()\s]*)\)/g)].map((found) => found[1]!);
    const pages = [...linked, ...used].flatMap((href) => {
      const at = this.to(href);
      const title = at?.startsWith('/') ? this.titleOf(at) : undefined;
      return title ? [{ href: at!, title }] : [];
    });
    return [...new Map(pages.map((page) => [page.href, page])).values()];
  }

  /** What is wrong with a text, as sentences the model can act on. */
  problemsIn(answer: string) {
    const { known, together } = (this.memory ??= { known: knownFigures(this.text), together: joined(this.text) });
    // The number of a step, the address of a link and what makes a word bold are no figures of the answer.
    const words = withLinks(answer, () => undefined)
      .replaceAll('**', '')
      .replace(/^\s*\d{1,2}[.)]\s/gm, '');
    const parts = words.split(GAP);
    const addresses = parts.filter(isAddress).map((address) => address.replace(/[.,;:!?]+$/, ''));
    const lost = addresses.filter((address) => !this.text.toLowerCase().includes(address.toLowerCase()));
    // The figures of a known address are its own.
    const said = parts.map((part) => (isAddress(part) ? ' ' : part)).join('');
    const phones = [...said.matchAll(PHONE)].map(([phone]) => phone).filter((phone) => !together.includes(joined(phone)));
    const invented = figures(said.replace(PHONE, ' ')).filter((figure) => !known.has(figure));
    return [
      ...new Set([
        ...lost.map((address) => `La dirección «${address}» no está en lo que devolvieron las herramientas.`),
        ...phones.map((phone) => `El teléfono «${phone}» no está en lo que devolvieron las herramientas.`),
        ...invented.map((figure) => `La cifra «${figure}» no está en lo que devolvieron las herramientas.`),
        ...this.harmIn(answer).map((why) => `El texto ${why}.`),
      ]),
    ];
  }

  /** The answer with links that lead somewhere, without the parts that have something wrong. */
  only(answer: string) {
    const kept = withStar(answer)
      .split(/\n{2,}/)
      .map((part) =>
        this.problemsIn(part).length === 0
          ? part
          : part
              .split('\n')
              .filter((line) => this.problemsIn(line).length === 0)
              .join('\n'),
      )
      .filter((part) => part.trim())
      .join('\n\n');
    // Harm depends on the whole: a word that is innocent in its line is not next to the others.
    return this.harmIn(kept).length ? '' : withLinks(kept, (href) => this.to(href));
  }
}
