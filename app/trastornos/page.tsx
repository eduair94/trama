import { ConcernShelves, MoreHelp, NotDiagnosis } from '@/components/concern';
import { Emergency, HelpBox } from '@/components/blocks';
import { Columns, Heading } from '@/components/ui';
import { staticMetadata } from '@/lib/metadata';

export const metadata = staticMetadata('/trastornos');

export default function Disorders() {
  return (
    <>
      <Heading title="Trastornos y momentos difíciles">
        <p>
          Elegí lo que te pasa, o lo que le pasa a alguien cercano. En cada tema: por dónde empezar en Uruguay, dónde atenderse, grupos de
          apoyo y recursos.
        </p>
        <p className="mt-2">No hace falta tener un diagnóstico para consultar.</p>
      </Heading>
      <Columns
        aside={
          <>
            <HelpBox />
            <Emergency />
            <MoreHelp />
            <NotDiagnosis about="/trastornos" />
          </>
        }
      >
        <ConcernShelves section="trastornos" />
      </Columns>
    </>
  );
}
