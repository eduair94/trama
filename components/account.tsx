import type { ReactNode } from 'react';
import { followsOf, hasSaved, type FollowKind } from '@/lib/account';
import { accountsOpen } from '@/lib/identity';
import type { Story } from '@/lib/stories';
import { visitor } from '@/lib/visitor';
import { Field, input, Trap } from './forms';
import { PostForm } from './post-form';
import { Button, Inside } from './ui';

/** The two ways to come in. `back`: the page to go to afterwards. `forget`: they come only to be forgotten by Firebase. */
export const WaysIn = ({ back, forget, error }: { back: string; forget?: boolean; error?: string }) => (
  <div className="max-w-text space-y-6">
    <p>
      <Inside
        href={`/api/cuenta/entrar?${new URLSearchParams({ volver: back, ...(forget && { para: 'borrar' }) })}`}
        rel="nofollow"
        alone
        strong
      >
        {forget ? 'Confirmar con Google' : 'Entrar con Google'}
      </Inside>
    </p>
    <PostForm action="/api/cuenta/correo" className="space-y-4">
      <Field label="O con un enlace a tu correo" hint="Sin contraseña: te mandamos un enlace y lo abrís." error={error}>
        {(ids) => <input {...ids} type="email" name="correo" required autoComplete="email" className={input} />}
      </Field>
      <input type="hidden" name="volver" value={back} />
      {forget && <input type="hidden" name="para" value="borrar" />}
      <Trap />
      <Button>Mandarme el enlace</Button>
    </PostForm>
  </div>
);

/** A button that is on or off for whoever signed in. For the rest, the way to sign in and come back here. */
async function Switch({
  action,
  fields,
  isOn,
  path,
  onField,
  children,
}: {
  action: string;
  fields: Record<string, string>;
  isOn: (account: number) => boolean;
  path: string;
  onField?: boolean;
  children: ReactNode;
}) {
  if (!accountsOpen()) return null;
  const reader = await visitor();
  if (!reader)
    return (
      <Inside href={`/cuenta?volver=${encodeURIComponent(path)}`} alone>
        {children}
      </Inside>
    );
  const on = isOn(reader.id);
  return (
    <PostForm action={action}>
      {Object.entries({ ...fields, poner: on ? 'no' : 'si' }).map(([name, value]) => (
        <input key={name} type="hidden" name={name} value={value} />
      ))}
      <Button pressed={on} onField={onField}>
        {children}
      </Button>
    </PostForm>
  );
}

export const Follow = ({
  kind,
  id,
  path,
  onField,
  children,
}: {
  kind: FollowKind;
  id: string;
  path: string;
  onField?: boolean;
  children: ReactNode;
}) => (
  <Switch
    action="/api/cuenta/seguir"
    fields={{ clase: kind, clave: id }}
    isOn={(account) => (followsOf(account)[kind] as string[]).includes(id)}
    path={path}
    onField={onField}
  >
    {children}
  </Switch>
);

export const Save = ({ story, path }: { story: Story; path: string }) => (
  <Switch action="/api/cuenta/guardar" fields={{ nota: story.slug }} isOn={(account) => hasSaved(account, story.id)} path={path}>
    Guardar esta nota
  </Switch>
);
