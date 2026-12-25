import Link from 'next/link';
import { NATIONAL_LINE } from '@/content/help';
import { NAV, SITE } from '@/lib/site';
import type { ReactNode } from 'react';
import type { Edition } from '@/lib/newsletter';
import { accountsOpen } from '@/lib/identity';
import { mailReady } from '@/lib/settings';
import { Mark } from './symbols';
import { Menu } from './menu';
import { NavLinks } from './nav-links';
import { Field, input, Radios, Trap } from './forms';
import { PostForm } from './post-form';
import { Band, Button, Details, Inside, Outside, Page, Phone, Small } from './ui';

/** Pages with something to read that do not fit in the row of the header. */
const MORE = [
  { href: '/consulta', label: 'Tu consulta' },
  { href: '/familias', label: 'Para familiares' },
  { href: '/apps', label: 'Apps' },
  { href: '/guia', label: 'Derechos y trámites' },
  { href: '/ley-de-salud-mental', label: 'Ley de Salud Mental' },
  { href: '/tratamientos', label: 'Tratamientos' },
  { href: '/profesionales', label: 'Profesionales' },
  { href: '/boletin', label: 'Boletín' },
];
const ACCOUNT = { href: '/cuenta', label: 'Mi cuenta' };
const CURRENT = 'bg-blue text-cream hover:bg-blue';
/** One with enlarged text. */
const TWO_COLUMNS = 'grid grid-cols-[repeat(auto-fit,minmax(min(7.5rem,100%),1fr))]';
/** Every section in the same letter. One that needs two lines still fits in the height of a finger. */
const IN_MENU = 'flex min-h-11 w-full items-center rounded-control px-2 font-display text-body leading-[1.2] hover:bg-wash';

/** A drawing beside the help button; where the header folds it is in the menu. */
const AccountLink = () => (
  <Link
    href="/cuenta"
    prefetch={false}
    aria-label="Mi cuenta"
    title="Mi cuenta"
    className="my-1.5 flex min-h-11 w-11 items-center justify-center rounded-control hover:bg-wash lg:order-last folded:hidden"
  >
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true" className="size-6">
      <path d="M12 3.5a4.2 4.2 0 1 0 .1 0M4 21c.6-5 3.6-7.5 8-7.5s7.4 2.5 8 7.5" />
    </svg>
  </Link>
);

const HelpLink = () => (
  <Link
    href="/ayuda"
    className="press my-1.5 mr-2 flex min-h-11 items-center rounded-control bg-yellow px-3.5 font-display font-bold text-night hover:underline max-[24rem]:mr-0 max-[24rem]:rounded-r-none max-[24rem]:px-3 max-[24rem]:active:before:right-0 sm:px-5 lg:order-last lg:mr-5"
  >
    Pedir ayuda
  </Link>
);

/** It stays in sight while the page moves, so that help is always one tap away. When it does not, see `pinned`. */
export const Header = () => (
  <header data-chrome className="top-0 z-20 border-b-3 border-wash bg-surface pinned:sticky">
    <div className="mx-auto flex max-w-page flex-wrap items-stretch lg:flex-nowrap lg:gap-5 lg:pl-5">
      <Menu first={<HelpLink />}>
        <nav aria-label="Secciones">
          {/* As low as a finger allows, so that every section is in sight on a phone without moving the menu. */}
          <ul className={`${TWO_COLUMNS} px-2 py-0.5 not-low:block`}>
            <NavLinks links={NAV} className={IN_MENU} currentClassName={`${CURRENT} font-bold`} />
          </ul>
          <ul className={`${TWO_COLUMNS} border-t border-hair px-2 py-0.5`}>
            <NavLinks links={accountsOpen() ? [...MORE, ACCOUNT] : MORE} className={IN_MENU} currentClassName={`${CURRENT} font-bold`} />
          </ul>
        </nav>
      </Menu>
      <Link
        href="/"
        className="flex flex-1 items-center gap-2 px-2 py-2.5 font-display text-h2 font-bold max-[24rem]:px-1.5 sm:gap-2.5 sm:px-5 lg:flex-none lg:px-0"
      >
        <Mark className="size-8.5" />
        Trama
      </Link>
      {accountsOpen() && <AccountLink />}
      <HelpLink />
      <nav aria-label="Secciones" className="basis-full border-t border-hair lg:grow lg:basis-auto lg:border-0 folded:hidden">
        <ul className="flex h-full flex-wrap px-2.5 lg:px-0">
          <NavLinks
            links={NAV}
            className="flex min-h-11 items-center rounded-control px-1.5 font-display text-small hover:bg-wash lg:my-1.5 lg:px-2.5 lg:text-body"
            currentClassName={CURRENT}
          />
        </ul>
      </nav>
    </div>
  </header>
);

/** Every page of the site by what the reader comes for, so that nobody reads one long list. */
const footer = () => ({
  'Si necesitás ayuda': [
    { href: '/ayuda', label: 'Cómo pedir ayuda' },
    { href: '/adicciones', label: 'Adicciones' },
    { href: '/trastornos', label: 'Trastornos' },
    { href: '/servicios', label: 'Servicios' },
    { href: '/psiquiatras', label: 'Psiquiatras' },
    { href: '/apps', label: 'Apps' },
    { href: '/recursos', label: 'Webs y recursos' },
  ],
  'Beneficios y derechos': [
    { href: '/beneficios', label: 'Beneficios' },
    { href: '/guia', label: 'Derechos y trámites' },
    { href: '/ley-de-salud-mental', label: 'Ley de Salud Mental' },
    { href: '/consulta', label: 'Tu consulta' },
    { href: '/familias', label: 'Para familiares' },
  ],
  'Qué está pasando': [
    { href: '/noticias', label: 'Noticias' },
    { href: '/seguimiento', label: 'Seguimiento' },
    { href: '/tratamientos', label: 'Tratamientos' },
    { href: '/datos', label: 'Datos' },
    { href: '/investigacion', label: 'Investigación' },
    { href: '/profesionales', label: 'Profesionales' },
    { href: '/boletin', label: 'Boletín' },
  ],
  Trama: [
    { href: '/como-trabajamos', label: 'Cómo trabajamos' },
    { href: '/correcciones', label: 'Correcciones' },
    { href: '/contacto', label: 'Contacto' },
    { href: '/privacidad', label: 'Privacidad' },
    { href: '/accesibilidad', label: 'Accesibilidad' },
    { href: '/feed.xml', label: 'RSS' },
    ...(accountsOpen() ? [ACCOUNT] : []),
  ],
});

/** Whole rows of a list of links: they need no line under each one until it is pointed at. */
const FooterLinks = ({ links }: { links: { href: string; label: string }[] }) => (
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
        <nav aria-label="Todo el sitio" className="mt-8">
          {/* On a phone four lines that open: the whole list would be longer than most pages. */}
          <div className="md:hidden">
            {Object.entries(footer()).map(([title, links]) => (
              <Details key={title} summary={title}>
                <FooterLinks links={links} />
              </Details>
            ))}
          </div>
          <ul className="grid grid-cols-4 gap-x-8 max-md:hidden">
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
            <Radios legend="Edición" name="edicion" options={SUBSCRIBE_TO} checked={edition} inline onBlue />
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
