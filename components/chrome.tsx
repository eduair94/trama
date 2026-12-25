import Link from 'next/link';
import { NAV, SITE } from '@/lib/site';
import type { Edition } from '@/lib/newsletter';
import { mailReady } from '@/lib/settings';
import { Mark } from './symbols';
import { Menu } from './menu';
import { NavLinks } from './nav-links';
import { Field, input, Radios, Trap } from './forms';
import { PostForm } from './post-form';
import { Button, Inside, Outside, Page, Small } from './ui';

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
const CURRENT = 'bg-blue text-cream hover:bg-blue';
/** One with enlarged text. */
const TWO_COLUMNS = 'grid grid-cols-[repeat(auto-fit,minmax(min(7.5rem,100%),1fr))]';
const IN_MENU = 'flex min-h-11 w-full items-center px-3 font-sans hover:bg-wash';

const HelpLink = () => (
  <Link
    href="/ayuda"
    className="flex min-h-[3.5rem] items-center border-l-3 border-line bg-yellow px-3.5 font-sans font-bold text-night hover:underline sm:px-5 lg:order-last"
  >
    Pedir ayuda
  </Link>
);

/** It stays in sight while the page moves, so that help is always one tap away. When it does not, see `pinned`. */
export const Header = () => (
  <header data-chrome className="top-0 z-20 border-b-3 border-line bg-paper pinned:sticky">
    <div className="mx-auto flex max-w-page flex-wrap items-stretch lg:flex-nowrap lg:gap-5 lg:pl-5">
      <Menu first={<HelpLink />}>
        <nav aria-label="Secciones">
          {/* As low as a finger allows, so that every section is in sight on a phone without moving the menu. */}
          <ul className={`${TWO_COLUMNS} px-2 py-0.5 not-low:block`}>
            <NavLinks links={NAV} className={`${IN_MENU} text-body`} currentClassName={`${CURRENT} font-bold`} />
          </ul>
          <ul className={`${TWO_COLUMNS} border-t border-hair px-2 py-0.5`}>
            <NavLinks links={MORE} className={`${IN_MENU} text-small`} currentClassName={`${CURRENT} font-bold`} />
          </ul>
        </nav>
      </Menu>
      <Link
        href="/"
        className="flex flex-1 items-center gap-2 px-2 py-2.5 font-sans text-h2 font-bold sm:gap-2.5 sm:px-5 lg:flex-none lg:px-0"
      >
        <Mark className="size-8.5" />
        Trama
      </Link>
      <HelpLink />
      <nav aria-label="Secciones" className="basis-full border-t border-hair lg:grow lg:basis-auto lg:border-0 folded:hidden">
        <ul className="flex h-full flex-wrap px-2.5 lg:px-0">
          <NavLinks
            links={NAV}
            className="flex min-h-11 items-center px-1.5 font-sans text-small hover:bg-wash lg:px-2.5 lg:text-body"
            currentClassName={CURRENT}
          />
        </ul>
      </nav>
    </div>
  </header>
);

const FOOTER = [
  ...MORE,
  { href: '/como-trabajamos', label: 'Cómo trabajamos' },
  { href: '/correcciones', label: 'Correcciones' },
  { href: '/contacto', label: 'Contacto' },
  { href: '/privacidad', label: 'Privacidad' },
  { href: '/accesibilidad', label: 'Accesibilidad' },
  { href: '/feed.xml', label: 'RSS' },
];

export const Footer = () => (
  <footer data-chrome className="border-t-3 border-line py-8 font-sans text-small">
    <Page className="grid gap-6 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:gap-14">
      <div className="stack max-w-text">
        <p>
          Trama reúne información pública y enlaza siempre a la fuente. Los textos los escribe una IA con controles automáticos. Todavía no
          los revisa un profesional de la salud.
        </p>
        <p>Informa y no atiende: no reemplaza una consulta.</p>
        <p>
          Responsable: {SITE.responsible}. Código abierto en <Outside href={SITE.repo}>GitHub</Outside>. Textos y datos propios con licencia{' '}
          <Outside href={SITE.license}>CC BY 4.0</Outside>.
        </p>
        <p className="text-muted">Hecho con amor pensando en T. Si algún día visitas este sitio, espero sepas que nunca dejé de amarte.</p>
      </div>
      <nav aria-label="Sobre el sitio">
        {/* The margin takes back the air of the 44 px targets, so the first link is level with the text. As many columns as fit. */}
        <ul className="-my-3 columns-[8rem] gap-x-6">
          {FOOTER.map((link) => (
            <li key={link.href}>
              <Inside href={link.href} alone>
                {link.label}
              </Inside>
            </li>
          ))}
        </ul>
      </nav>
    </Page>
  </footer>
);

const SUBSCRIBE_TO: Record<Edition, string> = { general: 'General', profesional: 'Para profesionales de la salud' };

/** The newsletter form, or how to follow the site while mail is not set up. */
export const Subscribe = ({ error, edition = 'general' }: { error?: string; edition?: Edition }) => (
  <section aria-labelledby="suscribirse" className="border-t-3 border-line bg-blue py-9 text-cream" id="boletin">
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
            <Button className="border-cream bg-cream font-bold text-night hover:bg-cream hover:underline">Suscribirme</Button>
          </div>
          <Small>
            Te mandamos un correo para confirmar. Te das de baja con un clic.{' '}
            <Inside plain href="/privacidad">
              Qué guardamos
            </Inside>
          </Small>
        </PostForm>
      ) : (
        <p className="mt-3 max-w-text">
          El envío por correo todavía no está activo. Mientras tanto, cada edición se publica en{' '}
          <Inside plain href="/boletin">
            la página del boletín
          </Inside>{' '}
          y también podés seguir el sitio por{' '}
          <Inside plain href="/feed.xml">
            RSS
          </Inside>
          .
        </p>
      )}
    </Page>
  </section>
);
