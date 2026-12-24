import type { Metadata } from 'next';
import { Button, Field, Heading, input, Notice, Outside, Page } from '@/components/ui';
import { NATIONAL_LINE } from '@/content/help';
import { SITE } from '@/lib/site';

type Search = Promise<{ estado?: string; sobre?: string }>;
const ERRORS: Record<string, string> = {
  mensaje: 'contanos un poco más, con diez letras alcanza.',
  correo: 'revisá la dirección, o dejala vacía.',
  limite: 'hubo demasiados mensajes seguidos. Probá en diez minutos.',
};

export async function generateMetadata({ searchParams }: { searchParams: Search }): Promise<Metadata> {
  const { estado = '' } = await searchParams;
  return {
    title: estado in ERRORS ? 'Error: Contacto' : 'Contacto',
    description: 'Avisar un error, mandar una novedad o hacer una consulta sobre el sitio.',
    alternates: { canonical: '/contacto' },
  };
}

export default async function Contact({ searchParams }: { searchParams: Search }) {
  const { estado = '', sobre = '' } = await searchParams;
  const about = sobre.startsWith('/') ? sobre.slice(0, 300) : '';
  return (
    <>
      <Heading title="Contacto">
        <p>Para avisar un error, mandar una novedad de tu institución o preguntar por el sitio.</p>
      </Heading>
      <Page className="grid max-w-page gap-9 py-8 md:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] md:gap-14">
        <div className="max-w-text space-y-5">
          {estado === 'enviado' && <Notice>Recibimos tu mensaje. Gracias.</Notice>}
          {ERRORS[estado] && <Notice tone="alert">No se envió: {ERRORS[estado]}</Notice>}
          <form action="/api/contacto" method="post" className="space-y-5">
            <fieldset>
              <legend className="font-bold">¿Qué querés hacer?</legend>
              {[
                ['error', 'Avisar un error o pedir una corrección'],
                ['novedad', 'Mandar una novedad, un llamado o un curso'],
                ['otro', 'Otra cosa'],
              ].map(([value, label]) => (
                <label key={value} className="flex min-h-11 items-center gap-2.5">
                  <input type="radio" name="tipo" value={value} defaultChecked={value === 'error'} className="size-5 accent-blue" />
                  {label}
                </label>
              ))}
            </fieldset>
            <Field label="Página" hint="Si es sobre una página del sitio, su dirección. Podés dejarlo vacío.">
              {(ids) => <input {...ids} name="sobre" defaultValue={about} maxLength={300} className={input} />}
            </Field>
            <Field label="Mensaje" error={estado === 'mensaje' ? ERRORS.mensaje : undefined}>
              {(ids) => <textarea {...ids} name="mensaje" required minLength={10} maxLength={4000} rows={7} className={input} />}
            </Field>
            <Field
              label="Correo"
              hint="Sólo si querés que te respondamos. Podés dejarlo vacío."
              error={estado === 'correo' ? ERRORS.correo : undefined}
            >
              {(ids) => (
                // The pattern asks for the same as the server, so a wrong address does not cost the message already written.
                <input
                  {...ids}
                  type="email"
                  name="correo"
                  autoComplete="email"
                  pattern=".+@.+\..+"
                  title="Con esta forma: nombre@ejemplo.com"
                  className={input}
                />
              )}
            </Field>
            <div hidden>
              <label>
                No completar <input name="sitio" tabIndex={-1} autoComplete="off" />
              </label>
            </div>
            <Button strong>Enviar</Button>
          </form>
        </div>
        <div className="space-y-6">
          <section className="border-3 border-line bg-yellow p-5 text-night">
            <h2 className="text-h3">Este formulario no es para pedir ayuda</h2>
            <p className="mt-2">
              Puede pasar un día hasta que alguien lo lea. Si necesitás hablar ahora, llamá al {NATIONAL_LINE.number}, o al{' '}
              {NATIONAL_LINE.mobile} desde el celular.
            </p>
          </section>
          <p>
            No mandes datos de salud tuyos ni de otra persona. También podés abrir un{' '}
            <Outside href={`${SITE.repo}/issues`}>aviso público en GitHub</Outside>.
          </p>
          <p>Responsable del sitio: {SITE.responsible}.</p>
        </div>
      </Page>
    </>
  );
}
