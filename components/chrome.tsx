import Link from 'next/link';
import { NATIONAL_LINE } from '@/content/help';
import { SECTIONS, SITE } from '@/lib/site';
import type { ReactNode } from 'react';
import type { Edition } from '@/lib/newsletter';
import { accountsOpen } from '@/lib/identity';
import { opinions } from '@/lib/opinions';
import { isAdmin } from '@/lib/session';
import { mailReady } from '@/lib/settings';
import { isSomebodyIn } from '@/lib/visitor';
import { ACCOUNT_BUTTON, Person } from './account-button';
import { AccountMenu, SignOut } from './account-menu';
import { cx } from './cx';
import { Drawing, Lens, Mark } from './symbols';
import { Menu } from './menu';
import { NavLinks } from './nav-links';
import { Sections } from './sections';
import { Finder } from './finder';
import { Field, input, Radios, Trap } from './forms';
import { PostForm } from './post-form';
import { Band, Button, Details, Inside, Outside, Page, Phone, Small } from './ui';

/** The list of the footer: where the menus of the header lead when there is no JavaScript to open them. */
const ALL_PAGES = 'paginas';
/** In the menu of a phone, only for whoever opens the panels. `/admin` leads to all of them. */
const ADMIN = { href: '/admin', label: 'Administración' };
const ACCOUNT = { href: '/cuenta', label: 'Mi cuenta' };
/** One with enlarged text. */
const TWO_COLUMNS = 'grid grid-cols-[repeat(auto-fit,minmax(min(7.5rem,100%),1fr))]';
/** The one that is left alone in its row takes all of it. */
const WHOLE_ROW = '[&>li:last-child:nth-child(odd)]:col-span-full';
/** Where the reader is, in the colour that says so in the wide header too. */
const HERE = 'bg-blue font-bold text-cream hover:bg-blue';
/** Every section in the same letter. One that needs two lines still fits in the height of a finger. */
const IN_MENU = 'menu-row press flex w-full items-center rounded-control px-2 font-display text-body leading-[1.2] hover:bg-wash';

const HelpLink = () => (
  <Link
    href="/ayuda"
    className="press my-1.5 mr-2 flex min-h-11 items-center rounded-control bg-yellow px-3.5 font-display font-bold text-night not-folded:mr-5 hover:underline max-[24rem]:mr-0 max-[24rem]:rounded-r-none max-[24rem]:px-3 max-[24rem]:active:before:right-0 sm:px-5"
  >
    Pedir ayuda
  </Link>
);

/** In the menu of a phone, whose keyboard would cover the box of `Finder`. */
const FindLink = () => (
  <Link href="/buscar" prefetch={false} aria-label="Buscar" className={cx(ACCOUNT_BUTTON, 'hover:bg-wash')}>
    <Lens className="size-6" />
  </Link>
);

/** The way in, or the menu of whoever is in. */
const Account = ({ reader, admin, className }: { reader: boolean; admin: boolean; className?: string }) =>
  reader ? (
    <>
      <AccountMenu admin={admin} className={cx('scriptless:hidden', className)} />
      <Link
        href={ACCOUNT.href}
        prefetch={false}
        aria-label={ACCOUNT.label}
        className={cx(ACCOUNT_BUTTON, 'not-scriptless:hidden', className)}
      >
        <Person inside />
      </Link>
    </>
  ) : (
    <Link href="/cuenta" prefetch={false} aria-label="Entrar" className={cx(ACCOUNT_BUTTON, 'hover:bg-wash', className)}>
      <Person />
      <span className="folded:hidden">Entrar</span>
    </Link>
  );

/** It stays in sight while the page moves, so that help is always one tap away. When it does not, see `pinned`. */
export async function Header() {
  const accounts = accountsOpen();
  const reader = await isSomebodyIn();
  const admin = reader && (await isAdmin());
  return (
    <header data-chrome className="relative top-0 z-20 border-b-3 border-transparent bg-surface shadow-lift pinned:sticky">
      <div className="mx-auto flex max-w-page flex-wrap items-stretch not-folded:flex-nowrap not-folded:gap-2 not-folded:pl-5">
        <Menu
          first={
            <div className="flex">
              <FindLink />
              {accounts && <Account reader={reader} admin={admin} />}
              <HelpLink />
            </div>
          }
        >
          <nav aria-label="Secciones" className={admin ? 'menu-with-panels' : undefined}>
            {SECTIONS.map(({ title, symbol, links }) => (
              <div key={title} className="menu-group border-hair not-first:border-t">
                <h2 className="flex items-center gap-2 px-2 py-0.5 font-display text-small font-bold text-muted low:hidden">
                  <Drawing name={symbol} className="size-5 shrink-0" />
                  {title}
                </h2>
                <ul aria-label={title} className={cx(TWO_COLUMNS, WHOLE_ROW)}>
                  <NavLinks links={links} className={IN_MENU} currentClassName={HERE} />
                </ul>
              </div>
            ))}
            {admin && (
              <ul aria-label={ADMIN.label} className="border-t border-hair px-2">
                <NavLinks links={[ADMIN]} className={IN_MENU} currentClassName={HERE} />
              </ul>
            )}
          </nav>
        </Menu>
        <Link
          href="/"
          className="flex flex-1 items-center gap-2 px-2 py-2.5 font-display text-h2 font-bold not-folded:mr-3 not-folded:flex-none not-folded:px-0 max-[24rem]:px-1.5 sm:gap-2.5 sm:px-5"
        >
          <Mark className="size-8.5" />
          Trama
        </Link>
        <Sections groups={SECTIONS} />
        <a href={`#${ALL_PAGES}`} className="mr-auto flex min-h-11 items-center px-2 font-display underline not-scriptless:hidden">
          Páginas
        </a>
        {/* A phone has no room for these here, or not for both: they are in the menu. */}
        <Finder className="max-sm:hidden" />
        {accounts && <Account reader={reader} admin={admin} className="max-[24rem]:hidden" />}
        <HelpLink />
      </div>
      {accounts && <SignOut />}
    </header>
  );
}

