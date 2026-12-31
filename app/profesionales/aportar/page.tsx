import type { Metadata } from 'next';
import { Doors, MayBeTold, NotForHelp, PageIndex } from '@/components/blocks';
import { Field, input, MailBox, Radios, Trap } from '@/components/forms';
import { PostForm } from '@/components/post-form';
import { Box, Bullets, Button, Columns, Heading, Inside, Mail, Notice, Section } from '@/components/ui';
import { CONTRIBUTIONS, isContribution, type Contribution } from '@/lib/contributions';
import { pageMetadata } from '@/lib/metadata';
import { one, textFor, type Search } from '@/lib/requests';
import { SITE } from '@/lib/site';
import { visitorIfKnown } from '@/lib/visitor';

const PATH = '/profesionales/aportar';
const PARTS = {
  'que-sirve': 'Qué podés aportar',
  formulario: 'Mandalo desde acá',
  despues: 'Qué hacemos con lo que mandes',
};
const ERRORS: Record<string, string> = {
  mensaje: 'contanos un poco más, con diez letras alcanza.',
  correo: 'revisá la dirección, o dejala vacía.',
  limite: 'hubo demasiados mensajes seguidos. Probá en diez minutos.',
};
const KINDS = Object.fromEntries(Object.entries(CONTRIBUTIONS).map(([key, { label }]) => [key, label]));
/** The same address with the answer already chosen, down where it is sent. */
const DOORS = Object.entries(CONTRIBUTIONS).map(([key, { label, about }]) => [`${PATH}?tipo=${key}#formulario`, label, about] as const);

export async function generateMetadata({ searchParams }: { searchParams: Search }): Promise<Metadata> {
  const estado = one((await searchParams).estado);
  return pageMetadata(PATH, textFor(ERRORS, estado) ? { title: 'Error: Aportar' } : {});
}

