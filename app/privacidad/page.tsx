import { Inside, Outside, TextPage } from '@/components/ui';
import { staticMetadata } from '@/lib/metadata';
import { SITE } from '@/lib/site';

export const metadata = staticMetadata('/privacidad');

export default function Privacy() {
  return (
    <TextPage title="Privacidad" lead="Saber quién leyó sobre un tema de salud es delicado. Por eso no lo guardamos.">
      <h2>Si sólo leés</h2>
      <p>
        No usamos cookies de seguimiento, analítica por persona ni publicidad. Las letras y las imágenes salen de este mismo sitio. No
        registramos qué páginas visitás.
      </p>
      <p>
        El sitio pasa por Cloudflare, que recibe la dirección de internet de cada visita para entregarla y frenar ataques, y nos muestra
        totales sin datos personales.
      </p>
      <h2>Si te suscribís</h2>
      <p>
        Guardamos tu correo, la edición que elegiste, la fecha en que confirmaste y qué boletines te mandamos. Sirve sólo para enviarte el
        boletín. No medimos si lo abrís. Si no confirmás, lo borramos a los 7 días. Si te das de baja, lo borramos en el momento; puede
        quedar hasta 30 días en las copias de respaldo.
      </p>
      <h2>Si nos escribís</h2>
      <p>Guardamos el mensaje y, si lo dejaste, tu correo para responderte. Los borramos al año. No mandes datos de salud.</p>
      <h2>Si figurás en la lista de psiquiatras</h2>
      <p>
        Publicamos datos de tu trabajo que ya son públicos: tu nombre y tu título en el registro del Ministerio de Salud Pública, y los
        lugares, horarios y teléfonos que publica tu institución o tu propia página. No publicamos tu cédula ni tu domicilio particular.
        Pedí un cambio o la baja desde <Inside href="/contacto?sobre=/psiquiatras">Contacto</Inside>, sin explicar por qué.
      </p>
      <h2>Tus derechos</h2>
      <p>
        La <Outside href="https://www.impo.com.uy/bases/leyes/18331-2008">ley 18.331</Outside> te da derecho a ver, corregir y borrar tus
        datos. Pedilo desde <Inside href="/contacto">Contacto</Inside>. Responsable de la base: {SITE.responsible}. También podés reclamar
        ante la{' '}
        <Outside href="https://www.gub.uy/unidad-reguladora-control-datos-personales/">
          Unidad Reguladora y de Control de Datos Personales
        </Outside>
        .
      </p>
    </TextPage>
  );
}