/** Every page of the site by what the reader comes for, so that nobody reads one long list. */
const footer = (): Record<string, readonly { href: string; label: string }[]> => ({
  ...Object.fromEntries(
    SECTIONS.map(({ title, links }, at) => [title, at ? links : [{ href: '/ayuda', label: 'Cómo pedir ayuda' }, ...links]]),
  ),
  Trama: [
    { href: '/buscar', label: 'Buscar en Trama' },
    { href: '/indice', label: 'Temas de la A a la Z' },
    { href: '/asistente', label: 'Preguntarle a la IA' },
    { href: '/como-trabajamos', label: 'Cómo trabajamos' },
    { href: '/correcciones', label: 'Correcciones' },
    ...(opinions() ? [{ href: '/como-trabajamos#opiniones', label: 'Opiniones sobre Trama' }] : []),
    { href: '/contacto', label: 'Contacto' },
    { href: '/privacidad', label: 'Privacidad' },
    { href: '/accesibilidad', label: 'Accesibilidad' },
    { href: '/desarrolladores', label: 'API y conexión con IA' },
    { href: '/feed.xml', label: 'RSS' },
    ...(accountsOpen() ? [ACCOUNT] : []),
  ],
});

/** Whole rows of a list of links: they need no line under each one until it is pointed at. */
const FooterLinks = ({ links }: { links: readonly { href: string; label: string }[] }) => (
  <ul>
    {links.map(({ href, label }) => (
      <li key={href}>
        <Inside href={href} className="flex min-h-11 items-center no-underline hover:underline">
          {label}
        </Inside>
      </li>
    ))}
  </ul>
);

export const Footer = ({ children }: { children?: ReactNode }) => (
  <footer data-chrome className="text-small">
    <Band tone="black" strip>
      <Page className="py-10 md:py-14">
        <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5">
          <p className="flex items-center gap-3 font-display text-h2 font-bold">
            <Mark className="size-10" />
            Trama
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span>Si necesitás hablar ahora, gratis y a toda hora:</span>
            <Phone yellow number={NATIONAL_LINE.number} className="text-h3" />
          </div>
        </div>
        <nav id={ALL_PAGES} aria-label="Todo el sitio" className="mt-8">
          {/* On a phone four lines that open: the whole list would be longer than most pages. */}
          <div className="md:hidden">
            {Object.entries(footer()).map(([title, links]) => (
              <Details key={title} summary={title}>
                <FooterLinks links={links} />
              </Details>
            ))}
          </div>
          <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(11rem,100%),1fr))] gap-x-8 gap-y-6 max-md:hidden">
            {Object.entries(footer()).map(([title, links]) => (
              <li key={title}>
                <h2 className="mb-2 border-b border-hair pb-3 font-display text-h3 font-bold">{title}</h2>
                <FooterLinks links={links} />
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-8 grid grid-cols-1 gap-x-14 gap-y-5 border-t border-hair pt-7 md:mt-10 md:grid-cols-2">
          <div className="stack max-w-text">
            <p>
              Trama reúne información pública y enlaza siempre a la fuente. Los textos los escribe una IA con controles automáticos. Todavía
              no los revisa un profesional de la salud.
            </p>
            <p className="font-bold">Informa y no atiende: no reemplaza una consulta.</p>
          </div>
          <div className="stack max-w-text">
            <p>
              Responsable: {SITE.responsible}. Código abierto en <Outside href={SITE.repo}>GitHub</Outside>. Textos y datos propios con
              licencia <Outside href={SITE.license}>CC BY 4.0</Outside>.
            </p>
            <p>Hecho con amor pensando en T. Si algún día visitas este sitio, espero sepas que nunca dejé de amarte.</p>
          </div>
        </div>
        {children}
      </Page>
    </Band>
  </footer>
);

const SUBSCRIBE_TO: Record<Edition, string> = { general: 'General', profesional: 'Para profesionales de la salud' };

/** The newsletter form, or how to follow the site while mail is not set up. */
export const Subscribe = ({ error, edition = 'general' }: { error?: string; edition?: Edition }) => (
  <section aria-labelledby="suscribirse" id="boletin">
    <Band tone="blue" className="py-10 max-lg:pb-14 md:py-14">
      <Page>
        <h2 id="suscribirse" className="text-h2">
          Lo importante de la semana, los viernes
        </h2>
        {mailReady() ? (
          <PostForm action="/api/suscripcion" className="mt-4 grid max-w-text grid-cols-1 gap-4">
            <Field label="Tu correo" error={error}>
              {(ids) => <input {...ids} type="email" name="correo" required autoComplete="email" className={input} />}
            </Field>
            <Radios legend="Edición" name="edicion" options={SUBSCRIBE_TO} checked={edition} inline />
            <Trap />
            <div>
              <Button onField>Suscribirme</Button>
            </div>
            <Small>
              Te mandamos un correo para confirmar. Te das de baja con un clic. <Inside href="/privacidad">Qué guardamos</Inside>
            </Small>
          </PostForm>
        ) : (
          <p className="mt-3 max-w-text">
            El envío por correo todavía no está activo. Mientras tanto, cada edición se publica en{' '}
            <Inside href="/boletin">la página del boletín</Inside> y también podés seguir el sitio por <Inside href="/feed.xml">RSS</Inside>
            .
          </p>
        )}
      </Page>
    </Band>
  </section>
);
