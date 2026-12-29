import type { Metadata } from 'next';
import { NotForHelp } from '@/components/blocks';
import { Checks, Field, input, Radios, Trap } from '@/components/forms';
import { DEPARTMENT_OPTIONS } from '@/components/jobs';
import { PostForm } from '@/components/post-form';
import { Body, Box, Bullets, Button, Heading, Inside, Notice, Section, Small } from '@/components/ui';
import { today } from '@/lib/dates';
import { JOB_KINDS, PROFESSIONS } from '@/lib/jobs';
import { pageMetadata } from '@/lib/metadata';
import { one, textFor, type Search } from '@/lib/requests';

const PATH = '/trabajo/publicar';
const ERRORS: Record<string, string> = {
  datos: 'falta el puesto, la institución, qué se hace o cómo anotarse.',
  profesion: 'marcá al menos una profesión.',
  enlace: 'revisá el enlace. Tiene que empezar con https://',
  cierre: 'revisá la fecha de cierre: tiene que ser de hoy en adelante y dentro de un año.',
  contacto: 'revisá tu correo, por ejemplo nombre@institucion.uy.',
  limite: 'hubo demasiados envíos seguidos. Probá en diez minutos.',
};

export async function generateMetadata({ searchParams }: { searchParams: Search }): Promise<Metadata> {
  const estado = one((await searchParams).estado);
  return pageMetadata(PATH, textFor(ERRORS, estado) ? { title: 'Error: Publicar una oferta' } : {});
}

export default async function Publish({ searchParams }: { searchParams: Search }) {
  const estado = one((await searchParams).estado);
  const error = textFor(ERRORS, estado);
  const wrong = (state: string) => (estado === state ? ERRORS[state] : undefined);
  return (
    <>
      <Heading title="Publicá una oferta de trabajo" trail={{ section: '/trabajo', label: 'Trabajo', path: PATH }} symbol="carta">
        <p>
          Para instituciones y equipos de Uruguay que buscan a alguien que trabaje en salud mental. Es gratis y no hace falta registrarse.
        </p>
      </Heading>
      <Body>
        {estado === 'enviada' && (
          <div className="mb-8">
            <Notice>Recibimos la oferta. Cuando esté publicada te escribimos.</Notice>
          </div>
        )}
        {error && (
          <div className="mb-8">
            <Notice tone="alert">No se envió: {error}</Notice>
          </div>
        )}
        <Section id="formulario" title="La oferta">
          <PostForm action="/api/trabajo/publicar" className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-x-14">
            <div className="space-y-5">
              <Field label="Puesto y lugar" hint="Es el título con el que sale.">
                {(ids) => (
                  <input
                    {...ids}
                    name="puesto"
                    required
                    minLength={8}
                    maxLength={110}
                    placeholder="Psicóloga/o para un centro diurno en Salto"
                    className={input}
                  />
                )}
              </Field>
              <Field label="Institución">
                {(ids) => (
                  <input
                    {...ids}
                    name="institucion"
                    required
                    minLength={2}
                    maxLength={120}
                    autoComplete="organization"
                    placeholder="Centro Diurno del Litoral"
                    className={input}
                  />
                )}
              </Field>
              <Field
                label="Una página tuya"
                hint="El aviso, la web de la institución o una red social. Se publica, y sirve para que se sepa quién ofrece."
                error={wrong('enlace')}
              >
                {(ids) => (
                  <input
                    {...ids}
                    type="url"
                    name="enlace"
                    required
                    maxLength={500}
                    placeholder="https://institucion.uy/llamados"
                    className={input}
                  />
                )}
              </Field>
              <Checks legend="Para qué profesiones" name="profesion" options={PROFESSIONS} checked={[]} inline />
              <Radios legend="Tipo de trabajo" name="clase" options={JOB_KINDS} checked="atencion" inline />
              <Checks legend="Dónde (vacío si es a distancia)" name="donde" options={DEPARTMENT_OPTIONS} checked={[]} inline />
            </div>
            <div className="space-y-5">
              <Field
                label="Qué se hace y qué se pide"
                hint="Horas, sueldo, requisitos. Una oferta que dice el sueldo recibe mejores respuestas."
              >
                {(ids) => (
                  <textarea
                    {...ids}
                    name="detalle"
                    required
                    minLength={30}
                    maxLength={1200}
                    rows={7}
                    placeholder="Atención individual y talleres con personas adultas. 20 horas por semana, de mañana. Sueldo: 45.000 pesos nominales. Se pide título habilitado y un año de experiencia."
                    className={input}
                  />
                )}
              </Field>
              <Field label="Cómo anotarse" hint="El correo, el teléfono o el formulario donde presentarse. Se publica.">
                {(ids) => (
                  <textarea
                    {...ids}
                    name="anotarse"
                    required
                    minLength={6}
                    maxLength={400}
                    rows={3}
                    placeholder="Mandá tu currículum a seleccion@institucion.uy con el asunto «Centro diurno»."
                    className={input}
                  />
                )}
              </Field>
              <Field label="Hasta cuándo" hint="Vacío, la sacamos a los 45 días." error={wrong('cierre')}>
                {(ids) => <input {...ids} type="date" name="cierre" min={today()} className={input} />}
              </Field>
              <Field label="Tu correo" hint="Para avisarte cuando salga. No se publica, y lo borramos al año." error={wrong('contacto')}>
                {(ids) => (
                  <input
                    {...ids}
                    type="email"
                    name="contacto"
                    required
                    autoComplete="email"
                    placeholder="nombre@institucion.uy"
                    className={input}
                  />
                )}
              </Field>
              <Trap />
              <Small>
                Para cambiarla o sacarla antes, escribinos desde <Inside href="/contacto?sobre=/trabajo">Contacto</Inside>.
              </Small>
              <Button strong>Mandar la oferta</Button>
            </div>
          </PostForm>
        </Section>
        <div className="mt-8 grid grid-cols-1 gap-5 md:mt-11 md:grid-cols-3">
          <Box title="Qué pasa después">
            <Bullets
              items={[
                'La lee una persona de Trama. Puede llevar unos días.',
                'Si va, sale en la lista y por correo a quienes pidieron avisos de esa profesión.',
                'Te escribimos cuando está publicada, con el enlace para compartirla.',
              ]}
            />
          </Box>
          <Box title="Qué no publicamos" tone="wash">
            <Bullets
              items={[
                'Trabajo sin pago que no sea una práctica o un voluntariado dicho como tal.',
                'Ofertas que piden plata, o datos de salud de quien se presenta.',
                'Avisos de quien ofrece su consulta. Para eso está la lista de servicios.',
              ]}
            />
            <p>Nadie paga por figurar ni por salir primero.</p>
          </Box>
          <NotForHelp />
        </div>
      </Body>
    </>
  );
}
