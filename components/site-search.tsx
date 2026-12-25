import Form from 'next/form';
import { Field } from './forms';
import { SearchInput } from './search-input';
import { Button } from './ui';

/** The box that looks in the whole site. What is typed goes to `/buscar`, which nobody measures. */
export const SiteSearch = ({ words = '', onField }: { words?: string; onField?: boolean }) => (
  <Form action="/buscar" prefetch={false} role="search" className="flex max-w-text flex-wrap items-end gap-2">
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
