'use client';

import Form from 'next/form';
import type { FormEvent } from 'react';
import { SITE_SEARCH_LIMIT } from '@/lib/filters';
import { searchAddress } from '@/lib/pressed';
import { SearchRow } from './forms';

/** The router leaves the page where it is when the address does not change: the same words again go to the answer too. */
const toTheTop = ({ currentTarget }: FormEvent<HTMLFormElement>) => {
  const { pathname, search } = searchAddress(currentTarget);
  const here = window.location;
  if (pathname === here.pathname && String(new URLSearchParams(search)) === String(new URLSearchParams(here.search)))
    window.scrollTo({ top: 0, behavior: 'instant' });
};

/** The box that looks in the whole site. What is typed goes to `/buscar`, which nobody measures. */
export const SiteSearch = ({ words = '', onField }: { words?: string; onField?: boolean }) => (
  <Form action="/buscar" prefetch={false} role="search" onSubmit={toTheTop}>
    <SearchRow
      label="Buscar en todo el sitio"
      words={words}
      maxLength={SITE_SEARCH_LIMIT}
      placeholder="Por ejemplo: pensión"
      enterKeyHint="search"
      onField={onField}
    />
  </Form>
);
