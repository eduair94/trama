import type { ReactNode } from 'react';
import { Button, cx } from './ui';

export const input = 'block min-h-12 w-full border-2 border-line bg-paper px-3 py-2 text-body text-ink';

export const Field = ({
  label,
  hint,
  error,
  children,
}: {
  label: string;
  hint?: string;
  error?: string;
  children: (ids: Record<string, string | boolean | undefined>) => ReactNode;
}) => {
  const id = label.toLowerCase().replace(/[^a-z]+/g, '-');
  const notes = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ');
  return (
    <div>
      <label htmlFor={id} className="mb-1 block font-bold">
        {label}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="mb-1.5 text-small">
          {hint}
        </p>
      )}
      {children({ id, 'aria-describedby': notes || undefined, 'aria-invalid': error ? true : undefined })}
      {error && (
        <p id={`${id}-error`} className="mt-1 font-sans font-bold">
          Error: {error}
        </p>
      )}
    </div>
  );
};

export const Radios = ({
  legend,
  name,
  options,
  checked,
  inline,
  onBlue,
}: {
  legend: string;
  name: string;
  options: Record<string, string>;
  checked: string;
  inline?: boolean;
  onBlue?: boolean;
}) => (
  <fieldset>
    <legend className="font-bold">{legend}</legend>
    <div className={cx(inline && 'flex flex-wrap gap-x-6')}>
      {Object.entries(options).map(([value, label]) => (
        <label key={value} className="flex min-h-11 items-center gap-2.5">
          <input
            type="radio"
            name={name}
            value={value}
            defaultChecked={value === checked}
            className={cx('size-5', onBlue ? 'accent-yellow' : 'accent-blue')}
          />
          {label}
        </label>
      ))}
    </div>
  </fieldset>
);

/** People leave it empty; form-filling bots do not. */
export const Trap = () => (
  <div hidden>
    <label>
      No completar <input name="sitio" tabIndex={-1} autoComplete="off" />
    </label>
  </div>
);

/** Looks for words in a list. `keep` holds the filters already chosen. */
export const SearchForm = ({
  action,
  label,
  words = '',
  keep = {},
}: {
  action: string;
  label: string;
  words?: string;
  keep?: Record<string, string | undefined>;
}) => (
  <form action={action} role="search" className="mb-5 flex max-w-text flex-wrap items-end gap-2">
    <div className="min-w-0 grow">
      <Field label={label}>
        {(ids) => <input {...ids} type="search" name="q" defaultValue={words} maxLength={80} className={input} />}
      </Field>
    </div>
    {Object.entries(keep).map(([name, value]) => value && <input key={name} type="hidden" name={name} value={value} />)}
    <Button strong className="min-h-12">
      Buscar
    </Button>
  </form>
);
