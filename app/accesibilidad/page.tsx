import { Inside, Outside, TextPage } from '@/components/ui';
import { staticMetadata } from '@/lib/metadata';

export const metadata = staticMetadata('/accesibilidad');

export default function Accessibility() {
  return (
    <TextPage
      title="Accesibilidad"
      lead="Este sitio tiene que servirle a cualquier persona, también en un mal momento y con cualquier teléfono."
    >
      <h2>A qué apuntamos</h2>
      <p>
        El objetivo es el nivel AA de las <Outside href="https://www.w3.org/TR/WCAG22/">pautas WCAG 2.2</Outside>. La revisión la hicimos
        nosotros, con herramientas automáticas y pruebas a mano. No es una certificación.
      </p>
      <h2>Qué hay</h2>
      <ul>
        <li>Todo funciona con teclado, y el foco se ve siempre.</li>
        <li>Los estados tienen forma y texto, además de color.</li>
        <li>Se puede agrandar el texto al doble y usar una pantalla de 320 píxeles sin moverse de costado.</li>
        <li>Los textos, los teléfonos y los formularios andan aunque el JavaScript no cargue.</li>
        <li>Hay modo oscuro, según la preferencia de tu equipo.</li>
        <li>No hay movimiento automático, sonido ni límites de tiempo.</li>
        <li>Lo que tocás responde con un movimiento corto. Si tu equipo pide menos movimiento, no se mueve.</li>
      </ul>
      <h2>Qué falta</h2>
      <p>
        El menú, los filtros y el orden de las tablas necesitan JavaScript y un navegador actualizado. Sin eso, a todas las secciones se
        llega desde el pie de página.
      </p>
      <p>
        Todavía no lo probaron personas que usan lector de pantalla todos los días. Los documentos y sitios que enlazamos son de otros y
        pueden no ser accesibles.
      </p>
      <h2>Si algo no te funciona</h2>
      <p>
        Contanos en <Inside href="/contacto">Contacto</Inside> qué página era y con qué equipo entraste.
      </p>
    </TextPage>
  );
}
