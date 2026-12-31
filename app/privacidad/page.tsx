import { Fragment } from 'react';
import { cookies, headers } from 'next/headers';
import { MeasurementForm } from '@/components/measurement-question';
import { Bullets, Inside, Mail, Outside } from '@/components/ui';
import { PROVIDER_IDS, PROVIDERS } from '@/lib/engines';
import { accountsOpen } from '@/lib/identity';
import { ANSWER_COOKIE, companies, measurementTools, refusesSharing, YES } from '@/lib/measurement';
import { TextPage } from '@/components/text-page';
import { staticMetadata } from '@/lib/metadata';
import { mailReady, paysForAnswers } from '@/lib/settings';
import { SITE } from '@/lib/site';

export const metadata = staticMetadata('/privacidad');

export default async function Privacy() {
  const tools = measurementTools();
  const answer = (await cookies()).get(ANSWER_COOKIE)?.value;
  const refused = refusesSharing(await headers());
  return (
    <TextPage
      path="/privacidad"
      title="Privacidad"
      lead="Saber quién leyó sobre un tema de salud es delicado. Por eso no medimos a nadie sin su permiso."
    >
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
        Cuando una página falla, guardamos el error en Sentry, un servicio para encontrar fallas: qué página fue y qué se rompió. Va sin tu
        dirección de internet, sin tu navegador y sin lo que buscaste.
      </p>
      <p>
        Si cambiás la letra, los colores u otra cosa en <Inside href="/accesibilidad#ajustes">Leer mejor</Inside>, tu navegador guarda esa
        elección un año en una cookie de este sitio. Dice cómo leés, no qué leés, y se borra cuando volvés todo a lo normal. «Escuchar» usa
        una voz de tu equipo: ni el texto ni el sonido pasan por nosotros o por otra empresa.
      </p>
      {companies(tools) && (
        <>
          <h2 id="medicion">Si aceptás la medición</h2>
          <p>Sirve para saber qué se lee y qué confunde, y mejorar el sitio. Estas empresas reciben datos de tu visita:</p>
          <ul>
            {tools.gaId && (
              <li>
                Google, con Analytics: qué noticias y secciones abrís, desde qué sitio llegaste, a qué sitio vas cuando abrís una fuente, si
                te suscribís al boletín, y tu país y tipo de aparato. Como todo sitio al que se conecta tu navegador, ve tu dirección de
                internet. Deja dos cookies propias de este sitio, que duran 180 días, para reconocer que volviste.
              </li>
            )}
            {tools.clarityId && (
              <li>
                Microsoft, con Clarity: una grabación de cómo te movés por la página, con todos los textos tapados, la dirección y el título
                de la página y desde dónde llegaste. Ve también tu dirección de internet, tu aparato, tu navegador, tu idioma y tu huso
                horario. No deja cookies en este sitio, pero si tu navegador ya tiene alguna de Microsoft por haber entrado a otros, la
                recibe. Microsoft también puede usar esos datos para sus productos y su publicidad.{' '}
                <Outside href="https://www.microsoft.com/es-es/privacy/privacystatement">Declaración de privacidad de Microsoft</Outside>.
              </li>
            )}
          </ul>
          <p>
            Aunque aceptes, no medimos Ayuda, Qué hacer, Adicciones, Trastornos, Temas, Beneficios, Servicios, Derechos y trámites, las
            guías de consulta y para familiares, Apps, los filtros de Trabajo, Psiquiatras, Tratamientos, Accesibilidad ni Contacto, ni lo
            que buscás. Si usás «Escuchar» o «Leer mejor», ahí termina la medición, y mientras tengas ajustes de lectura guardados no te
            medimos. Tampoco mandamos tu nombre ni tu correo, y apagamos las funciones de publicidad de Google.
          </p>
          <p>
            {refused
              ? 'Tu navegador les pide a los sitios que no compartan tus datos. Le hacemos caso: no te medimos, aunque hayas aceptado antes.'
              : answer === YES
                ? 'Hoy la medición está aceptada en este navegador.'
                : answer === 'no'
                  ? 'Hoy la medición está rechazada en este navegador.'
                  : 'Todavía no respondiste en este navegador, así que no te medimos.'}
            {!refused && ' Podés cambiar tu respuesta cuando quieras. La guardamos 180 días en una cookie de este sitio:'}
          </p>
          {!refused && <MeasurementForm />}
          <p>
            Hasta el 24 de diciembre de 2026 el sitio no usaba ninguna medición. El 25 sumamos Clarity, y le volvimos a preguntar a quien ya
            había aceptado.
          </p>
        </>
      )}
      <h2 id="asistente">Si le preguntás a la IA</h2>
      <p>
        No medimos lo que preguntás y nunca guardamos tu clave. Las conversaciones quedan en tu navegador y se borran al cerrar la pestaña,
        salvo que elijas guardarlas en ese aparato{accountsOpen() && ' o en tu cuenta'}, o que nos dejes leer una copia. Contamos cuántas
        preguntas hace y cuántas copias manda cada dirección de internet, hasta por un día y sin escribirlo en ningún lado, para que alcance
        para todos.
      </p>
      {accountsOpen() && (
        <>
          <h3 id="conversaciones">Si las guardás en tu cuenta</h3>
          <p>
            Es para seguirlas desde otro aparato, y sólo pasa si apretás «Guardar en mi cuenta». Guardamos lo que escribís, las respuestas,
            la copia chica de cada imagen y lo que se leyó en ella, hasta 50 conversaciones: al pasar ese número se van las más viejas. Eso
            puede decir algo de tu salud y queda junto a tu correo, en el servidor de Trama.
          </p>
          <p>
            En el sitio las ves sólo vos. Las de tu cuenta no las leemos, y no las usamos para medir ni para entrenar modelos. En el
            servidor no están cifradas aparte: quien lo administra podría abrirlas, y un juez podría pedirlas. Una vez por día, una copia de
            toda la base va a un Google Drive nuestro, cifrada con una clave que Google no tiene. Si algo de esto te preocupa, dejalas en tu
            navegador.
          </p>
          <p>
            Podés borrar una, borrarlas todas o dejar de guardarlas desde el <Inside href="/asistente">historial del asistente</Inside>. Se
            borran en el momento; pueden quedar hasta 30 días en las copias de respaldo.
          </p>
        </>
      )}
      <h3 id="voz">Si preguntás hablando</h3>
      <p>
        El que pasa tu voz a texto es tu navegador, y sólo después de que toques el micrófono y digas que sí. Según cuál uses, puede mandar
        el audio a la empresa que lo hace, por ejemplo Google, Apple o Microsoft, que lo trata según sus condiciones. Trama no recibe el
        audio: le llega el texto cuando mandás la pregunta, como si lo hubieras escrito. Tu sí vale hasta que cierres la página: no queda
        guardado. Para leerte una respuesta usamos sólo voces instaladas en tu aparato.
      </p>
      <h3 id="copias">Si nos dejás leer una para mejorar</h3>
      <p>
        Sólo pasa si decís que sí, y vale para esa conversación. Guardamos una copia de lo que ya hablaste en ella y de lo que sigas
        hablando, también si aparecen los teléfonos de ayuda: lo que escribiste, lo que se te contestó, qué páginas se usaron, qué IA
        contestó y el día. No guardamos tu cuenta, tu dirección de internet ni la hora. Si adjuntás una imagen, de ahí en adelante no
        guardamos nada más.
      </p>
      <p>
        Un programa saca los correos, los teléfonos, las cédulas y los nombres que reconoce. No los reconoce todos, y lo que contás puede
        alcanzar para que alguien que te conoce se dé cuenta de quién sos: no pongas nombres.
        {accountsOpen() &&
          ' Si además guardás la conversación en tu cuenta, quien administra el servidor podría ver que el texto es el mismo.'}{' '}
        La lee una persona de Trama para encontrar respuestas malas y corregirlas. No la publicamos, no se la damos a nadie y no entrena
        ningún modelo.
      </p>
      <p>
        Se borra a los 90 días. Antes, la podés borrar con el botón que queda al pie de esa conversación, borrando la conversación, o en
        «Cómo funciona» del <Inside href="/asistente">asistente</Inside>. Tiene que ser en el mismo navegador donde dijiste que sí: es el
        único que sabe cuál es, y si borrás sus datos ya nadie puede encontrarla.
        {accountsOpen() &&
          ' Borrar tu cuenta no la borra, porque no sabemos que es tuya: cuando la borres te mostramos un botón para eso.'}{' '}
        Puede quedar hasta 30 días más en las copias de respaldo.
      </p>
      <p>
        Quien escribe la respuesta recibe tu pregunta, lo que se habló antes en esa conversación y lo que encontramos en este sitio. Lo que
        escribas puede hablar de tu salud: no pongas nombres, cédulas, teléfonos ni nada que permita saber quién sos. Qué pasa con eso
        depende de quién conteste:
      </p>
      <Bullets
        items={[
          ...(paysForAnswers()
            ? [
                <>
                  <b>La IA de Trama</b> es un modelo de OpenAI, una empresa de Estados Unidos. No le llegan tu dirección de internet, tu
                  cuenta ni nada de tu navegador. Según sus <Outside href={PROVIDERS.openai.terms}>condiciones</Outside>, no usa eso para
                  entrenar sus modelos y puede guardarlo hasta 30 días para detectar abusos.
                </>,
              ]
            : []),
          <>
            <b>Puter</b>, si lo elegís. Tu navegador habla directo con esa empresa, que ve tu dirección de internet y le pasa la
            conversación a un modelo de OpenAI o de Google. Su <Outside href="https://puter.com/privacy">política de privacidad</Outside> no
            dice qué hace con lo que se le pregunta a una IA ni por cuánto tiempo lo guarda. Deja en tu navegador la entrada a tu cuenta,
            hasta que aprietes «Salir de Puter». Antes de elegirlo, Trama no le manda nada.
          </>,
          <>
            <b>Tu propia clave</b>, si ponés una. La conversación sale de nuestro servidor, sin tu dirección de internet, hacia la empresa
            de esa clave, que sabe de quién es la cuenta:{' '}
            {PROVIDER_IDS.map((id, at) => (
              <Fragment key={id}>
                {at > 0 && ', '}
                <Outside href={PROVIDERS[id].terms}>{PROVIDERS[id].name}</Outside>
              </Fragment>
            ))}
            . Con las claves gratis de Gemini, Google usa lo que escribas para mejorar sus productos y puede leerlo una persona. La clave
            queda en tu navegador; nuestro servidor la usa para cada pregunta y la olvida.
          </>,
        ]}
      />
      <p>
        Si adjuntás una imagen, tu navegador la achica y le saca los datos que agrega la cámara, como el lugar. Va a quien elegiste para
        contestar, que primero escribe lo que lee en ella: con Puter, directo desde tu navegador; con una clave o con la IA de Trama, pasa
        por nuestro servidor, que no guarda la imagen entera. En la conversación quedan una copia chica y lo que se leyó. Le pedimos que no
        copie nombres ni cédulas, pero los ve: tapalos antes de sacar la foto.
      </p>
      <p>
        Antes de mandar una pregunta, un programa nuestro mira si suena a que alguien corre peligro. Si es así, no se la mandamos a nadie:
        aparecen los teléfonos de ayuda. Si es una duda, como cuando preguntás por otra persona que se lastima, aparecen los teléfonos y la
        pregunta se manda igual. A veces, y siempre que se trate de una imagen, el peligro lo nota recién el modelo, cuando ya la recibió.
      </p>
      <h2>Si te suscribís</h2>
      <p>
        Guardamos tu correo, la edición que elegiste, la fecha en que confirmaste y qué boletines te mandamos. Sirve sólo para enviarte el
        boletín. No medimos si lo abrís. Si no confirmás, lo borramos a los 7 días. Si te das de baja, lo borramos en el momento; puede
        quedar hasta 30 días en las copias de respaldo.
      </p>
      {mailReady() && (
        <p>
          Los correos los entrega Resend, una empresa de Estados Unidos: recibe tu dirección y el texto de cada correo, y guarda el registro
          30 días. Tenemos apagado su seguimiento, así que los enlaces van directo a cada página.{' '}
          <Outside href="https://resend.com/legal/privacy-policy">Privacidad de Resend</Outside>.
        </p>
      )}
      <h2 id="avisos-de-trabajo">Si pedís avisos de trabajo</h2>
      <p>
        Guardamos tu correo, las profesiones, los tipos de trabajo y los departamentos que elegiste, y qué ofertas ya te mandamos, para no
        repetirlas. No hace falta decir tu nombre ni dónde trabajás. Si no confirmás el pedido, lo borramos a los siete días. Cuando te das
        de baja se borra todo en el momento; puede quedar hasta 30 días en las copias de respaldo. No le damos tu correo a quien ofrece el
        trabajo ni a nadie más.
      </p>
      <p>Si tu institución manda una oferta, publicamos todo lo que pusiste menos tu correo de contacto, que borramos al año.</p>
      {accountsOpen() && (
        <>
          <h2 id="cuenta">Si entrás con una cuenta</h2>
          <p>
            Es opcional: todo lo que publicamos se lee sin entrar. Guardamos tu correo, los temas y compromisos que seguís, las notas que
            guardás, cuándo entraste a tu cuenta por última vez y, si pediste avisos, la dirección que da tu navegador para mandarlos. Si
            elegís guardarlas, también <Inside href="/privacidad#conversaciones">tus conversaciones con la IA</Inside>. No guardamos tu
            nombre, tu foto ni qué páginas leés.
          </p>
          <p>
            Sólo se pueden seguir temas públicos, no un trastorno ni un servicio, para que lo que seguís no diga nada sobre tu salud. Las
            notas y las conversaciones que guardás sí podrían decir algo de vos: las ves sólo vos y las podés sacar cuando quieras.
          </p>
          <p>
            Quién entra lo comprueba Firebase, un servicio de Google que trabaja en Estados Unidos. Guarda tu correo, cuándo creaste la
            cuenta y cuándo entraste. Si entrás con Google, tu navegador va a una página de Google, que sabe que usás Trama; no le pedimos
            tu nombre ni tu foto. Si entrás con un enlace, el correo lo manda Google y el enlace pasa por una página suya antes de volver
            acá. <Outside href="https://firebase.google.com/support/privacy">Privacidad de Firebase</Outside>.
          </p>
          <p>
            Una cookie de este sitio mantiene la sesión abierta 180 días. Los avisos los entrega la empresa de tu navegador (Google,
            Mozilla, Apple o Microsoft): van cifrados y sólo dicen cuántas novedades hay. Nada de la cuenta va a la medición.
          </p>
          <p>
            Desde <Inside href="/cuenta">Tu cuenta</Inside> podés bajar todo lo que tenemos y borrarlo en el momento; puede quedar hasta 30
            días en las copias de respaldo. Para borrar también tu correo de Firebase te pedimos entrar una última vez; Google dice que lo
            saca de todas sus copias en 180 días como máximo.
          </p>
        </>
      )}
      <h2>Si nos escribís</h2>
      <p>
        Lo que mandás por el formulario lo guardamos nosotros, con tu correo, tu nombre y en qué trabajás si los dejaste, y con lo que te
        respondemos. Lo borramos al año.
        {accountsOpen() &&
          ' Si entraste con tu cuenta, el correo ya viene escrito y lo podés borrar antes de mandar. Cuando escribís desde la página de un lugar de internación viene vacío.'}
      </p>
      <p>
        Si nos contás algo de un lugar de internación y no lo podemos confirmar, podemos ponerlo en su ficha como comentario anónimo: con
        nuestras palabras, sin tu nombre ni nada que permita saber quién sos. Si no querés, decilo en el mensaje o pedinos que lo saquemos.
      </p>
      <p>
        Lo que mandás a <Mail address={SITE.mail} />, o como respuesta a un correo nuestro, pasa por Cloudflare y queda en una casilla de
        Gmail, de Google. Pedinos que lo borremos cuando quieras. Las respuestas que salen de nuestro formulario las entrega Resend. No
        mandes datos de salud.
      </p>
      <h2>Si figurás en la lista de psiquiatras</h2>
      <p>
        Publicamos datos de tu trabajo que ya son públicos: tu nombre y tu título en el registro del Ministerio de Salud Pública, y los
        lugares, horarios y teléfonos que publica tu institución o tu propia página. No publicamos tu cédula ni tu domicilio particular. Si
        sólo estás en el registro, tu ficha dice que no sabemos dónde atendés, y les pedimos a los buscadores que no la muestren.
      </p>
      <p>
        En algunas fichas hay un enlace a un perfil abierto de LinkedIn que tiene el mismo nombre. No guardamos nada de ese perfil y la
        ficha dice que no confirmamos que sea la misma persona.
      </p>
      <p>
        Si firmaste un trabajo de nuestro catálogo de investigaciones, tu ficha y la página del trabajo pueden estar enlazadas. Sólo lo
        hacemos cuando <Inside href="/como-trabajamos#firmas">el documento muestra que sos vos</Inside>.
      </p>
      <p>
        Así leemos la ley 18.331, sin que sea un dictamen: el consentimiento previo no es necesario cuando los datos vienen de fuentes
        públicas (<Outside href="https://www.impo.com.uy/bases/leyes/18331-2008/9">artículo 9, literal A</Outside>), el{' '}
        <Outside href="https://www.impo.com.uy/bases/leyes/18331-2008/9_BIS">artículo 9 bis</Outside> dice cuáles son, y en esos casos
        también se pueden comunicar (<Outside href="https://www.impo.com.uy/bases/leyes/18331-2008/17">artículo 17, literal B</Outside>).
      </p>
      <p>
        Igual podés pedir un cambio o la baja desde <Inside href="/contacto?sobre=/psiquiatras">Contacto</Inside>, sin explicar por qué. La
        ley da cinco días hábiles como máximo para hacerlo o responderte (
        <Outside href="https://www.impo.com.uy/bases/leyes/18331-2008/15">artículo 15</Outside>).
      </p>
      <h2>Tus derechos</h2>
      <p>
        La <Outside href="https://www.impo.com.uy/bases/leyes/18331-2008">ley 18.331</Outside> te da derecho a ver (
        <Outside href="https://www.impo.com.uy/bases/leyes/18331-2008/14">artículo 14</Outside>), corregir y borrar tus datos (
        <Outside href="https://www.impo.com.uy/bases/leyes/18331-2008/15">artículo 15</Outside>). Pedilo desde{' '}
        <Inside href="/contacto">Contacto</Inside>. Responsable de la base: {SITE.responsible}. También podés reclamar ante la{' '}
        <Outside href="https://www.gub.uy/unidad-reguladora-control-datos-personales/">
          Unidad Reguladora y de Control de Datos Personales
        </Outside>
        .
      </p>
    </TextPage>
  );
}
