import { Checks, Field, input, Trap } from '@/components/forms';
import { PostForm } from '@/components/post-form';
import { Band, Button, Details, Entries, Entry, Inside, Page, Small, StatusMark, TitleLink } from '@/components/ui';
import type { Wants } from '@/lib/job-alerts';
import {
  closingOf,
  jobPath,
  JOB_DEPARTMENTS,
  JOB_KINDS,
  placeOf,
  PROFESSIONS,
  professionsOf,
  statusOf,
  type Job,
  type JobKind,
} from '@/lib/jobs';
import { mailReady } from '@/lib/settings';

export const DEPARTMENT_OPTIONS = Object.fromEntries(JOB_DEPARTMENTS.map((name) => [name, name]));

/** When an offer closes: the shape and the red only repeat what the words say. */
export const Closing = ({ job }: { job: Job }) => (
  <p className="flex flex-wrap items-center gap-x-3">
    <strong>{closingOf(job)}</strong>
    {statusOf(job) === 'soon' && <StatusMark status="soon" />}
  </p>
);

/** What the shared words of a list of offers are: who hires, where and for whom. */
export const JobList = ({ jobs }: { jobs: Job[] }) => (
  <Entries two>
    {jobs.map((job) => (
      <Entry key={job.id}>
        <TitleLink href={jobPath(job)} level={3} prefetch={false}>
          {job.title}
        </TitleLink>
        <p>
          {job.employer}. {placeOf(job)}.
        </p>
        <Closing job={job} />
        <Small muted>
          {professionsOf(job)}. {JOB_KINDS[job.kind as JobKind]}.
        </Small>
      </Entry>
    ))}
  </Entries>
);

/** The form of the alert, on a field of its own. */
export const JobAlert = ({ error, wants }: { error?: { field: 'mail' | 'professions' | 'all'; says: string }; wants: Partial<Wants> }) => (
  <section aria-labelledby="avisos">
    <Band tone="blue" strip className="pt-10 pb-14 md:pt-14 md:pb-16">
      <Page>
        <h2 id="avisos" className="text-h2">
          Recibí las ofertas por correo
        </h2>
        {mailReady() ? (
          <PostForm action="/api/trabajo/avisos" className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 md:grid-rows-[auto_1fr] md:gap-x-14">
            <div className="space-y-4">
              <p>Te escribimos sólo cuando aparece algo para vos, y una vez por día como máximo. No hace falta registrarse.</p>
              <Field label="Tu correo" error={error?.field === 'mail' ? error.says : undefined}>
                {(ids) => (
                  <input
                    {...ids}
                    type="email"
                    name="correo"
                    required
                    autoComplete="email"
                    placeholder="nombre@correo.com"
                    className={input}
                  />
                )}
              </Field>
            </div>
            <div className="space-y-4 md:col-start-2 md:row-span-2 md:row-start-1">
              <Checks legend="Tu profesión" name="profesion" options={PROFESSIONS} checked={wants.professions ?? []} inline />
              {error && error.field !== 'mail' && (
                <p role="alert" className="font-bold">
                  Error: {error.says}
                </p>
              )}
              <Details summary="Elegir tipo de trabajo y departamento">
                <Small>Si no marcás nada, te avisamos de todos.</Small>
                <Checks legend="Tipo de trabajo" name="clase" options={JOB_KINDS} checked={wants.kinds ?? []} inline />
                <Checks legend="Dónde" name="donde" options={DEPARTMENT_OPTIONS} checked={wants.departments ?? []} inline />
              </Details>
            </div>
            <div className="space-y-4">
              <Trap />
              <Button onField>Avisame</Button>
              <Small>
                Te mandamos un correo para confirmar. Para cambiar lo que elegiste, volvé a llenar esto. Te das de baja con un clic.{' '}
                <Inside href="/privacidad#avisos-de-trabajo">Qué guardamos</Inside>
              </Small>
            </div>
          </PostForm>
        ) : (
          <p className="mt-3 max-w-text">El envío por correo todavía no está activo. Mientras tanto, podés mirar esta lista.</p>
        )}
      </Page>
    </Band>
  </section>
);
