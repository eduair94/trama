'use client';

import { AnimatePresence } from 'motion/react';
import * as m from 'motion/react-m';
import { useSearchParams } from 'next/navigation';
import { useEffect, useLayoutEffect, useRef, useState, type FormEvent, type MouseEvent, type Ref } from 'react';
import { addressOf, PAGE_SIZE, type Filters, type Listing, type PersonCard } from '@/lib/directory';
import { given, listOf, several, without, type Question } from '@/lib/filters';
import { plural } from '@/lib/text';
import { Chosen } from './chosen';
import { cx } from './cx';
import { Field } from './forms';
import { from, Moving } from './moving';
import { Picker } from './picker';
import { input } from './search-input';
import { Button, Entries, Entry, Notice, Small, TitleLink } from './ui';

/*
 * The search and the cards of the directory. The address changes in place and only the cards that are missing are asked
 * for (`/api/psiquiatras`). The address is the only truth: the back button, a link of the header or a filter all end up
 * in `show`.
 */

/** Where else to look when nobody is found. */
const ELSEWHERE = [
  ['/ayuda#atenderte', 'Cómo atenderte', 'Tu mutualista o ASSE tienen que darte atención en salud mental: los pasos para pedirla.'],
  ['/servicios', 'Servicios y centros', 'Policlínicas, grupos y centros, con teléfono, precio y cómo se entra.'],
  ['/psiquiatras/mapa', 'Mapa por departamento', 'Cuántos psiquiatras encontramos en cada departamento.'],
] as const;

/** Lists already seen, by address: the back button brings them at once and the page keeps its height. */
const seen = new Map<string, Listing>();
const MAX_SEEN = 30;
const remember = (address: string, listing: Listing) => {
  if (seen.size >= MAX_SEEN) seen.delete(seen.keys().next().value!);
  seen.set(address, listing);
};

/** The questions with answers to choose. */
const CHOSEN = ['donde', 'edad', 'depto'] as const;

interface Wanted {
  filters: Filters;
  page: number;
}
const wantedFrom = (query: string): Wanted => {
  const search = new URLSearchParams(query);
  const filters = given({
    ...Object.fromEntries(CHOSEN.map((name) => [name, several(search.getAll(name))])),
    q: search.get('q') || undefined,
  }) as Filters;
  return { filters, page: Number(search.get('pagina')) || 1 };
};

async function ask({ filters, page }: Wanted, from: number, signal: AbortSignal) {
  const query = new URL(addressOf(filters, page), window.location.origin).searchParams;
  if (from > 1) query.set('desde', String(from));
  const response = await fetch(`/api/psiquiatras?${query}`, { signal });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return (await response.json()) as Listing;
}

/** An `Entry` that comes, goes and changes place. */
const Person = ({ person, id, list, ref }: { person: PersonCard; id: string; list: Listing; ref?: Ref<HTMLLIElement> }) => (
  <m.li
    ref={ref}
    id={id}
    data-moves
    className="entry stack"
    layout="position"
    // Only a new list moves them: they are not measured for each letter of the search.
    layoutDependency={list}
    initial={from({ opacity: 0, y: 16 })}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0 }}
  >
    <TitleLink href={`/psiquiatras/${person.slug}`} level={3} prefetch={false}>
      {person.name}
    </TitleLink>
    {person.works.length > 0 && (
      <p>
        {person.works.slice(0, 3).join(', ')}
        {person.works.length > 3 && ` y ${person.works.length - 3} más`}
      </p>
    )}
    <Small muted>{person.detail}</Small>
    {person.days && <Small>{person.days}</Small>}
  </m.li>
);

