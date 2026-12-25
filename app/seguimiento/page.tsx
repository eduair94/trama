import Link from 'next/link';
import { SymbolTile } from '@/components/symbols';
import { Body, Card, Day, Heading, StatusMark } from '@/components/ui';
import { PROCESSES } from '@/content/processes';
import { today } from '@/lib/dates';
import { staticMetadata } from '@/lib/metadata';
import { deadlines, processStatus } from '@/lib/processes';

export const metadata = staticMetadata('/seguimiento');

export default function Tracking() {
  const day = today();
  return (
    <>
      <Heading title="Seguimiento">
        <p>Las noticias duran un día y los plazos duran años. Acá queda anotado quién se comprometió a qué, para cuándo y qué lo prueba.</p>
      </Heading>
      <Body>
        <ul className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {PROCESSES.map((process) => {
            const next = deadlines([process], day)[0];
            return (
              <li key={process.slug} className="flex">
                <Card className="w-full min-w-0 gap-3">
                  <div className="flex flex-wrap items-start gap-4">
                    <SymbolTile name={process.symbol} />
                    <h2 className="min-w-0 flex-1 basis-[10rem] text-h2">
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
                </Card>
              </li>
            );
          })}
        </ul>
      </Body>
    </>
  );
}
