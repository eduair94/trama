import type { Metadata } from 'next';
import Link from 'next/link';
import { Heading, Outside, Page } from '@/components/ui';

export const metadata: Metadata = {
  title: 'Accesibilidad',
  description: 'Qué hacemos para que cualquier persona pueda usar Trama, y qué falta probar.',
  alternates: { canonical: '/accesibilidad' },
};

export default function Accessibility() {
  return (
    <>
      <Heading title="Accesibilidad">
        <p>Este sitio tiene que servirle a cualquier persona, también en un mal momento y con cualquier teléfono.</p>
      </Heading>
      <Page className="py-8 md:py-11">
        <div className="prose">
          <h2>A qué apuntamos</h2>
          <p>
            El objetivo es el nivel AA de las <Outside href="https://www.w3.org/TR/WCAG22/">pautas WCAG 2.2</Outside>. La revisión la
            hicimos nosotros, con herramientas automáticas y pruebas a mano. No es una certificación.
          </p>
          <h2>Qué hay</h2>
          <ul>
            <li>Todo funciona con teclado, y el foco se ve siempre.</li>
            <li>Los estados tienen forma y texto, además de color.</li>
            <li>Se puede agrandar el texto al doble y usar una pantalla de 320 píxeles sin moverse de costado.</li>
            <li>Los formularios y los filtros andan sin JavaScript.</li>
            <li>Hay modo oscuro, según la preferencia de tu equipo.</li>
            <li>No hay movimiento automático, sonido ni límites de tiempo.</li>
          </ul>
          <h2>Qué falta</h2>
          <p>
            Todavía no lo probaron personas que usan lector de pantalla todos los días. Los documentos y sitios que enlazamos son de otros y
            pueden no ser accesibles.
          </p>
          <h2>Si algo no te funciona</h2>
          <p>
            Contanos en <Link href="/contacto">Contacto</Link> qué página era y con qué equipo entraste.
          </p>
        </div>
      </Page>
    </>
  );
}
