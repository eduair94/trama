import Form from 'next/form';
import { listOf, without, type Question, type Several } from '@/lib/filters';
import { Chosen } from './chosen';
import { Field } from './forms';
import { Picker } from './picker';
import { SearchInput } from './search-input';
import { Button, Choices } from './ui';

/** Something that is or is not: one press puts it on or takes it off. */
interface Toggle {
  name: string;
  value: string;
  title: string;
  label: string;
}

/**
 * How a list is narrowed: some words, questions with as many answers as the reader wants and, under them, what is chosen,
 * to take it off one by one. It is one form that asks for the page with everything together, so the address can be sent
 * to somebody else.
 */
export function Filters<Wanted extends object>({
  action,
  filters,
  questions = [],
  toggles = [],
  addressOf,
  search,
}: {
  action: string;
  filters: Wanted;
  questions?: Question[];
  toggles?: Toggle[];
  addressOf: (filters: Wanted) => string;
  /** The name of the box for words, when the list has one, and words that find something there. */
  search?: { label: string; example: string };
}) {
  const valuesOf = (name: string) => listOf((filters as Record<string, Several | undefined>)[name]);
  const [words = ''] = valuesOf('q');
  const chosen = questions.flatMap(({ name, groups }) =>
    groups
      .flatMap(({ options }) => options)
      .filter(({ value }) => valuesOf(name).includes(value))
      .map(({ value, label }) => ({ label, href: addressOf(without(filters, name, value)) })),
  );
  const isOn = Object.values(filters).some(Boolean);
  return (
    <Form action={action} prefetch={false} scroll={false} role="search" className="filters space-y-3">
      {search && (
        <div className="flex max-w-text flex-wrap items-end gap-2">
          <div className="min-w-0 grow">
            <Field label={search.label}>{(ids) => <SearchInput {...ids} words={words} placeholder={search.example} />}</Field>
          </div>
          <Button strong className="min-h-12">
            Buscar
          </Button>
        </div>
      )}
      {questions.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {questions.map((question) => (
            <Picker key={question.name} question={question} chosen={valuesOf(question.name)} />
          ))}
        </div>
      )}
      {toggles.map(({ name, value, title, label }) => {
        const current = valuesOf(name).includes(value);
        const href = addressOf(current ? without(filters, name, value) : { ...filters, [name]: value });
        return (
          <div key={name}>
            {current && <input type="hidden" name={name} value={value} />}
            <Choices label={title} options={[{ href, label, current }]} />
          </div>
        );
      })}
      <Chosen chosen={chosen} all={isOn ? { href: action } : undefined} />
    </Form>
  );
}
