import { Emergency, HelpBox } from '@/components/blocks';
import { MoreHelp, NotDiagnosis } from '@/components/about-health';
import { Letters, SubjectList } from '@/components/subjects';
import { Columns, Heading, Inside, Section } from '@/components/ui';
import { staticMetadata } from '@/lib/metadata';
import { letterId, subjectsByLetter } from '@/lib/subjects';

export const metadata = staticMetadata('/indice');

export default function SubjectIndex() {
  const letters = subjectsByLetter();
  return (
    <>
      <Heading path="/indice" title="Todos los temas, de la A a la Z" symbol="libro">
        <p>Trastornos, adicciones, derechos y beneficios en una sola lista, también con los nombres que se usan todos los días.</p>
        <p>
          ¿No está lo que buscás? <Inside href="/buscar">Buscalo con tus palabras</Inside>.
        </p>
      </Heading>
      <Columns
        first={<HelpBox />}
        aside={
          <>
            <Emergency />
            <MoreHelp />
            <NotDiagnosis about="/indice" />
          </>
        }
      >
        <Letters letters={letters.map(([letter]) => letter)} />
        {letters.map(([letter, subjects]) => (
          <Section key={letter} id={letterId(letter)} title={letter} className="mt-6">
            <SubjectList subjects={subjects} />
          </Section>
        ))}
      </Columns>
    </>
  );
}
