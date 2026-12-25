'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect, useLayoutEffect, useRef, useState, type FormEvent, type MouseEvent } from 'react';
import { addressOf, PAGE_SIZE, type Choice, type Filters, type Listing, type PersonCard } from '@/lib/directory';
import { plural } from '@/lib/text';
import { cx } from './cx';
import { Field } from './forms';
import { input } from './search-input';
import { Button, Entry, Inside, Notice, Small, TitleLink } from './ui';

/*
 * The search and the cards of the directory. It works without JavaScript: a GET form and a link to more cards. With it,
 * the address changes in place and only the cards that are missing are asked for (`/api/psiquiatras`). The address is
 * the only truth: the back button, a link of the header or a filter all end up in `show`.
 */

/** Lists already seen, by address: the back button brings them at once and the page keeps its height. */
const seen = new Map<string, Listing>();
const MAX_SEEN = 30;
const remember = (address: string, listing: Listing) => {
  if (seen.size >= MAX_SEEN) seen.delete(seen.keys().next().value!);
  seen.set(address, listing);
};

interface Wanted {
  filters: Filters;
  page: number;
}
const wantedFrom = (query: string): Wanted => {
  const search = new URLSearchParams(query);
  const filters = Object.fromEntries(['donde', 'edad', 'depto', 'q'].map((name) => [name, search.get(name) || undefined])) as Filters;
  return { filters, page: Number(search.get('pagina')) || 1 };
};

async function ask({ filters, page }: Wanted, from: number, signal: AbortSignal) {
  const query = new URL(addressOf(filters, page), window.location.origin).searchParams;
  if (from > 1) query.set('desde', String(from));
  const response = await fetch(`/api/psiquiatras?${query}`, { signal });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return (await response.json()) as Listing;
}

const Person = ({ person, id }: { person: PersonCard; id: string }) => (
  <Entry id={id}>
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
  </Entry>
);

const Options = ({ options }: { options: Choice[] }) =>
  options.map(({ value, label, count }) => (
    <option key={value} value={value}>
      {label} ({count})
    </option>
  ));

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
  /** What the reader does here: the address changes in place, so the back button leaves the directory. */
  function choose(change: Filters, page = 1) {
    clearTimeout(typing.current);
    const next = { filters: { ...wanted.filters, q: words.trim() || undefined, ...change }, page };
    const at = addressOf(next.filters, page);
    if (at === address.current && state !== 'failed') return;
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
  /** The keyboard goes on from the first of the new cards. */
  useEffect(() => {
    if (!firstNew.current) return;
    document.getElementById(firstNew.current)?.querySelector('a')?.focus();
    firstNew.current = undefined;
  }, [listing]);

  const { choices, people, total, page, pages } = listing;
  const { filters } = wanted;
  const isFiltered = Object.values(filters).some(Boolean);
  const more = addressOf(listing.filters, page + 1);
  const idOf = (index: number) => `persona-${index + 1}`;
  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-[17rem_minmax(0,1fr)] md:gap-10">
      <section aria-labelledby="buscar" className="min-w-0">
        <form
          action="/psiquiatras"
          role="search"
          data-in-place
          aria-labelledby="buscar"
          className="space-y-4 md:sticky md:top-[calc(var(--spacing-header)+1.5rem)]"
          onSubmit={(event: FormEvent) => {
            event.preventDefault();
            choose({});
          }}
        >
          <h2 id="buscar" className="text-h2 max-md:hidden">
            Buscar
          </h2>
          <Field label="Nombre o apellido">
            {(ids) => (
              <input
                {...ids}
                type="search"
                name="q"
                value={words}
                maxLength={80}
                autoComplete="off"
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
          <Field label="Dónde trabaja">
            {(ids) => (
              <select
                {...ids}
                name="donde"
                value={filters.donde ?? ''}
                className={input}
                onChange={(event) => choose({ donde: (event.target.value || undefined) as Filters['donde'] })}
              >
                <option value="">Cualquier lugar</option>
                {choices.donde.map((group) => (
                  <optgroup key={group.label} label={group.label}>
                    <Options options={group.options} />
                  </optgroup>
                ))}
              </select>
            )}
          </Field>
          <div className="grid grid-cols-2 gap-x-3 gap-y-4 md:grid-cols-1">
            <Field label="A quién atiende">
              {(ids) => (
                <select
                  {...ids}
                  name="edad"
                  value={filters.edad ?? ''}
                  className={input}
                  onChange={(event) => choose({ edad: (event.target.value || undefined) as Filters['edad'] })}
                >
                  <option value="">Cualquier edad</option>
                  <Options options={choices.edad} />
                </select>
              )}
            </Field>
            <Field label="Departamento">
              {(ids) => (
                <select
                  {...ids}
                  name="depto"
                  value={filters.depto ?? ''}
                  className={input}
                  onChange={(event) => choose({ depto: event.target.value || undefined })}
                >
                  <option value="">Todo el país</option>
                  <Options options={choices.depto} />
                </select>
              )}
            </Field>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Button strong>Buscar</Button>
            {isFiltered && (
              <Inside
                href="/psiquiatras"
                alone
                onClick={(event) => {
                  event.preventDefault();
                  setWords('');
                  choose({ donde: undefined, edad: undefined, depto: undefined, q: undefined });
                }}
              >
                Quitar filtros
              </Inside>
            )}
          </div>
        </form>
      </section>
      <section aria-labelledby="lista" aria-busy={state === 'asking'} className="min-w-0">
        <h2 id="lista" className="text-h2">
          {total
            ? plural(total, 'psiquiatra', 'psiquiatras') + (listing.filters.depto ? ` en ${listing.filters.depto}` : '')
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
        <ul
          // A search still waiting for the next letter would take the reader back from the person they just chose.
          onClickCapture={() => clearTimeout(typing.current)}
          className={cx(
            'grid grid-cols-1 gap-3 transition-opacity sm:grid-cols-2 lg:grid-cols-3',
            state === 'asking' && 'opacity-60 delay-150',
          )}
        >
          {people.map((person, index) => (
            <Person key={person.slug} person={person} id={idOf(index)} />
          ))}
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
