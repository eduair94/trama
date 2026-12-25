import Link from 'next/link';
import { NAV, SITE } from '@/lib/site';
import type { Edition } from '@/lib/newsletter';
import { mailReady } from '@/lib/settings';
import { Mark } from './symbols';
import { NavLinks } from './nav-links';
import { Field, input, Radios, Trap } from './forms';
import { PostForm } from './post-form';
import { Button, Inside, Outside, Page, Small } from './ui';

export const Header = () => (
  <header data-chrome className="border-b-3 border-line">
    <div className="mx-auto flex max-w-page flex-wrap items-stretch md:flex-nowrap md:gap-5 md:pl-5">
      <Link href="/" className="flex flex-1 items-center gap-2.5 px-5 py-2.5 font-sans text-h2 font-bold md:flex-none md:px-0">
        <Mark className="size-8.5" />
        Trama
      </Link>
      <Link
        href="/ayuda"
        className="flex min-h-14 items-center border-line bg-yellow px-5 font-sans font-bold text-night hover:underline max-md:border-l-3 md:order-last md:border-l-3"
      >
        Pedir ayuda
      </Link>
      <nav aria-label="Secciones" className="basis-full border-t border-hair md:grow md:basis-auto md:border-0">
        <ul className="flex flex-wrap justify-between px-2.5 md:h-full md:justify-start md:px-0">
          <NavLinks
            links={NAV}
            className="flex min-h-11 items-center px-1.5 font-sans text-small hover:bg-wash md:px-2.5 md:text-body"
            currentClassName="bg-blue text-cream hover:bg-blue"
          />
        </ul>
      </nav>
    </div>
  </header>
);

const FOOTER = [
  { href: '/guia', label: 'Derechos y trámites' },
  { href: '/tratamientos', label: 'Tratamientos' },
  { href: '/profesionales', label: 'Para profesionales' },
  { href: '/boletin', label: 'Boletín' },
  { href: '/como-trabajamos', label: 'Cómo trabajamos' },
  { href: '/correcciones', label: 'Correcciones' },
  { href: '/contacto', label: 'Contacto' },
  { href: '/privacidad', label: 'Privacidad' },
  { href: '/accesibilidad', label: 'Accesibilidad' },
  { href: '/feed.xml', label: 'RSS' },
];

export const Footer = () => (
  <footer data-chrome className="border-t-3 border-line py-8 font-sans text-small">
    <Page className="grid gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:gap-14">
      <div className="max-w-text space-y-2.5">
        <p>
          Trama reúne información pública y enlaza siempre a la fuente. Los textos los escribe una IA con controles automáticos. Todavía no
          los revisa un profesional de la salud.
        </p>
        <p>Informa y no atiende: no reemplaza una consulta.</p>
        <p>
          Responsable: {SITE.responsible}. Código abierto en <Outside href={SITE.repo}>GitHub</Outside>. Textos y datos propios con licencia{' '}
          <Outside href={SITE.license}>CC BY 4.0</Outside>.
        </p>
      </div>
      <nav aria-label="Sobre el sitio">
        <ul className="grid grid-cols-2 gap-x-6 md:grid-cols-1">
          {FOOTER.map((link) => (
            <li key={link.href}>
              <Inside href={link.href} alone>
                {link.label}
              </Inside>
            </li>
          ))}
        </ul>
      </nav>
      <p className="text-muted md:col-span-2">
        Hecho con amor pensando en T. Si algún día visitas este sitio, espero sepas que nunca dejé de amarte.
      </p>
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
        <PostForm action="/api/suscripcion" className="mt-4 grid max-w-text gap-4">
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
