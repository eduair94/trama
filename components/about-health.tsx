import type { ReactNode } from 'react';
import { Doors, Report } from './blocks';
import { Box, Section } from './ui';

/* What the pages of a disorder, an addiction or a crisis say about themselves, and where they lead. */

/** What a page about health must say about itself. */
export const NotDiagnosis = ({ about, children }: { about: string; children?: ReactNode }) => (
  <Box title="Qué es esta página" tone="wash">
    <p>Información para orientarte. No sirve para diagnosticar ni reemplaza una consulta: el tratamiento lo decidís con un profesional.</p>
    {children}
    <p>
      <Report about={about} alone>
        Corregir o sumar algo
      </Report>
    </p>
  </Box>
);

/** The other doors, from any of these pages. */
const DOORS = [
  ['/ayuda#atenderte', 'Cómo pedir atención', 'En tu prestador, y en cuánto tiempo te tienen que ver.'],
  ['/beneficios', 'Beneficios', 'Boletos, subsidios, pensiones, trabajo y estudio.'],
  ['/beneficios/con-tu-psiquiatra', 'Trámites con tu psiquiatra', 'Cómo empezarlos en la consulta.'],
  ['/guia', 'Derechos', 'Consentimiento, internación e historia clínica.'],
] as const;
export const MoreHelp = () => (
  <Section title="También puede servirte">
    <Doors doors={DOORS} />
  </Section>
);
