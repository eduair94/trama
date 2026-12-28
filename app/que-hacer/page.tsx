import { HelpBox, PageIndex } from '@/components/blocks';
import { MoreHelp, NotDiagnosis } from '@/components/about-health';
import { ConcernDoors, SituationCards } from '@/components/situation';
import { Columns, Heading, Inside, Section } from '@/components/ui';
import { SITUATIONS } from '@/content/situations';
import { staticMetadata } from '@/lib/metadata';

export const metadata = staticMetadata('/que-hacer');

const PARTS = {
  ahora: 'Si está pasando ahora',
  trastornos: 'Trastornos y momentos difíciles',
  adicciones: 'Adicciones',
};

export default function WhatToDo() {
  return (
    <>
      <Heading path="/que-hacer" title="Qué hacer" symbol="persona">
        <p>
          Guías paso a paso para una crisis en casa, un trastorno o una adicción. Elegí si te pasa a vos o a alguien cercano: lo que
          conviene hacer no es lo mismo.
        </p>
        <p>Cada paso dice por qué sirve y de dónde sale.</p>
      </Heading>
      <Columns
        first={
          <>
            <HelpBox />
            <PageIndex sections={PARTS} />
          </>
        }
        aside={
          <>
            <MoreHelp />
            <NotDiagnosis about="/que-hacer" />
          </>
        }
      >
        <Section id="ahora" title={PARTS.ahora}>
          <SituationCards situations={SITUATIONS} />
          <p className="max-w-text">
            Si es un miedo muy fuerte que llega de golpe, con el corazón acelerado y falta de aire, mirá{' '}
            <Inside href="/trastornos/ataques-de-panico">ataques de pánico</Inside>.
          </p>
        </Section>
        <Section id="trastornos" title={PARTS.trastornos}>
          <p className="max-w-text">Por dónde empezar, dónde atenderse y cómo acompañar. No hace falta tener un diagnóstico.</p>
          <ConcernDoors section="trastornos" />
        </Section>
        <Section id="adicciones" title={PARTS.adicciones}>
          <p className="max-w-text">Por dónde empezar, a qué teléfono llamar y qué puede hacer la familia.</p>
          <ConcernDoors section="adicciones" />
        </Section>
      </Columns>
    </>
  );
}
