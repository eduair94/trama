import type { Metadata } from 'next';
import { MayBeTold, NotForHelp } from '@/components/blocks';
import { Field, input, MailBox, Radios, Trap } from '@/components/forms';
import { PostForm } from '@/components/post-form';
import { Button, Columns, Heading, Mail, Notice, Outside } from '@/components/ui';
import { pageMetadata } from '@/lib/metadata';
import { one, textFor, type Search } from '@/lib/requests';
import { SITE } from '@/lib/site';
import { visitorIfKnown } from '@/lib/visitor';

const ERRORS: Record<string, string> = {
  mensaje: 'contanos un poco más, con diez letras alcanza.',
  correo: 'revisá la dirección, o dejala vacía.',
  limite: 'hubo demasiados mensajes seguidos. Probá en diez minutos.',
};

const KINDS = {
  error: 'Avisar un error o pedir una corrección',
  novedad: 'Mandar una novedad, un llamado o un curso',
  otro: 'Otra cosa',
};

/** Only for who comes from the page that asks for it. */
const REVIEW = { revision: 'Contar qué encontré al revisar una página, como profesional de la salud' };

export async function generateMetadata({ searchParams }: { searchParams: Search }): Promise<Metadata> {
  const estado = one((await searchParams).estado);
  return pageMetadata('/contacto', textFor(ERRORS, estado) ? { title: 'Error: Contacto' } : {});
}

export default async function Contact({ searchParams }: { searchParams: Search }) {
  const search = await searchParams;
  const estado = one(search.estado);
  const sobre = one(search.sobre);
  const reviews = one(search.tipo) === 'revision';
  const error = textFor(ERRORS, estado);
  const about = sobre.startsWith('/') ? sobre.slice(0, 300) : '';
  // What is told about a ward is published without saying who wrote: whoever wants an answer writes their address.
  const mail = about.startsWith('/internacion') ? undefined : (await visitorIfKnown())?.email;
  return (
    <>
      <Heading path="/contacto" title="Contacto">
        <p>Para avisar un error, mandar una novedad de tu institución o preguntar por el sitio.</p>
      </Heading>
      <Columns
        aside={
          <>
            <NotForHelp />
            <p>
              Si preferís el correo, escribí a <Mail address={SITE.mail} />. También podés abrir un{' '}
              <Outside href={`${SITE.repo}/issues`}>aviso público en GitHub</Outside>.
            </p>
            <p>No mandes datos de salud tuyos ni de otra persona.</p>
            <p>Responsable del sitio: {SITE.responsible}.</p>
          </>
        }
      >
        <div className="max-w-text space-y-5">
          {estado === 'enviado' && <Notice>Recibimos tu mensaje. Gracias.</Notice>}
          {error && <Notice tone="alert">No se envió: {error}</Notice>}
          <PostForm action="/api/contacto" className="space-y-3">
            <Radios
              legend="¿Qué querés hacer?"
              name="tipo"
              options={reviews ? { ...REVIEW, ...KINDS } : KINDS}
              checked={reviews ? 'revision' : 'error'}
            />
            <Field label="Página" hint="Si es sobre una página del sitio, su dirección. Podés dejarlo vacío.">
              {(ids) => (
                <input {...ids} name="sobre" defaultValue={about} maxLength={300} placeholder="tramasalud.uy/ayuda" className={input} />
              )}
            </Field>
            <Field label="Mensaje" error={estado === 'mensaje' ? ERRORS.mensaje : undefined}>
              {(ids) => (
                <textarea
                  {...ids}
                  name="mensaje"
                  required
                  minLength={10}
                  maxLength={4000}
                  rows={7}
                  placeholder="El teléfono de la guardia cambió: ahora es…"
                  className={input}
                />
              )}
            </Field>
            <Field
              label="Correo"
              hint={
                mail
                  ? 'Es el de tu cuenta, para responderte. Podés cambiarlo o borrarlo.'
                  : 'Sólo si querés que te respondamos. Podés dejarlo vacío.'
              }
              error={estado === 'correo' ? ERRORS.correo : undefined}
            >
              {(ids) => (
                // The pattern asks for the same as the server, so a wrong address does not cost the message already written.
                <MailBox {...ids} defaultValue={mail} pattern=".+@.+\..+" title="Con esta forma: nombre@correo.com" />
              )}
            </Field>
            <Trap />
            <MayBeTold />
            <Button strong>Enviar</Button>
          </PostForm>
        </div>
      </Columns>
    </>
  );
}