export default async function Contribute({ searchParams }: { searchParams: Search }) {
  const search = await searchParams;
  const mail = (await visitorIfKnown())?.email;
  const estado = one(search.estado);
  const tipo = one(search.tipo);
  const chosen: Contribution = isContribution(tipo) ? tipo : 'correccion';
  const error = textFor(ERRORS, estado);
  return (
    <>
      <Heading title="Aportá lo que sabés" trail={{ section: '/profesionales', label: 'Para profesionales', path: PATH }} symbol="carta">
        <p>
          Si trabajás en salud mental, contanos qué está mal, qué falta o qué publicaste. Alcanza con unas líneas, y no hace falta
          registrarse.
        </p>
      </Heading>
      <Columns
        first={<PageIndex sections={PARTS} />}
        aside={
          <>
            <Box title="Si preferís el correo">
              <p>
                Escribí a <Mail address={SITE.mail} /> y poné:
              </p>
              <Bullets
                items={[
                  'De qué página, servicio o tema se trata.',
                  'Qué cambiarías o sumarías.',
                  'Un enlace o un documento que lo muestre.',
                  'En qué trabajás y si querés que te nombremos.',
                ]}
              />
            </Box>
            <Box title="Antes de mandar" tone="wash">
              <Bullets
                items={[
                  'No mandes datos de pacientes ni cuentes un caso, tampoco sin el nombre.',
                  'Es voluntario: Trama no tiene fines de lucro, no recibe dinero de nadie y no paga por aportar.',
                  'No publicamos publicidad, y nadie paga por figurar.',
                ]}
              />
            </Box>
            <NotForHelp />
          </>
        }
      >
        {estado === 'enviado' && (
          <div className="mb-5">
            <Notice>Recibimos tu aporte. Gracias por tomarte el tiempo.</Notice>
          </div>
        )}
        {error && (
          <div className="mb-5">
            <Notice tone="alert">No se envió: {error}</Notice>
          </div>
        )}
        <Section id="que-sirve" title={PARTS['que-sirve']}>
          <p className="max-w-text">
            Los textos del sitio los escribe una inteligencia artificial con fuentes públicas. Mucho de lo que ves en tu trabajo no está en
            ninguna. Elegí por dónde empezar:
          </p>
          <Doors doors={DOORS} two />
          <p className="max-w-text">
            Para leer una página entera con ojo clínico, mirá <Inside href="/profesionales/revisar">cómo revisar una página</Inside>. Si
            estás por elegir un tema de tesis, <Inside href="/investigacion/que-falta">qué falta investigar en Uruguay</Inside>.
          </p>
        </Section>
        <Section id="formulario" title={PARTS.formulario}>
          <PostForm action="/api/aportar" className="max-w-text space-y-3">
            {/* Whoever comes from one of the doors finds it chosen, also without a new page. */}
            <Radios key={chosen} legend="¿Qué querés aportar?" name="tipo" options={KINDS} checked={chosen} />
            <Field
              label="Contanos"
              hint="Si es sobre una página del sitio, decinos cuál. Si algo puede poner en riesgo a una persona, empezá con la palabra URGENTE."
              error={estado === 'mensaje' ? ERRORS.mensaje : undefined}
            >
              {(ids) => (
                <textarea
                  {...ids}
                  name="mensaje"
                  required
                  minLength={10}
                  maxLength={4000}
                  rows={7}
                  placeholder="En la página de depresión falta…"
                  className={input}
                />
              )}
            </Field>
            <Field label="Enlace o DOI" hint="Donde se pueda comprobar: una página, un documento, un artículo. Podés dejarlo vacío.">
              {(ids) => (
                <input {...ids} name="enlace" maxLength={500} placeholder="https://doi.org/10…" inputMode="url" className={input} />
              )}
            </Field>
            <Field label="En qué trabajás" hint="Podés dejarlo vacío.">
              {(ids) => (
                <input {...ids} name="trabajo" maxLength={200} placeholder="Psicología en un centro comunitario" className={input} />
              )}
            </Field>
            <Field
              label="Correo"
              hint={`${mail ? 'Es el de tu cuenta, para responderte. Podés cambiarlo o borrarlo.' : 'Sólo si querés que te respondamos.'} No lo publicamos.`}
              error={estado === 'correo' ? ERRORS.correo : undefined}
            >
              {(ids) => <MailBox {...ids} defaultValue={mail} pattern=".+@.+\..+" title="Con esta forma: nombre@correo.com" />}
            </Field>
            <Field label="Tu nombre" hint="Sólo si querés que te nombremos cuando usemos tu aporte. Vacío, no decimos quién fue.">
              {(ids) => (
                <input {...ids} name="nombre" maxLength={200} placeholder="Nombre y apellido" autoComplete="name" className={input} />
              )}
            </Field>
            <Trap />
            <MayBeTold />
            <Button strong>Mandar aporte</Button>
          </PostForm>
        </Section>
        <Section id="despues" title={PARTS.despues}>
          <Bullets
            items={[
              'Lo lee una persona y lo compara con una fuente pública. Lo que no se puede comprobar no se publica como un hecho.',
              <>
                Si había un error, lo corregimos y lo anotamos en <Inside href="/correcciones">Correcciones</Inside>.
              </>,
              <>
                El <Inside href="/investigacion">catálogo</Inside> se arma solo con los repositorios de las universidades, del país y de
                otros, PubMed, OpenAlex, la Revista de Psiquiatría del Uruguay, la Revista Médica del Uruguay y ResearchGate. Si tu trabajo
                no está en ninguno, puede servir igual como fuente de una página.
              </>,
              'No decimos que revisaste ni que avalás el sitio.',
            ]}
          />
          <p>
            Acá contamos <Inside href="/como-trabajamos">cómo trabajamos</Inside> y quién responde por el sitio.
          </p>
        </Section>
      </Columns>
    </>
  );
}
