import { SymbolTile } from '@/components/symbols';
import { Body, Day, Entries, Entry, Heading, StatusMark, TitleLink } from '@/components/ui';
import { PROCESSES } from '@/content/processes';
import { today } from '@/lib/dates';
import { staticMetadata } from '@/lib/metadata';
import { deadlines, processStatus } from '@/lib/processes';

export const metadata = staticMetadata('/seguimiento');

export default function Tracking() {
  const day = today();
  return (
    <>
      <Heading path="/seguimiento" title="Seguimiento" symbol="reloj">
        <p>Las noticias duran un día y los plazos duran años. Acá queda anotado quién se comprometió a qué, para cuándo y qué lo prueba.</p>
      </Heading>
      <Body>
        <Entries className="md:grid-cols-2">
          {PROCESSES.map((process) => {
            const next = deadlines([process], day)[0];
            return (
              <Entry key={process.slug} className="flex min-w-0 flex-col">
                <div className="flex flex-wrap items-start gap-4">
                  <SymbolTile name={process.symbol} />
                  <div className="min-w-0 flex-1 basis-[10rem] pt-1.5">
                    <TitleLink href={`/seguimiento/${process.slug}`}>{process.title}</TitleLink>
                  </div>
                </div>
                <p className="pb-3">{process.summary}</p>
                <div className="mt-auto border-t border-hair pt-3">
                  {next && (
                    <p className="mb-1">
                      {next.status === 'late' ? 'Pendiente' : 'Próximo'}: {next.milestone.title}, <Day day={next.milestone.date} />
                      {next.milestone.estimated && ' (fecha estimada)'}
                    </p>
                  )}
                  <StatusMark status={processStatus(process, day)} />
                </div>
              </Entry>
            );
          })}
        </Entries>
      </Body>
    </>
  );
}
