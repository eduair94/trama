import { ReadingForm } from '@/components/reading';
import { Box, Columns, Day, Dialable, Heading, Inside, Outside, Row, Section, Small, Sources } from '@/components/ui';
import { PageIndex } from '@/components/blocks';
import { CHECKED_ON, TOOLS } from '@/content/accessibility';
import { staticMetadata } from '@/lib/metadata';

export const metadata = staticMetadata('/accesibilidad');

const PARTS = {
  ajustes: 'Ajustá cómo se lee',
  escuchar: 'Escuchar las páginas',
  herramientas: 'Herramientas para leer, ver y oír',
  sitio: 'Cómo está hecho este sitio',
  problemas: 'Si algo no te funciona',
};

export default function Accessibility() {
  return (
    <>
      <Heading path="/accesibilidad" title="Accesibilidad" symbol="persona">
        <p>Este sitio tiene que servirle a cualquier persona, también en un mal momento y con cualquier teléfono.</p>
      </Heading>
      <Columns
        first={<PageIndex sections={PARTS} />}
        aside={
          <Box title="Qué revisamos" tone="wash">
            <p>
              Leímos la página de quien hace cada herramienta el <Day day={CHECKED_ON} long />. No las probamos todas ni cobramos por
              nombrarlas.
            </p>
          </Box>
        }
      >
        <Section id="ajustes" title={PARTS.ajustes}>
          <p className="max-w-text scriptless:hidden">
            Elegí y mirá cómo cambia. Queda guardado en este navegador para todo el sitio. En cada página, el botón «Leer mejor» abre estas
            mismas opciones.
          </p>
          <ReadingForm />
          <p className="hidden max-w-text scriptless:block">
            Estos ajustes necesitan JavaScript. Sin él podés agrandar el texto desde tu navegador: la página se acomoda.
          </p>
        </Section>
        <Section id="escuchar" title={PARTS.escuchar}>
          <p className="max-w-text">
            El botón «Escuchar» de cada página la lee en voz alta y marca la oración que va leyendo. Podés pausar, volver atrás o adelantar.
            Para escuchar lo que está plegado, abrilo antes.
          </p>
          <p className="max-w-text">
            Usamos sólo las voces que ya están en tu equipo: lo que escuchás no sale de ahí. Hay navegadores que ofrecen voces de internet,
            pero esas le contarían a otra empresa qué estás leyendo.
          </p>
          <h3 className="text-h3">Si no encuentra una voz en español</h3>
          <p className="max-w-text">
            En Android, entrá a Configuración, Accesibilidad, «Salida de texto a voz» y elegí instalar datos de voz. En un iPhone, a
            Configuración, Accesibilidad, «Lectura y voz», «Voces».
          </p>
          <Sources
            sources={[
              { name: 'Ayuda de Google', url: 'https://support.google.com/accessibility/android/answer/6006983?hl=es-419' },
              { name: 'Manual del iPhone', url: 'https://support.apple.com/es-lamr/guide/iphone/iph96b214f0/ios' },
            ]}
          />
        </Section>
        <Section id="herramientas" title={PARTS.herramientas}>
          <p className="max-w-text">Sirven en cualquier sitio o aplicación, no sólo acá. La mayoría ya está en tu equipo.</p>
          {TOOLS.map(({ title, tools }) => (
            <Section key={title} title={title} level={3}>
              <ul>
                {tools.map((tool) => (
                  <Row key={tool.name} compact>
                    <h4 className="text-body font-bold">{tool.name}</h4>
                    <p className="max-w-text">
                      <Dialable>{tool.detail}</Dialable>
                    </p>
                    <Sources sources={[tool.source]} />
                  </Row>
                ))}
              </ul>
            </Section>
          ))}
        </Section>
        <Section id="sitio" title={PARTS.sitio}>
          <div className="prose">
            <p>
              El objetivo es el nivel AA de las <Outside href="https://www.w3.org/TR/WCAG22/">pautas WCAG 2.2</Outside>. La revisión la
              hicimos nosotros, con herramientas automáticas y pruebas a mano. No es una certificación.
            </p>
            <ul>
              <li>Todo funciona con teclado, y el foco se ve siempre.</li>
              <li>Los estados tienen forma y texto, además de color.</li>
              <li>Se puede agrandar el texto al doble y usar una pantalla de 320 píxeles sin moverse de costado.</li>
              <li>Los textos, los teléfonos y los formularios andan aunque el JavaScript no cargue.</li>
              <li>Hay modo oscuro, según la preferencia de tu equipo o la que elijas acá.</li>
              <li>Nada se mueve ni suena sin que lo pidas, y no hay límites de tiempo.</li>
              <li>Lo que tocás responde con un movimiento corto. Si tu equipo pide menos movimiento, no se mueve.</li>
            </ul>
            <h3>Qué falta</h3>
            <p>
              El menú, los filtros, el orden de las tablas, «Escuchar» y los ajustes de lectura necesitan JavaScript y un navegador
              actualizado. Sin eso, a todas las secciones se llega desde el pie de página.
            </p>
            <p>
              Todavía no lo probaron personas que usan lector de pantalla todos los días. Los documentos y sitios que enlazamos son de otros
              y pueden no ser accesibles.
            </p>
          </div>
        </Section>
        <Section id="problemas" title={PARTS.problemas}>
          <p className="max-w-text">
            Contanos en <Inside href="/contacto">Contacto</Inside> qué página era y con qué equipo entraste.
          </p>
          <Small>Si conocés una herramienta que falta, también nos sirve.</Small>
        </Section>
      </Columns>
    </>
  );
}
