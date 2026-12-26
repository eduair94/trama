import { Assistant } from '@/components/assistant';
import { HelpBox, LineTerms } from '@/components/blocks';
import { Box, Bullets, Columns, Heading, Inside, Phone, Small } from '@/components/ui';
import { NATIONAL_LINE } from '@/content/help';
import { staticMetadata } from '@/lib/metadata';
import { paysForAnswers } from '@/lib/settings';

export const metadata = staticMetadata('/asistente');

/** One for each thing the site knows about: the answer to all of them is in its pages. */
const SAMPLES = [
  '¿Cómo pido hora con un psiquiatra en mi mutualista?',
  '¿Qué papeles piden para la pensión por invalidez?',
  '¿Pueden internar a alguien sin su acuerdo?',
  '¿Qué grupos hay para familiares?',
  '¿A dónde llamo por un problema con las drogas?',
  '¿Qué se prometió sobre el cierre del Vilardebó?',
];

export default function AssistantPage() {
  return (
    <>
      <Heading title="Preguntale a Trama">
        <p>Una inteligencia artificial busca en este sitio, te contesta y te muestra de qué página lo sacó.</p>
        <p>
          Para hablar con una persona: <Phone inline number={NATIONAL_LINE.number} />. <LineTerms />
        </p>
      </Heading>
      <Columns
        aside={
          <>
            <HelpBox />
            <Box title="Qué puede y qué no" tone="wash">
              <Bullets
                items={[
                  'Contesta sobre servicios, trámites, derechos, beneficios, psiquiatras, compromisos y noticias de Uruguay.',
                  'No diagnostica, no recomienda tratamientos ni profesionales y no hace de terapeuta.',
                  'Puede equivocarse. Antes de decidir algo, leé la página que enlaza.',
                ]}
              />
            </Box>
            <Box title="Quién lee lo que escribís">
              <p>
                Trama no lo guarda. La empresa que elijas para escribir la respuesta recibe tu pregunta y lo que se habló antes, y lo trata
                según sus condiciones. Sea cual sea, un programa de Trama revisa la respuesta y saca los teléfonos, las cifras y los enlaces
                que no estén en el sitio.
              </p>
              <Small>
                Las conversaciones quedan en tu navegador, y podés descargarlas o borrarlas.{' '}
                <Inside href="/privacidad#asistente">Más sobre privacidad</Inside>
              </Small>
            </Box>
          </>
        }
      >
        <Assistant samples={SAMPLES} phones={<HelpBox />} paid={paysForAnswers()} />
      </Columns>
    </>
  );
}
