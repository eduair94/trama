'use client';

import { Menu } from '@base-ui/react/menu';
import Link from 'next/link';
import { ACCOUNT_BUTTON, Person } from './account-button';
import { cx } from './cx';
import { PostForm } from './post-form';

const PLACES = [
  { href: '/cuenta', label: 'Ir a mi cuenta' },
  { href: '/cuenta#seguir', label: 'Qué sigo' },
  { href: '/cuenta#guardadas', label: 'Notas guardadas' },
];
const ADMIN = { href: '/admin', label: 'Administración' };
const ITEM = 'flex min-h-11 w-full cursor-pointer items-center rounded-control px-3 text-left outline-none data-highlighted:bg-wash';
const SIGN_OUT = 'salir';

/** The notice goes with its button: the focus goes to the first thing of the header that is in sight, not to nowhere. */
const backToHeader = () => {
  const inSight = (what: string) =>
    [...document.querySelectorAll<HTMLElement>(`header[data-chrome] ${what}`)].find((button) => button.checkVisibility());
  (inSight('[aria-haspopup=menu]') ?? inSight('[aria-haspopup]'))?.focus();
};

/**
 * The form that `AccountMenu` sends. It is not in the menu, which is gone as soon as something in it is chosen: from here it
 * can still say that it failed, and take the reader to the answer.
 */
export const SignOut = () => (
  <PostForm
    id={SIGN_OUT}
    action="/api/cuenta/salir"
    className="absolute inset-x-2 top-full mx-auto max-w-text"
    failure={
      <>
        No se pudo cerrar la sesión: puede que sigas adentro. Revisá la conexión y probá de nuevo.{' '}
        <button type="reset" onClick={backToHeader} className="press ml-1 inline-flex min-h-11 cursor-pointer items-center underline">
          Cerrar aviso
        </button>
      </>
    }
  >
    {null}
  </PostForm>
);

/**
 * What whoever signed in can do from any page. It does not say which address they came in with: others may be looking. `admin`:
 * the account opens the panels.
 */
export const AccountMenu = ({ admin, className }: { admin?: boolean; className?: string }) => (
  <Menu.Root>
    <Menu.Trigger aria-label="Mi cuenta" className={cx(ACCOUNT_BUTTON, 'bg-tint hover:bg-wash data-popup-open:bg-wash', className)}>
      <Person inside />
      <span className="folded:hidden">Mi cuenta</span>
    </Menu.Trigger>
    <Menu.Portal>
      <Menu.Positioner align="end" sideOffset={12} collisionPadding={8} className="z-50">
        <Menu.Popup className="panel w-60 overflow-y-auto border border-hair bg-surface p-1.5 font-display text-ink">
          {[...(admin ? [ADMIN] : []), ...PLACES].map(({ href, label }) => (
            <Menu.LinkItem key={href} closeOnClick render={<Link href={href} prefetch={false} />} className={ITEM}>
              {label}
            </Menu.LinkItem>
          ))}
          <Menu.Separator className="mx-3 my-1.5 border-t border-hair" />
          <Menu.Item className={ITEM} onClick={() => (document.getElementById(SIGN_OUT) as HTMLFormElement).requestSubmit()}>
            Cerrar sesión
          </Menu.Item>
        </Menu.Popup>
      </Menu.Positioner>
    </Menu.Portal>
  </Menu.Root>
);
