import type { Metadata } from 'next';
import Link from 'next/link';
import { Symbol } from '@/components/symbols';
import { Day, Heading, Page, StatusMark } from '@/components/ui';
import { PROCESSES } from '@/content/processes';
import { today } from '@/lib/dates';
import { deadlines, processStatus } from '@/lib/processes';

export const metadata: Metadata = {
  title: 'Seguimiento de compromisos',
  description: 'Lo que se prometió sobre salud mental en Uruguay: quién, qué, para cuándo y qué lo prueba.',
  alternates: { canonical: '/seguimiento' },
};

export default function Tracking() {
  const day = today();
  return (
    <>
      <Heading title="Seguimiento">
        <p>Las noticias duran un día y los plazos duran años. Acá queda anotado quién se comprometió a qué, para cuándo y qué lo prueba.</p>
      </Heading>
      <Page className="py-8">
        <ul className="grid gap-5 md:grid-cols-2">
          {PROCESSES.map((process) => {
            const next = deadlines([process], day)[0];
            return (
              <li key={process.slug} className="flex">
                <article className="flex w-full flex-col gap-3 border-3 border-line p-5">
                  <div className="flex items-start gap-4">
                    <Symbol name={process.symbol} className="size-11 shrink-0 border-2 border-line p-1" />
                    <h2 className="text-h2">
                      <Link href={`/seguimiento/${process.slug}`} className="hover:underline">
                        {process.title}
                      </Link>
                    </h2>
                  </div>
                  <p>{process.summary}</p>
                  <div className="mt-auto border-t border-hair pt-3">
                    {next && (
                      <p className="mb-1">
                        {next.status === 'late' ? 'Pendiente' : 'Próximo'}: {next.milestone.title}, <Day day={next.milestone.date} />
                        {next.milestone.estimated && ' (fecha estimada)'}
                      </p>
                    )}
                    <StatusMark status={processStatus(process, day)} />
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </Page>
    </>
  );
}