export function Directory({ initial }: { initial: Listing }) {
  const query = useSearchParams().toString();
  const [listing, setListing] = useState(initial);
  const [wanted, setWanted] = useState<Wanted>(initial);
  const [words, setWords] = useState(initial.filters.q ?? '');
  const [state, setState] = useState<'ready' | 'asking' | 'failed'>('ready');
  const request = useRef<AbortController>(undefined);
  const typing = useRef<ReturnType<typeof setTimeout>>(undefined);
  /** The address on the screen, or on its way. */
  const address = useRef(addressOf(initial.filters, initial.page));
  const firstNew = useRef<string>(undefined);
  const heading = useRef<HTMLHeadingElement>(null);
  /** The reader sent the search, or only changed something of it. Empty once the answer was shown. */
  const asked = useRef<'sent' | 'changed'>(undefined);

  const settle = (next: Listing, at: string) => {
    remember(at, next);
    setListing(next);
    setState('ready');
  };
  async function show(next: Wanted, at: string) {
    request.current?.abort();
    address.current = at;
    setWanted(next);
    const known = seen.get(at);
    if (known) return settle(known, at);
    const { signal } = (request.current = new AbortController());
    setState('asking');
    // The same search with more pages: only the new cards are missing.
    const grows = addressOf(next.filters) === addressOf(listing.filters) && next.page > listing.page;
    try {
      const got = await ask(next, grows ? listing.page + 1 : 1, signal);
      settle(grows ? { ...got, people: [...listing.people, ...got.people] } : got, at);
    } catch {
      if (!signal.aborted) setState('failed');
    }
  }
  /**
   * The answer from its start. A shorter list can leave the window under it, so then it always goes up. Whoever sent the
   * search is also taken down to it; whoever is still typing on a phone would lose the box.
   */
  function reveal() {
    const how = asked.current;
    asked.current = undefined;
    if (!how) return;
    // Whatever window the search came from puts the page back where it was as it closes: this goes after that.
    setTimeout(() => {
      if (!heading.current) return;
      const { top } = heading.current.getBoundingClientRect();
      const start = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
      if (top < start - 1 || (how === 'sent' && top > window.innerHeight / 2)) heading.current.scrollIntoView();
    });
  }
  /** What the reader does here: the address changes in place, so the back button leaves the directory. */
  function choose(change: Filters, page = 1, how: typeof asked.current = 'changed') {
    clearTimeout(typing.current);
    asked.current = page === 1 ? how : undefined;
    const next = { filters: { ...wanted.filters, q: words.trim() || undefined, ...change }, page };
    const at = addressOf(next.filters, page);
    if (at === address.current && state !== 'failed') {
      // The answer was here before the button was pressed.
      if (state === 'ready') reveal();
      return;
    }
    window.history.replaceState(null, '', at);
    void show(next, at);
  }

  /** The address changed somewhere else: the back button or a link. The hook only says when; it can run late. */
  useLayoutEffect(() => {
    const next = wantedFrom(window.location.search);
    const at = addressOf(next.filters, next.page);
    if (window.location.pathname !== '/psiquiatras' || at === address.current) return;
    setWords(next.filters.q ?? '');
    if (at === addressOf(initial.filters, initial.page)) remember(at, initial);
    void show(next, at);
  }, [query]);
  useEffect(() => {
    remember(addressOf(initial.filters, initial.page), initial);
  }, [initial]);
  useEffect(
    () => () => {
      request.current?.abort();
      clearTimeout(typing.current);
    },
    [],
  );
  /** The answer is on the screen. After "Mostrar más", the keyboard goes on from the first of the new cards. */
  useEffect(() => {
    reveal();
    if (!firstNew.current) return;
    document.getElementById(firstNew.current)?.querySelector('a')?.focus();
    firstNew.current = undefined;
  }, [listing]);

  const { choices, people, total, page, pages } = listing;
  const { filters } = wanted;
  const isFiltered = Object.values(filters).some(Boolean);
  const questions: (Question & { name: (typeof CHOSEN)[number] })[] = [
    { name: 'donde', title: 'Dónde trabaja', none: 'Cualquier lugar', groups: choices.donde },
    { name: 'edad', title: 'A quién atiende', none: 'Cualquier edad', groups: [{ options: choices.edad }] },
    { name: 'depto', title: 'Departamento', none: 'Todo el país', groups: [{ options: choices.depto }] },
  ];
  const chosen = questions.flatMap(({ name, groups }) =>
    groups
      .flatMap(({ options }) => options)
      .filter(({ value }) => listOf<string>(filters[name]).includes(value))
      .map(({ value, label }) => {
        const left = without(filters, name, value);
        return { label, href: addressOf(left), onPress: () => choose({ [name]: left[name] }) };
      }),
  );
  const clear = () => {
    setWords('');
    choose({ donde: undefined, edad: undefined, depto: undefined, q: undefined });
  };
  const places = listOf(listing.filters.depto);
  const more = addressOf(listing.filters, page + 1);
  const idOf = (index: number) => `persona-${index + 1}`;
  return (
    <div className="grid grid-cols-1 gap-5 beside:grid-cols-[17rem_minmax(0,1fr)] beside:gap-x-10">
      <section aria-labelledby="buscar" className="min-w-0">
        <form
          action="/psiquiatras"
          role="search"
          data-in-place
          aria-labelledby="buscar"
          className="space-y-4 beside:sticky beside:top-[calc(var(--spacing-header)+1.5rem)]"
          onSubmit={(event: FormEvent<HTMLFormElement>) => {
            event.preventDefault();
            const answers = new FormData(event.currentTarget);
            // On a phone the keyboard would cover the answer.
            if (window.matchMedia('(pointer: coarse)').matches) (document.activeElement as HTMLElement | null)?.blur();
            choose(Object.fromEntries(CHOSEN.map((name) => [name, several(answers.getAll(name) as string[])])), 1, 'sent');
          }}
        >
          <h2 id="buscar" className="hidden text-h2 beside:block">
            Buscar
          </h2>
          <Field label="Nombre, apellido o ciudad">
            {(ids) => (
              <input
                {...ids}
                type="search"
                name="q"
                value={words}
                maxLength={80}
                autoComplete="off"
                placeholder="Rocha, Pérez…"
                className={input}
                onChange={(event) => {
                  const typed = event.target.value;
                  setWords(typed);
                  clearTimeout(typing.current);
                  typing.current = setTimeout(() => choose({ q: typed.trim() || undefined }), 300);
                }}
              />
            )}
          </Field>
          <div className="flex flex-wrap gap-2">
            {questions.map((question) => (
              <Picker key={question.name} question={question} chosen={listOf<string>(filters[question.name])} />
            ))}
          </div>
          <Button strong>Buscar</Button>
          <Chosen chosen={chosen} all={isFiltered ? { href: '/psiquiatras', onPress: clear } : undefined} />
        </form>
      </section>
      <section aria-labelledby="lista" aria-busy={state === 'asking'} className="min-w-0">
        <h2 id="lista" ref={heading} className="text-h2">
          {total
            ? plural(total, 'psiquiatra', 'psiquiatras') + (places.length === 1 || places.length === 2 ? ` en ${places.join(' y ')}` : '')
            : 'Nadie con esos filtros'}
        </h2>
        <p role="status" className="mt-3 mb-4 text-small text-muted">
          {state === 'asking' ? 'Buscando.' : total > 0 ? `Mostramos ${people.length} de ${total}.` : 'Probá con menos filtros.'}
        </p>
        {state === 'failed' && (
          <div className="mb-5">
            <Notice tone="alert">
              No pudimos traer la lista.{' '}
              <a href={address.current} className="link">
                Cargar la página de nuevo
              </a>
            </Notice>
          </div>
        )}
        {!total && state !== 'asking' && (
          <Entries three>
            {ELSEWHERE.map(([href, name, detail]) => (
              <Entry key={href}>
                <TitleLink href={href} level={3}>
                  {name}
                </TitleLink>
                <p>{detail}</p>
              </Entry>
            ))}
          </Entries>
        )}
        <ul
          // A search still waiting for the next letter would take the reader back from the person they just chose.
          onClickCapture={() => clearTimeout(typing.current)}
          className={cx('relative tiles-three transition-opacity', state === 'asking' && 'opacity-60 delay-150')}
        >
          <Moving>
            <AnimatePresence initial={false} mode="popLayout">
              {people.map((person, index) => (
                <Person key={person.slug} person={person} id={idOf(index)} list={listing} />
              ))}
            </AnimatePresence>
          </Moving>
        </ul>
        {page < pages && (
          <p className="mt-6">
            <a
              href={`${more}#${idOf(people.length)}`}
              className="action"
              data-in-place
              onClick={(event: MouseEvent) => {
                if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
                event.preventDefault();
                if (state === 'asking') return;
                firstNew.current = idOf(people.length);
                choose({}, page + 1);
              }}
            >
              Mostrar {Math.min(PAGE_SIZE, total - people.length)} más
            </a>
          </p>
        )}
      </section>
    </div>
  );
}
