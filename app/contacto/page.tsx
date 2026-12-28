import type { Metadata } from 'next';
import { Field, input, Radios, Trap } from '@/components/forms';
import { PostForm } from '@/components/post-form';
import { Box, Button, Columns, Heading, Mail, Notice, Outside, Small } from '@/components/ui';
import { NATIONAL_LINE } from '@/content/help';
import { pageMetadata } from '@/lib/metadata';
import { one, textFor, type Search } from '@/lib/requests';
import { SITE } from '@/lib/site';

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
  return (
    <>
      <Heading path="/contacto" title="Contacto">
        <p>Para avisar un error, mandar una novedad de tu institución o preguntar por el sitio.</p>
      </Heading>
      <Columns
        aside={
          <>
            <Box tone="yellow" title="Esto no es para pedir ayuda">
              <p>
                Puede pasar un día hasta que alguien lo lea. Si necesitás hablar ahora, llamá al {NATIONAL_LINE.number}, o al{' '}
                {NATIONAL_LINE.mobile} desde el celular.
              </p>
            </Box>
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
          <PostForm action="/api/contacto" className="space-y-5">
            <Radios
              legend="¿Qué querés hacer?"
              name="tipo"
              options={reviews ? { ...REVIEW, ...KINDS } : KINDS}
              checked={reviews ? 'revision' : 'error'}
            />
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
            <Trap />
            <Small>
              Si es sobre un lugar de internación, podemos contarlo en su ficha sin decir quién escribió. Si no querés, decilo en el
              mensaje.
            </Small>
            <Button strong>Enviar</Button>
          </PostForm>
        </div>
      </Columns>
    </>
  );
}
