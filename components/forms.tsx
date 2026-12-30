import type { ComponentProps, ReactNode } from 'react';
import { cx } from './cx';
import { input, SearchInput } from './search-input';
import { Button } from './ui';

export { input };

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
  const id = label.toLowerCase().replace(/[^a-z0-9]+/g, '-');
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
        <p id={`${id}-error`} className="mt-1 font-bold">
          Error: {error}
        </p>
      )}
    </div>
  );
};

/**
 * A box for words with its button beside it, or under it when the letters are too big for both. The width of the box
 * decides that, never the one of its label: the button would change rows when the font arrives.
 */
export const SearchRow = ({ label, onField, ...box }: { label: string; onField?: boolean } & ComponentProps<typeof SearchInput>) => (
  <div className="flex max-w-text flex-wrap items-end gap-2">
    <div className="min-w-0 flex-1 basis-[10rem]">
      <Field label={label}>{(ids) => <SearchInput {...ids} {...box} />}</Field>
    </div>
    <Button strong={!onField} onField={onField} className="min-h-12">
      Buscar
    </Button>
  </div>
);

/** Where a reader writes their address, with an example of one. */
export const MailBox = (props: ComponentProps<'input'>) => (
  <input type="email" name="correo" autoComplete="email" placeholder="nombre@correo.com" className={input} {...props} />
);

interface Options {
  legend: string;
  name: string;
  options: Record<string, string>;
  inline?: boolean;
}
const Ticks = ({ legend, name, options, checked, inline, type }: Options & { checked: string[]; type: 'radio' | 'checkbox' }) => (
  // A fieldset is as wide as its longest word unless told otherwise.
  <fieldset className="min-w-0">
    <legend className="font-bold">{legend}</legend>
    <div className={inline ? 'flex flex-wrap gap-x-6' : 'grid grid-cols-[repeat(auto-fill,minmax(min(16rem,100%),1fr))] gap-x-6'}>
      {Object.entries(options).map(([value, label]) => (
        <label key={value} className="flex min-h-11 max-w-full items-center gap-2.5 wrap-anywhere">
          <input type={type} name={name} value={value} defaultChecked={checked.includes(value)} className="tick" />
          {label}
        </label>
      ))}
    </div>
  </fieldset>
);
/** One of several. */
export const Radios = ({ checked, ...rest }: Options & { checked: string }) => <Ticks {...rest} checked={[checked]} type="radio" />;
/** As many as the reader wants. */
export const Checks = (props: Options & { checked: string[] }) => <Ticks {...props} type="checkbox" />;

/** People leave it empty; form-filling bots do not. */
export const Trap = () => (
  <div hidden>
    <label>
      No completar <input name="sitio" tabIndex={-1} autoComplete="off" />
    </label>
  </div>
);
