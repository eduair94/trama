import type { Metadata } from 'next';
import { Filters } from '@/components/filters';
import { JobAlert, JobList } from '@/components/jobs';
import { Body, Box, Bullets, Details, Heading, Inside, Notice, Outside, Section } from '@/components/ui';
import { choicesOf, listOf, namesOf } from '@/lib/filters';
import { JOB_DEPARTMENTS, jobFiltersFrom, jobKindKeys, JOB_KINDS, jobsAt, openJobs, professionKeys, PROFESSIONS } from '@/lib/jobs';
import { pageMetadata } from '@/lib/metadata';
import { one, textFor, type Search } from '@/lib/requests';
import { readableJobSources } from '@/lib/sources';
import { plural } from '@/lib/text';

const DONE: Record<string, string> = {
  pendiente: 'Te mandamos un correo con un enlace para confirmar. Si no aparece en unos minutos, mirá en correo no deseado.',
  confirmada: 'Listo. Si hoy hay ofertas para vos, te llegan en un rato; las demás, cuando aparezcan.',
  baja: 'Listo, te diste de baja y borramos tu correo.',
};
const FAILED: Record<string, { field: 'mail' | 'professions' | 'all'; says: string }> = {
  correo: { field: 'mail', says: 'revisá la dirección, por ejemplo nombre@correo.com.' },
  profesion: { field: 'professions', says: 'marcá al menos una profesión.' },
  limite: { field: 'all', says: 'hubo demasiados intentos seguidos. Probá de nuevo en diez minutos.' },
  repetido: {
    field: 'all',
    says: 'ya pidieron varias veces la confirmación para ese correo. Buscala en correo no deseado o probá mañana.',
  },
  lleno: { field: 'all', says: 'hoy no podemos mandar más confirmaciones. Probá mañana.' },
  'sin-correo': { field: 'all', says: 'el envío por correo todavía no está activo.' },
  vencida: { field: 'all', says: 'ese enlace ya no sirve. Volvé a pedir los avisos y te mandamos otro.' },
};

export async function generateMetadata({ searchParams }: { searchParams: Search }): Promise<Metadata> {
  const search = await searchParams;
  return pageMetadata('/trabajo', {
    index: !Object.keys(jobFiltersFrom(search)).length,
    ...(Object.hasOwn(FAILED, one(search.estado)) && { title: 'Error: Trabajo' }),
  });
}

export default async function Jobs({ searchParams }: { searchParams: Search }) {
  const search = await searchParams;
  const filters = jobFiltersFrom(search);
  const estado = one(search.estado);
  const jobs = openJobs(filters);
  const done = textFor(DONE, estado);
  const sources = readableJobSources();
  const isNarrowed = Object.keys(filters).length > 0;
  return (
    <>
      <Heading path="/trabajo" title="Trabajo en salud mental" symbol="persona">
        <p>
          Llamados, concursos y suplencias para psiquiatras, profesionales de la psicología y quienes trabajan en salud mental en Uruguay,
          juntos en una lista.
        </p>
        <p>
          ¿Tenés un trastorno mental y buscás empleo de cualquier tipo? Es <Inside href="/trabajar-con-un-trastorno">otra página</Inside>.
        </p>
        <p>
          <Inside href="#avisos" alone>
            Avisame de las nuevas
          </Inside>
        </p>
      </Heading>
      <Body>
        {done && (
          <div className="mb-5">
            <Notice>{done}</Notice>
          </div>
        )}
        <Section id="ofertas" title={jobs.length ? plural(jobs.length, 'oferta abierta', 'ofertas abiertas') : 'Ofertas abiertas'}>
          <Filters
            action="/trabajo"
            filters={filters}
            addressOf={jobsAt}
            questions={[
              { unmeasured: true, name: 'profesion', title: 'Profesión', none: 'Todas', groups: [{ options: choicesOf(PROFESSIONS) }] },
              {
                unmeasured: true,
                name: 'clase',
                title: 'Tipo de trabajo',
                none: 'Cualquiera',
                groups: [{ options: choicesOf(JOB_KINDS) }],
              },
              { unmeasured: true, name: 'donde', title: 'Dónde', none: 'Todo el país', groups: [{ options: namesOf(JOB_DEPARTMENTS) }] },
            ]}
          />
          {jobs.length ? (
            <JobList jobs={jobs} />
          ) : (
            <p>
              {isNarrowed ? 'Hoy no hay ofertas con esos filtros.' : 'Hoy no encontramos ofertas abiertas.'} Dejanos tu correo y te avisamos
              cuando aparezca una: <Inside href="#avisos">recibir avisos</Inside>.
              {isNarrowed && (
                <>
                  {' '}
                  También podés <Inside href="/trabajo">ver todas</Inside>.
                </>
              )}
            </p>
          )}
        </Section>
        <div className="tiles mt-5">
          <Box title="¿Tu institución busca a alguien?">
            <p>
              Publicar es gratis y no hace falta registrarse. Una persona de Trama lee la oferta antes de que salga, y después le llega por
              correo a quienes pidieron avisos de esa profesión.
            </p>
            <p>
              <Inside href="/trabajo/publicar" alone>
                Mandar una oferta
              </Inside>
            </p>
          </Box>
          <Box title="De dónde salen" tone="wash">
            <p>
              Un programa lee varias veces por día {sources.length} páginas y resume cada aviso con IA. Antes de anotarte, confirmá todo en
              las bases.
            </p>
            <p>
              No está todo: ASSE, por ejemplo, no deja que un programa lea su{' '}
              <Outside href="https://rrhh.asse.com.uy/">portal de llamados</Outside>. Miralo aparte.
            </p>
          </Box>
        </div>
        <div className="mt-3">
          <Details summary="Qué páginas leemos">
            <Bullets
              items={sources.map((source) => (
                <Outside key={source.id} href={source.home}>
                  {source.name}
                </Outside>
              ))}
            />
          </Details>
        </div>
      </Body>
      <JobAlert
        error={Object.hasOwn(FAILED, estado) ? FAILED[estado] : undefined}
        wants={{
          professions: professionKeys.filter((key) => listOf(filters.profesion).includes(key)),
          kinds: jobKindKeys.filter((key) => listOf(filters.clase).includes(key)),
          departments: [...listOf(filters.donde)],
        }}
      />
    </>
  );
}
