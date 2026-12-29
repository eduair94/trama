import { Snippet } from '@/components/copy';
import { Box, Bullets, Columns, Details, Heading, Inside, JsonLd, Mail, Outside, Row, Section, Small } from '@/components/ui';
import { staticMetadata } from '@/lib/metadata';
import { PAGES } from '@/lib/pages';
import { absolute, SITE } from '@/lib/site';
import { apiData } from '@/lib/structured';
import { TOOLS } from '@/lib/tools';

export const metadata = staticMetadata('/desarrolladores');

const ASK = [
  '¿Qué papeles piden para la pensión por invalidez y cómo empiezo?',
  '¿Quién controla una internación involuntaria en Uruguay?',
  'Buscame grupos gratuitos para familiares en Canelones.',
  '¿Qué se prometió sobre el cierre del Vilardebó y qué venció?',
  '¿Qué tesis hay sobre salud mental de adolescentes en el interior?',
];

export default function Developers() {
  const mcp = absolute('/mcp');
  const connect: { name: string; steps: string[]; snippet?: string }[] = [
    {
      name: 'Claude, en la web o en el teléfono',
      steps: [
        'Entrá a Configuración y después a Conectores.',
        'Tocá «Agregar conector personalizado» y pegá la dirección. No pide clave.',
        'En la conversación, activalo desde el botón de herramientas.',
      ],
      snippet: mcp,
    },
    {
      name: 'ChatGPT',
      steps: [
        'En los planes que admiten conectores MCP: Configuración, Aplicaciones y conectores, Configuración avanzada, y activá el modo de desarrollador.',
        'Creá un conector con esta dirección, sin autenticación.',
      ],
      snippet: mcp,
    },
    {
      name: 'Claude Code',
      steps: ['El complemento trae la conexión y las instrucciones de uso. En la terminal:'],
      snippet: 'claude plugin marketplace add eduair94/trama\nclaude plugin install trama@trama',
    },
    { name: 'Codex', steps: ['En la terminal:'], snippet: `codex mcp add trama --url ${mcp}` },
    {
      name: 'Cursor',
      steps: ['En el archivo ~/.cursor/mcp.json:'],
      snippet: JSON.stringify({ mcpServers: { trama: { url: mcp } } }, null, 2),
    },
    {
      name: 'VS Code',
      steps: ['En el archivo .vscode/mcp.json:'],
      snippet: JSON.stringify({ servers: { trama: { type: 'http', url: mcp } } }, null, 2),
    },
    {
      name: 'Antigravity CLI, antes Gemini CLI',
      steps: ['En el archivo ~/.gemini/config/mcp_config.json:'],
      snippet: JSON.stringify({ mcpServers: { trama: { serverUrl: mcp } } }, null, 2),
    },
  ];
  return (
    <>
      <JsonLd data={apiData(PAGES['/desarrolladores'].description)} />
      <Heading path="/desarrolladores" title="Conectá Trama a tu IA o a tu programa">
        <p>Todo lo que publicamos se puede consultar desde Claude, ChatGPT, un editor o un programa propio. Es gratis y no pide clave.</p>
      </Heading>
      <Columns
        aside={
          <>
            <Box title="Antes de usarlo" tone="wash">
              <Bullets
                items={[
                  'Es información, no atención: no diagnostica ni recomienda tratamientos o profesionales.',
                  'Si alguien puede estar en peligro, mostrá primero la línea 0800 0767.',
                  'Citá la página y el día en que se leyó la fuente.',
                  'Sobre suicidio, seguí la guía de la OPS para medios.',
                ]}
              />
            </Box>
            <Box title="Qué guardamos">
              <p>
                Nada de lo que se consulta. Contamos los pedidos de cada dirección unos minutos, para frenar abusos, y no queda escrito.
              </p>
              <Small>
                Lo que le escribís a tu asistente lo recibe la empresa que lo hace. <Inside href="/privacidad">Privacidad</Inside>
              </Small>
            </Box>
            <Box title="Licencia">
              <p>
                Los textos y datos propios son <Outside href={SITE.license}>CC BY 4.0</Outside>: usalos nombrando a Trama y enlazando la
                página. El código es <Outside href={SITE.repo}>abierto</Outside>.
              </p>
            </Box>
          </>
        }
      >
        <Section id="conectar" title="Conectar un asistente">
          <p className="max-w-text">
            Es un servidor MCP, el estándar con que los asistentes usan herramientas de otros. Sólo lee lo que ya está publicado. La
            dirección:
          </p>
          <Snippet text={mcp} />
          {connect.map(({ name, steps, snippet }) => (
            <Details key={name} summary={name}>
              <Bullets items={steps} />
              {snippet && <Snippet text={snippet} />}
            </Details>
          ))}
          <p className="max-w-text">
            En su <Outside href="https://glama.ai/mcp/connectors/io.github.eduair94/trama">ficha de Glama</Outside>, un directorio de
            servidores MCP, podés probar las consultas sin instalar nada y ver si el servidor responde.
          </p>
        </Section>
        <Section id="skill" title="Las instrucciones, para cualquier asistente">
          <p className="max-w-text">
            Un texto, en el formato abierto de skills, que le explica a tu asistente qué consulta sirve para cada pregunta y cómo hablar del
            tema: primero la línea de ayuda, sin diagnósticos y con los datos tal como están. Se instala en Codex, Cursor, Copilot y otros:
          </p>
          <Snippet text="npx skills add eduair94/trama" />
          <p>
            <Outside href={`${SITE.repo}/releases/download/skill/trama-skill.zip`}>Bajarlo como archivo zip</Outside>, para los que piden
            subirlo.
          </p>
        </Section>
        <Section id="preguntas" title="Qué le podés pedir">
          <Bullets items={ASK} />
        </Section>
        <Section id="api" title="API">
          <p className="max-w-text">
            Las mismas consultas, en JSON y por HTTP. Se piden por GET, o por POST con los datos en JSON para que las palabras no queden en
            la dirección. Como máximo, 600 pedidos cada diez minutos.
          </p>
          <Snippet text={`curl '${absolute('/api/v1/benefits?query=boleto&limit=3')}'`} />
          <Snippet
            text={`curl -X POST '${absolute('/api/v1/search')}' -H 'Content-Type: application/json' -d '{"query":"internación involuntaria"}'`}
          />
          <p>
            <Inside href="/api/openapi.json" alone>
              Descripción en OpenAPI
            </Inside>
          </p>
        </Section>
        <Section id="consultas" title={`Las ${TOOLS.length} consultas`}>
          <ul className="grid gap-x-8 sm:grid-cols-2">
            {TOOLS.map(({ name, path, title }) => (
              <Row key={name} compact>
                <h3 className="text-h3">{title}</h3>
                <Small muted className="wrap-anywhere">
                  MCP: {name}. API: /api/v1/{path}
                </Small>
              </Row>
            ))}
          </ul>
        </Section>
        <Section id="archivos" title="Para leer de una vez">
          <Bullets
            items={[
              <Inside key="llms" href="/llms.txt">
                Resumen del sitio para modelos (llms.txt)
              </Inside>,
              <Inside key="full" href="/llms-full.txt">
                Guías, trámites y temas en un archivo (llms-full.txt)
              </Inside>,
              <Inside key="feed" href="/feed.xml">
                Noticias en RSS
              </Inside>,
              <Inside key="map" href="/sitemap.xml">
                Mapa del sitio
              </Inside>,
            ]}
          />
        </Section>
        <Section id="avisos" title="Si algo falla">
          <p className="max-w-text">
            Escribinos a <Mail address={SITE.mail} /> o desde <Inside href="/contacto?sobre=/desarrolladores">Contacto</Inside>. No mandes
            datos de salud.
          </p>
        </Section>
      </Columns>
    </>
  );
}
