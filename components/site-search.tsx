'use client';

import Form from 'next/form';
import type { FormEvent } from 'react';
import { searchAddress } from '@/lib/pressed';
import { Field } from './forms';
import { SearchInput } from './search-input';
import { Button } from './ui';

/** The router leaves the page where it is when the address does not change: the same words again go to the answer too. */
const toTheTop = ({ currentTarget }: FormEvent<HTMLFormElement>) => {
  const { pathname, search } = searchAddress(currentTarget);
  const here = window.location;
  if (pathname === here.pathname && String(new URLSearchParams(search)) === String(new URLSearchParams(here.search)))
    window.scrollTo({ top: 0, behavior: 'instant' });
};

/** The box that looks in the whole site. What is typed goes to `/buscar`, which nobody measures. */
export const SiteSearch = ({ words = '', onField }: { words?: string; onField?: boolean }) => (
  <Form action="/buscar" prefetch={false} role="search" onSubmit={toTheTop} className="flex max-w-text flex-wrap items-end gap-2">
    <div className="min-w-0 grow">
      <Field label="Buscar en todo el sitio">
        {(ids) => <SearchInput {...ids} words={words} placeholder="Ansiedad, pensión, grupo, un nombre…" enterKeyHint="search" />}
      </Field>
    </div>
    <Button strong={!onField} onField={onField} className="min-h-12">
      Buscar
    </Button>
  </Form>
);
