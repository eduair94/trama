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
        <p>Elegí lo que te pasa, o lo que le pasa a alguien cercano. No hace falta tener un diagnóstico.</p>
        <p>
          ¿No está? Mirá <Inside href="/indice">todos los temas, de la A a la Z</Inside>.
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
