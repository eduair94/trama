import { MapBox, SaidList, TriedMark } from '@/components/ai';
import { Doors, HelpBox, Report, WayList } from '@/components/blocks';
import { Filters } from '@/components/filters';
import { Box, Bullets, Columns, Day, Footnote, Heading, Inside, Row, Section } from '@/components/ui';
import { AI_CONCLUSIONS } from '@/content/ai-conclusions';
import { AI_CHECKED_ON, IN_URUGUAY, TRIED_HOW, triedKeys, USES } from '@/content/ai-uses';
import { CONDITIONS, STUDIES, studiesAddress } from '@/lib/ai-studies';
import { articlePath, articlesAbout } from '@/lib/articles';
import { choicesOf } from '@/lib/filters';
import { staticMetadata } from '@/lib/metadata';
import { ALL, GUIDE_PATH, PATTERNS_PATH } from '@/lib/schizophrenia-studies';
import { thousands } from '@/lib/text';

export const metadata = staticMetadata('/investigacion/ia');

const USES_DOOR = [
  '/investigacion/ia/usos',
  'Uso por uso',
  `${USES.length} usos, con qué encontraron los estudios y qué no se sabe.`,
] as const;
/** For whoever works in mental health or does research. */
const DOORS = [
  ['/investigacion/ia/antes-de-usar', 'Antes de usar una', 'Diez preguntas para quien la vende y las normas de Uruguay.'],
  ['/investigacion/ia/resultado-positivo', 'Calculadora', 'Cuántos avisos de una prueba son correctos.'],
  ['/investigacion/ia/mapa', 'Mapa de estudios', `${thousands(STUDIES.length)} trabajos en gráficos: cuánto, dónde y cómo se probó.`],
  ['/investigacion/ia/conclusiones', 'Nuestras hipótesis', `${AI_CONCLUSIONS.length} ideas para probar, cada una con sus límites.`],
  ['/investigacion/ia/tesis', 'Hacer una tesis', 'Ideas, pasos para Uruguay y una bibliografía comentada.'],
  ['/investigacion/ia/estudios', 'Buscador', 'Estudios por condición, tipo y forma de prueba.'],
  [GUIDE_PATH, 'Esquizofrenia y cámaras', `${ALL.works} estudios sobre la cara, la mirada, el cuerpo, la voz y las palabras.`],
  [PATTERNS_PATH, 'Sus estudios, uno por uno', 'Buscador con archivos para Excel, Zotero y Mendeley.'],
] as const;

/** Words that the news use one for another. */
const WORDS = [
  ['Visión por computadora', 'Un programa mira una foto o un video y mide algo: la mirada, un gesto, un movimiento.'],
  ['Realidad aumentada', 'El teléfono o unas gafas agregan una imagen a lo que la persona ve. Puede usar IA o no.'],
  ['Realidad virtual', 'Un visor tapa el mundo y muestra otro. Puede usar IA o no.'],
  ['Visión aumentada', 'No encontramos una definición única. Acá la usamos para las dos ideas: la IA que mira y la imagen que se agrega.'],
] as const;

export default function AiHub() {
  const articles = articlesAbout('/investigacion/ia');
  return (
    <>
      <Heading
        title="Inteligencia artificial en salud mental: qué se probó y qué no"
        trail={{ section: '/investigacion', label: 'Investigación', path: '/investigacion/ia' }}
        symbol="escalera"
        tone="black"
      >
        <p>
          Cámaras que miran la cara, realidad aumentada, chatbots y programas que avisan de un riesgo. Leímos qué se publicó en el mundo y
          qué hay en Uruguay.
        </p>
        <p>Ninguna de estas herramientas reemplaza una consulta. Un resultado no es un diagnóstico.</p>
      </Heading>
      <Columns
        aside={
          <>
            <HelpBox />
            <MapBox />
            <Box title="Qué quiere decir cada palabra">
              <dl className="space-y-3">
                {WORDS.map(([word, means]) => (
                  <div key={word}>
                    <dt className="font-bold">{word}</dt>
                    <dd>{means}</dd>
                  </div>
                ))}
              </dl>
            </Box>
          </>
        }
      >
        <Section id="en-corto" title="En corto">
          <Bullets
            items={[
              'La IA que mira a la persona acierta en muchos estudios. Casi nunca se prueba en otro lugar ni se compara con no usarla.',
              'La realidad aumentada para fobias tiene ensayos con sorteo. Casi ninguno usa IA.',
              'En promedio, los chatbots pueden bajar un poco los síntomas. No sabemos si son seguros para una persona en crisis.',
              'Avisar de un riesgo no alcanza: alguien tiene que responder al aviso.',
              'No encontramos una herramienta de IA con resultados publicados en pacientes de salud mental de Uruguay.',
            ]}
          />
        </Section>
        <Section id="entender" title="Si querés entender el tema">
          <Doors
            doors={[USES_DOOR, ...articles.map(({ slug, heading, description }) => [articlePath(slug), heading, description] as const)]}
            two
          />
        </Section>
        <Section id="trabajar" title="Si trabajás o investigás en salud mental">
          <Doors doors={DOORS} two />
        </Section>
        <Section id="como-se-probo" title="Cómo se probó cada uso">
          <p className="max-w-text">Más escalones llenos quiere decir una prueba más exigente. No quiere decir que funcione.</p>
          <ul>
            {triedKeys.toReversed().map((tried) => {
              const uses = USES.filter((use) => use.tried === tried);
              return (
                uses.length > 0 && (
                  <Row key={tried}>
                    <h3>
                      <TriedMark tried={tried} />
                    </h3>
                    <p className="max-w-text">{TRIED_HOW[tried].means}</p>
                    <WayList ways={uses.map(({ id, title }) => [`/investigacion/ia/usos#${id}`, title])} />
                  </Row>
                )
              );
            })}
          </ul>
        </Section>
        <Section id="uruguay" title="Qué encontramos en Uruguay">
          <SaidList said={IN_URUGUAY} />
        </Section>
        <Section id="hipotesis" title="Lo que aparece al cruzar los estudios">
          <p className="max-w-text">Son hipótesis nuestras. Cada una dice qué estaba publicado y por qué puede estar mal.</p>
          <WayList ways={AI_CONCLUSIONS.slice(0, 4).map(({ id, title }) => [`/investigacion/ia/conclusiones#${id}`, title])} />
          <Inside href="/investigacion/ia/conclusiones" alone strong>
            Ver las {AI_CONCLUSIONS.length}
          </Inside>
        </Section>
        <Section id="buscar" title="Buscar un estudio">
          <Filters
            action="/investigacion/ia/estudios"
            filters={{}}
            addressOf={studiesAddress}
            search={{ label: 'Título, autor o revista', example: 'Autismo, eye tracking, phobia…' }}
            questions={[{ name: 'condicion', title: 'Condición', none: 'Todas', groups: [{ options: choicesOf(CONDITIONS) }] }]}
          />
        </Section>
        <Footnote>
          Leímos las fuentes el <Day day={AI_CHECKED_ON} long />. Una inteligencia artificial buscó los estudios, los leyó y escribió estas
          páginas. Ningún especialista las revisó. <Inside href="/como-trabajamos#investigacion">Cómo trabajamos</Inside>. Si ves un error,{' '}
          <Report about="/investigacion/ia">avisanos</Report>.
        </Footnote>
      </Columns>
    </>
  );
}
