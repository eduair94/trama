import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Report } from '@/components/blocks';
import { Closing } from '@/components/jobs';
import { Box, Columns, Dialable, Heading, Inside, JsonLd, Notice, Outside, Section, Small } from '@/components/ui';
import { closingOf, isGone, isOpen, jobBySlug, JOB_KINDS, jobPath, jobsAt, lastDay, placeOf, professionsOf } from '@/lib/jobs';
import { longDate } from '@/lib/dates';
import { several } from '@/lib/filters';
import { pageMetadata } from '@/lib/metadata';
import { jobData } from '@/lib/structured';
import { sourceName } from '@/lib/sources';
import { clip } from '@/lib/text';

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const job = jobBySlug((await params).slug);
  if (!job) return { title: 'No encontramos esa oferta' };
  return pageMetadata(jobPath(job), {
    title: job.title,
    description: clip(`${job.employer}. ${placeOf(job)}. ${closingOf(job)}. ${job.summary}`, 165),
    index: isOpen(job),
  });
}

export default async function JobPage({ params }: Props) {
  const job = jobBySlug((await params).slug);
  if (!job) notFound();
  const path = jobPath(job);
  const open = isOpen(job);
  return (
    <>
      {open && !job.source && <JsonLd data={jobData(job)} />}
      <Heading title={job.title} trail={{ section: '/trabajo', label: 'Trabajo', path }} symbol="persona">
        <p>
          {job.employer}. {placeOf(job)}.
        </p>
      </Heading>
      <Columns
        aside={
          <>
            <Box title="Que no se te pase la próxima">
              <p>Te avisamos por correo cuando aparece una oferta para tu profesión.</p>
              <p>
                <Inside href={`${jobsAt({ profesion: several(job.professions) })}#avisos`} alone strong={!open}>
                  Avisame
                </Inside>
              </p>
            </Box>
            <Box title="Antes de anotarte" tone="wash">
              {job.source ? (
                <p>
                  Este resumen lo hizo un programa con IA a partir del aviso y puede tener errores. Valen las bases, que publica quien
                  contrata.
                </p>
              ) : (
                <p>Nos la mandó la institución. La leímos antes de publicarla, y no comprobamos las condiciones del trabajo.</p>
              )}
              <p>Trama no participa en la selección ni recibe dinero por mostrarla.</p>
              <p>
                <Report about={path} alone>
                  Avisar un error
                </Report>
              </p>
            </Box>
          </>
        }
      >
        {!open && (
          <div className="mb-8">
            <Notice tone="alert">
              {isGone(job)
                ? 'Esta oferta ya no está publicada donde la encontramos.'
                : job.closes_on
                  ? `Esta oferta cerró el ${longDate(job.closes_on)}.`
                  : `Sacamos esta oferta de la lista el ${longDate(lastDay(job))}: no encontramos hasta cuándo estaba abierta.`}
            </Notice>
          </div>
        )}
        <Section id="resumen" title="De qué se trata">
          {open && <Closing job={job} />}
          <p className="max-w-text">{job.summary}</p>
          <Small>
            <strong>Para:</strong> {professionsOf(job)}. <strong>Tipo:</strong> {JOB_KINDS[job.kind]}.
            {job.reference && (
              <>
                {' '}
                <strong>Llamado:</strong> {job.reference}.
              </>
            )}
          </Small>
          {open && !job.closes_on && (
            <Small>
              No encontramos en el aviso hasta cuándo se puede. Miralo en las bases: puede cerrar antes de que la saquemos de acá.
            </Small>
          )}
        </Section>
        <Section id="anotarse" title="Cómo anotarse">
          {job.apply && (
            <p className="max-w-text wrap-anywhere whitespace-pre-line">
              <Dialable>{job.apply}</Dialable>
            </p>
          )}
          <p>
            <Outside href={job.url} alone>
              {job.source ? 'Ver las bases y anotarse' : 'Ver la página de la institución'}
            </Outside>
          </p>
          {job.source && <Small muted>Fuente: {sourceName(job.source)}</Small>}
        </Section>
      </Columns>
    </>
  );
}
