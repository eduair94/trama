import type { Metadata } from 'next';
import { cookies, headers } from 'next/headers';
import Link from 'next/link';
import { MeasurementForm } from '@/components/measurement-question';
import { Heading, Outside, Page } from '@/components/ui';
import { ANSWER_COOKIE, companies, measurementTools, refusesSharing } from '@/lib/measurement';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Privacidad',
  description: 'Qué guarda Trama y qué no: sin publicidad, y sin medir a nadie que no haya aceptado.',
  alternates: { canonical: '/privacidad' },
};

export default async function Privacy() {
  const tools = measurementTools();
  const answer = (await cookies()).get(ANSWER_COOKIE)?.value;
  const refused = refusesSharing(await headers());
  return (
    <>
      <Heading title="Privacidad">
        <p>Saber quién leyó sobre un tema de salud es delicado. Por eso no medimos a nadie sin su permiso.</p>
      </Heading>
      <Page className="py-8 md:py-11">
        <div className="prose">
          <h2>Si sólo leés</h2>
          <p>
            Si no aceptaste la medición, no hay cookies de seguimiento, no registramos qué páginas visitás y tu navegador no se conecta con
            ninguna otra empresa, salvo Cloudflare: las letras y las imágenes salen de este mismo sitio. Nunca hay publicidad.
          </p>
          <p>
            El sitio pasa por Cloudflare, que recibe la dirección de internet de cada visita para entregarla y frenar ataques. También mide
            cuánto tarda en cargar cada página, sin cookies: recibe la dirección de la página sin lo que buscaste, desde dónde llegaste y tu
            tipo de navegador. A nosotros nos muestra totales sin datos personales.
          </p>
          <p>
            Cuando una página falla, guardamos el error en Sentry, un servicio para encontrar fallas: qué página fue y qué se rompió. Va sin
            tu dirección de internet, sin tu navegador y sin lo que buscaste.
          </p>
          {companies(tools) && (
            <>
              <h2 id="medicion">Si aceptás la medición</h2>
              <p>Sirve para saber qué se lee y qué confunde, y mejorar el sitio. Estas empresas reciben datos de tu visita:</p>
              <ul>
                {tools.gaId && (
                  <li>
                    Google, con Analytics: qué noticias y secciones abrís, desde qué sitio llegaste, a qué sitio vas cuando abrís una
                    fuente, si te suscribís al boletín, y tu país y tipo de aparato. Como todo sitio al que se conecta tu navegador, ve tu
                    dirección de internet. Deja dos cookies propias de este sitio, que duran 180 días, para reconocer que volviste.
                  </li>
                )}
                {tools.clarityId && (
                  <li>
                    Microsoft, con Clarity: una grabación de cómo te movés por la página, con todos los textos tapados y sin cookies.
                    Microsoft también puede usar esos datos para sus productos y su publicidad.{' '}
                    <Outside href="https://www.microsoft.com/es-es/privacy/privacystatement">
                      Declaración de privacidad de Microsoft
                    </Outside>
                    .
                  </li>
                )}
              </ul>
              <p>
                Aunque aceptes, no medimos Ayuda, Psiquiatras, Tratamientos ni Contacto, ni lo que buscás. Tampoco mandamos tu nombre ni tu
                correo, y apagamos las funciones de publicidad de Google.
              </p>
              <p>
                {refused
                  ? 'Tu navegador les pide a los sitios que no compartan tus datos. Le hacemos caso: no te medimos, aunque hayas aceptado antes.'
                  : answer === 'si'
                    ? 'Hoy la medición está aceptada en este navegador.'
                    : answer === 'no'
                      ? 'Hoy la medición está rechazada en este navegador.'
                      : 'Todavía no respondiste en este navegador, así que no te medimos.'}
                {!refused && ' Podés cambiar tu respuesta cuando quieras. La guardamos 180 días en una cookie de este sitio:'}
              </p>
              {!refused && <MeasurementForm />}
              <p>Hasta el 24 de diciembre de 2026 el sitio no usaba ninguna medición. Esta página cambió ese día.</p>
            </>
          )}
          <h2>Si te suscribís</h2>
          <p>
            Guardamos tu correo, la edición que elegiste, la fecha en que confirmaste y qué boletines te mandamos. Sirve sólo para enviarte
            el boletín. No medimos si lo abrís. Si no confirmás, lo borramos a los 7 días. Si te das de baja, lo borramos en el momento;
            puede quedar hasta 30 días en las copias de respaldo.
          </p>
          <h2>Si nos escribís</h2>
          <p>Guardamos el mensaje y, si lo dejaste, tu correo para responderte. Los borramos al año. No mandes datos de salud.</p>
          <h2>Si figurás en la lista de psiquiatras</h2>
          <p>
            Publicamos datos de tu trabajo que ya son públicos: tu nombre y tu título en el registro del Ministerio de Salud Pública, y los
            lugares, horarios y teléfonos que publica tu institución o tu propia página. No publicamos tu cédula ni tu domicilio particular.
          </p>
          <p>
            Así leemos la ley 18.331, sin que sea un dictamen: el consentimiento previo no es necesario cuando los datos vienen de fuentes
            públicas (<Outside href="https://www.impo.com.uy/bases/leyes/18331-2008/9">artículo 9, literal A</Outside>), el{' '}
            <Outside href="https://www.impo.com.uy/bases/leyes/18331-2008/9_BIS">artículo 9 bis</Outside> dice cuáles son, y en esos casos
            también se pueden comunicar (<Outside href="https://www.impo.com.uy/bases/leyes/18331-2008/17">artículo 17, literal B</Outside>
            ).
          </p>
          <p>
            Igual podés pedir un cambio o la baja desde <Link href="/contacto?sobre=/psiquiatras">Contacto</Link>, sin explicar por qué. La
            ley da cinco días hábiles como máximo para hacerlo o responderte (
            <Outside href="https://www.impo.com.uy/bases/leyes/18331-2008/15">artículo 15</Outside>).
          </p>
          <h2>Tus derechos</h2>
          <p>
            La <Outside href="https://www.impo.com.uy/bases/leyes/18331-2008">ley 18.331</Outside> te da derecho a ver (
            <Outside href="https://www.impo.com.uy/bases/leyes/18331-2008/14">artículo 14</Outside>), corregir y borrar tus datos (
            <Outside href="https://www.impo.com.uy/bases/leyes/18331-2008/15">artículo 15</Outside>). Pedilo desde{' '}
            <Link href="/contacto">Contacto</Link>. Responsable de la base: {SITE.responsible}. También podés reclamar ante la{' '}
            <Outside href="https://www.gub.uy/unidad-reguladora-control-datos-personales/">
              Unidad Reguladora y de Control de Datos Personales
            </Outside>
            .
          </p>
        </div>
      </Page>
    </>
  );
}
