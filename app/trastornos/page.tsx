import { MoreHelp, NotDiagnosis } from '@/components/about-health';
import { ConcernShelves } from '@/components/concern';
import { Emergency, HelpBox } from '@/components/blocks';
import { Columns, Heading, Inside } from '@/components/ui';
import { staticMetadata } from '@/lib/metadata';

export const metadata = staticMetadata('/trastornos');

export default function Disorders() {
  return (
    <>
      <Heading path="/trastornos" title="Trastornos y momentos difíciles" symbol="sol">
        <p>
          Elegí lo que te pasa, o lo que le pasa a alguien cercano. En cada tema: por dónde empezar en Uruguay, dónde atenderse, grupos de
          apoyo y recursos.
        </p>
        <p>
          No hace falta tener un diagnóstico para consultar. Si buscás otra cosa, mirá{' '}
          <Inside href="/indice">los temas de la A a la Z</Inside>.
        </p>
      </Heading>
      <Columns
        first={<HelpBox />}
        aside={
          <>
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
