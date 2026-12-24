import Link from 'next/link';
import { NAV, SITE } from '@/lib/site';
import { mailReady } from '@/lib/settings';
import { Mark } from './symbols';
import { NavLinks } from './nav-links';
import { Button, Field, input, Outside, Page } from './ui';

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
            className="flex min-h-11 items-center px-1.5 font-sans text-small hover:bg-wash md:px-3.5 md:text-body"
            currentClassName="bg-blue text-cream hover:bg-blue"
          />
        </ul>
      </nav>
    </div>
  </header>
);

const FOOTER = [
  { href: '/tratamientos', label: 'Tratamientos' },
  { href: '/como-trabajamos', label: 'Cómo trabajamos' },
  { href: '/correcciones', label: 'Correcciones' },
  { href: '/contacto', label: 'Contacto' },
  { href: '/privacidad', label: 'Privacidad' },
  { href: '/accesibilidad', label: 'Accesibilidad' },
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
          <Outside href="https://creativecommons.org/licenses/by/4.0/deed.es">CC BY 4.0</Outside>.
        </p>
      </div>
      <nav aria-label="Sobre el sitio">
        <ul className="grid grid-cols-2 gap-x-6 md:grid-cols-1">
          {FOOTER.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="inline-flex min-h-11 items-center link">
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <a href="/feed.xml" className="inline-flex min-h-11 items-center link">
              RSS
            </a>
          </li>
        </ul>
      </nav>
      <p className="text-muted md:col-span-2">
        Hecho con amor pensando en T. Si algún día visitas este sitio, espero sepas que nunca dejé de amarte.
      </p>
    </Page>
  </footer>
);

/** The newsletter form, or how to follow the site while mail is not set up. */
export const Subscribe = ({ error, edition = 'general' }: { error?: string; edition?: string }) => (
  <section aria-labelledby="suscribirse" className="border-t-3 border-line bg-blue py-9 text-cream" id="boletin">
    <Page>
      <h2 id="suscribirse" className="text-h2">
        Lo importante de la semana, los viernes
      </h2>
      {mailReady() ? (
        <form action="/api/suscripcion" method="post" className="mt-4 grid max-w-text gap-4">
          <Field label="Tu correo" error={error}>
            {(ids) => <input {...ids} type="email" name="correo" required autoComplete="email" className={input} />}
          </Field>
          <fieldset>
            <legend className="font-bold">Edición</legend>
            <div className="flex flex-wrap gap-x-6">
              {[
                ['general', 'General'],
                ['profesional', 'Para profesionales de la salud'],
              ].map(([value, label]) => (
                <label key={value} className="flex min-h-11 items-center gap-2">
                  <input type="radio" name="edicion" value={value} defaultChecked={value === edition} className="size-5 accent-yellow" />
                  {label}
                </label>
              ))}
            </div>
          </fieldset>
          {/* People leave it empty; form-filling bots do not. */}
          <div hidden>
            <label>
              No completar <input name="sitio" tabIndex={-1} autoComplete="off" />
            </label>
          </div>
          <div>
            <Button className="border-cream bg-cream font-bold text-night hover:bg-cream hover:underline">Suscribirme</Button>
          </div>
          <p className="font-sans text-small">
            Te mandamos un correo para confirmar. Te das de baja con un clic.{' '}
            <Link href="/privacidad" className="link-plain">
              Qué guardamos
            </Link>
          </p>
        </form>
      ) : (
        <p className="mt-3 max-w-text">
          El envío por correo todavía no está activo. Mientras tanto, cada edición se publica en{' '}
          <Link href="/boletin" className="link-plain">
            la página del boletín
          </Link>{' '}
          y también podés seguir el sitio por{' '}
          <a href="/feed.xml" className="link-plain">
            RSS
          </a>
          .
        </p>
      )}
    </Page>
  </section>
);
