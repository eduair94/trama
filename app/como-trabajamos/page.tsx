import { OpinionTurner } from '@/components/opinions';
import { Day, Inside, Outside } from '@/components/ui';
import { TextPage } from '@/components/text-page';
import { staticMetadata } from '@/lib/metadata';
import { all } from '@/lib/db';
import { dayOf } from '@/lib/dates';
import { checkedOpinions, opinions, TRUSTPILOT } from '@/lib/opinions';
import { RESEARCH, SECOND_READING, WORKS } from '@/lib/research';
import { SITE } from '@/lib/site';
import { SOURCES } from '@/lib/sources';
import { decimal, plural, thousands } from '@/lib/text';

export const metadata = staticMetadata('/como-trabajamos');

export default function Method() {
  const reads = new Map(
    all<{ id: string; ok_at: string | null; failures: number }>('SELECT id, ok_at, failures FROM sources').map((row) => [row.id, row]),
  );
  const said = opinions();
  const shown = said ? checkedOpinions(said) : [];
  return (
    <TextPage
      path="/como-trabajamos"
      title="Cómo trabajamos"
      lead="De dónde salen las notas, qué hace la inteligencia artificial, qué controles hay y quién responde."
    >
      <h2>Quién responde</h2>
      <p>
        El responsable del sitio es {SITE.responsible}. Trama no pertenece a ningún partido, institución de salud, laboratorio ni medio. Hoy
        no recibe dinero de nadie y no tiene publicidad. Si eso cambia, se va a decir acá.
      </p>
      <h2>Todavía no hay revisión profesional</h2>
      <p>
        Ningún profesional de la salud revisa las notas antes de que salgan. Cada nota lo dice al final. Cuando una persona con formación la
        revise, la nota va a mostrar la fecha de esa revisión. Si trabajás en salud,{' '}
        <Inside href="/profesionales/revisar">ayudanos a revisar una página</Inside> o{' '}
        <Inside href="/profesionales/aportar">aportá lo que sabés</Inside>.
      </p>
      <h2>Qué hace la inteligencia artificial</h2>
      <ol>
        <li>Un programa lee las fuentes cada media hora y separa lo que habla de salud mental en Uruguay.</li>
        <li>
          Un modelo de lenguaje, Claude, de Anthropic, descarta lo que no corresponde y junta las publicaciones que cuentan el mismo hecho.
        </li>
        <li>El modelo escribe la nota con esas fuentes a la vista, en dos versiones: en claro y para profesionales.</li>
        <li>Un programa comprueba que cada cifra esté en alguna fuente y que cada cita sea textual.</li>
        <li>Una segunda lectura del modelo busca afirmaciones sin respaldo y contenido que pueda hacer daño.</li>
        <li>Si algo falla, la nota se corrige una vez. Si vuelve a fallar, no se publica.</li>
      </ol>
      <p>Estos controles reducen los errores y no los eliminan. Por eso cada nota muestra sus fuentes y las frases en que se basa.</p>
      <h2>Cómo hablamos de suicidio</h2>
      <p>
        Seguimos las recomendaciones de la{' '}
        <Outside href="https://iris.paho.org/items/1d1dc480-8575-4fd9-8aaa-8aa829a748ac">Organización Panamericana de la Salud</Outside>{' '}
        para los medios. No contamos métodos, lugares ni notas, no lo explicamos por una sola causa y siempre mostramos dónde pedir ayuda.
      </p>
      <h2>Lo que no publicamos</h2>
      <p>
        No cubrimos casos de personas particulares ni nombramos a pacientes, familiares, víctimas o acusados. No recomendamos tratamientos,
        medicamentos ni profesionales: la lista de psiquiatras sólo dice dónde trabajan. No hay comentarios abiertos, tests ni un chat de
        apoyo emocional.
      </p>
      <h2 id="asistente">La IA que contesta preguntas</h2>
      <p>
        En <Inside href="/asistente">Preguntale a Trama</Inside> un modelo de inteligencia artificial busca en este sitio y escribe la
        respuesta con lo que encuentra. Quien pregunta puede elegir de qué empresa: las instrucciones y los controles son los mismos. Le
        pedimos que no use nada más y que diga cuando no lo sabe. Antes de mostrarla, un programa saca los teléfonos, las cifras y los
        enlaces que no estén en las páginas que leyó, en la pregunta o en las imágenes adjuntas. Ese control no ve otros errores: por eso
        cada respuesta enlaza sus páginas.
      </p>
      <p>
        No es para acompañar a alguien que la está pasando mal. Si lo que se escribe suena a peligro, no contesta el modelo: aparecen los
        teléfonos de ayuda, con un texto escrito de antemano. Si preguntás cómo ayudar a otra persona que se lastima, o no das más de cuidar
        a alguien, van los teléfonos arriba y la respuesta abajo. La detección puede fallar.
      </p>
      <h2>Tratamientos</h2>
      <p>
        En <Inside href="/tratamientos">Tratamientos</Inside> juntamos las notas que cuentan una decisión oficial: un medicamento o una
        terapia que se autoriza, que los prestadores tienen que cubrir o que cambia la forma en que se indica. Un programa lee la normativa
        que publica el Ministerio de Salud Pública y toma el texto de los decretos de IMPO, el diario oficial. La inteligencia artificial
        decide qué notas entran, con los mismos controles que las demás.
      </p>
      <p>
        El registro de medicamentos del ministerio no publica sus novedades. Las buscamos en las respuestas que da a pedidos de acceso a la
        información, donde dice qué medicamentos registró. Esas respuestas salen a veces meses después del informe, y sólo hablan de lo que
        alguien preguntó: puede faltar alguna decisión.
      </p>
      <h2>Seguimiento de compromisos</h2>
      <p>
        Los plazos se cargan a mano, con el documento que los prueba. Un compromiso figura cumplido sólo cuando hay un documento público que
        lo muestra. Cualquiera puede ver y discutir los cambios en el <Outside href={SITE.repo}>repositorio público</Outside>.
      </p>
      <h2>Lista de psiquiatras</h2>
      <p>
        En la <Inside href="/psiquiatras">lista</Inside> está cada persona con título de psiquiatría habilitado en el registro del
        Ministerio de Salud Pública. El registro no dice dónde atiende ni si sigue trabajando. Un programa busca eso en las páginas de las
        instituciones y en la de cada profesional, la mayoría cada semana, y las une por nombre y apellido. Si un nombre puede ser de dos
        personas, no decimos que trabaje ahí. Cuando ninguna página dice dónde atiende, la ficha lo aclara.
      </p>
      <p>
        Los enlaces a LinkedIn salen de una búsqueda abierta y sólo se apoyan en el nombre: no confirmamos que el perfil sea de la misma
        persona. No hay puntajes, opiniones ni denuncias, y nadie paga por figurar. Quien no quiera estar puede pedirlo desde{' '}
        <Inside href="/contacto">Contacto</Inside>.
      </p>
      <p id="firmas">
        Algunas fichas muestran investigaciones que la persona firmó. Unimos una firma con una ficha sólo si se cumplen dos cosas. Una: el
        documento dice que quien firma es psiquiatra, o que trabaja en un servicio de psiquiatría de Uruguay. Otra: en el registro hay una
        sola persona con ese nombre. Si otro trabajo lo prueba, alcanza con la misma firma de tres nombres o más. Un nombre parecido queda
        afuera.
      </p>
      <h2>Servicios y guía de trámites</h2>
      <p>
        Las fichas de <Inside href="/servicios">Servicios</Inside> y la guía de <Inside href="/guia">Derechos y trámites</Inside> las
        prepara la inteligencia artificial leyendo la página de cada servicio y textos oficiales. Antes de publicarlas comparamos los
        teléfonos con esas páginas, y cada ficha dice qué día se leyó. No se actualizan solas. No llamamos a los números ni visitamos los
        lugares.
      </p>
      <p>
        No entra un servicio si no pudimos saber qué institución o qué profesionales responden por él, si promete curas o si la prensa o un
        organismo informan un hecho grave en su atención que sigue sin aclararse. Que figure no quiere decir que esté habilitado. Lo que su
        página no dice figura como pregunta para hacer. Nadie paga por figurar.
      </p>
      <h2 id="trabajo">Ofertas de trabajo</h2>
      <p>
        En <Inside href="/trabajo">Trabajo</Inside> juntamos llamados para quienes trabajan en salud mental. Un programa lee las páginas de
        quienes los publican, y la inteligencia artificial decide cuáles van y los resume. Otro programa comprueba que las cifras y la fecha
        de cierre estén escritas en el aviso. Si algo no coincide después de corregirlo una vez, no sale hasta que lo mira una persona.
        Pueden faltar llamados y puede haber errores: valen las bases.
      </p>
      <p>
        Las que manda una institución las lee una persona antes de publicarlas. Nadie paga por figurar ni por salir primero, y no
        participamos en la selección.
      </p>
      <h2 id="investigacion">Catálogo de investigación</h2>
      <p>
        En <Inside href="/investigacion">Investigación</Inside> juntamos tesis, artículos, libros, informes y pósters de congresos sobre
        salud mental en Uruguay desde 2000. Un programa los busca en LA Referencia, que reúne los repositorios de las universidades del país
        y de otros países, en PubMed, en OpenAlex, en los archivos de la Revista de Psiquiatría del Uruguay y de la Revista Médica del
        Uruguay, y en ResearchGate, donde los autores suben sus trabajos y no todo pasó por la revisión de una revista. En la última
        lectura, del <Day day={RESEARCH.checkedOn} long />, separó {thousands(RESEARCH.read.candidates)} trabajos que podían corresponder.
      </p>
      <p>
        La inteligencia artificial leyó el título y el resumen de cada uno, descartó los que no tratan de salud mental o no estudian a
        Uruguay, y ordenó los {thousands(WORKS.length)} que quedaron con una lista cerrada de temas, edades y métodos. Un programa comprueba
        que cada departamento esté nombrado en la ficha. Ninguna persona revisó uno por uno. Desde diciembre de 2026 no suma los que sólo
        tratan de las leyes o el mercado de las drogas, ni homenajes, noticias o reseñas de congresos.
      </p>
      <p>
        Cada trabajo tiene su página. La inteligencia artificial la escribe a partir del documento entero cuando lo conseguimos: así se
        hicieron {thousands(WORKS.filter(({ digest }) => digest?.isWhole).length)}. De un documento muy largo, como una tesis, leyó el
        comienzo y el final. Las demás salen del resumen que publicaron los autores, porque el documento no está abierto o no lo pudimos
        bajar, como pasa seguido en ResearchGate. De un caso clínico sólo leemos el resumen. Cada página dice de cuál de los dos salió y
        enlaza al trabajo, y a ResearchGate cuando encontramos ahí su ficha. La página dice qué encontró, qué aporta a la salud mental, qué
        hicieron y qué dicen los autores que falta. Cada resultado lleva la frase de los autores que lo prueba. Un programa comprueba que
        esa frase y cada cifra estén ahí, y una segunda lectura saca lo que no se sostiene o promete de más. Lo que no pasa no se publica:{' '}
        {thousands(WORKS.filter(({ digest }) => !digest).length)} trabajos sin un texto suficiente, o que fallaron dos veces, muestran sólo
        su ficha. Lo que un tipo de estudio no puede probar está escrito aparte y es igual para todos los de ese tipo. Ningún profesional
        revisó estas páginas.
      </p>
      <p>
        Para medir los errores, otro modelo leyó por separado {SECOND_READING.sample} fichas al azar. Coincidió en si el trabajo entraba o
        no en {SECOND_READING.included}. De los {SECOND_READING.both} que los dos incluyeron, coincidió en algún tema en{' '}
        {SECOND_READING.theme} y en algún método en {SECOND_READING.method}. Que dos modelos coincidan no prueba que acierten.
      </p>
      <p>
        El <Inside href="/investigacion/que-falta">análisis de lo que falta</Inside> también lo escribió una inteligencia artificial, a
        partir de ese catálogo y de documentos que se enlazan en cada punto. Ningún psiquiatra lo revisó todavía. Contar trabajos no dice si
        son buenos. Que algo no figure quiere decir que no lo encontramos.
        {RESEARCH.withheld > 0 &&
          ` Hay ${plural(RESEARCH.withheld, 'trabajo que no listamos', 'trabajos que no listamos')} porque el título habla de suicidio de un modo que no repetimos.`}{' '}
        Sacamos uno por uno los que encontramos repetidos en otro idioma, con el resumen de otro artículo o con el nombre de la persona
        atendida en el título.
      </p>
      <p>
        En <Inside href="/investigacion/que-se-sabe">Qué se sabe</Inside> leemos juntos trabajos que se publicaron por separado. Una
        inteligencia artificial buscó coincidencias y diferencias entre ellos. Después comparó cada frase con el documento del trabajo,
        cuando está abierto, y descartó las conclusiones que no se sostenían. Cada frase enlaza a los trabajos que la dicen, y un programa
        comprueba que sus cifras estén ahí. La conclusión es nuestra: ningún especialista la revisó.
      </p>
      <p>
        <Inside href="/investigacion/conclusiones">Las conclusiones</Inside> salen de poner juntas cifras oficiales y estudios publicados.
        Las cuentas las hace un programa con código abierto, y el texto lo escribió una inteligencia artificial. Son hipótesis: ningún
        especialista las revisó. En cada una decimos qué estaba publicado y por qué puede estar mal.
      </p>
      <p>
        Las páginas de <Inside href="/investigacion/ia">inteligencia artificial en salud mental</Inside> cubren el mundo entero. Un programa
        buscó en PubMed los trabajos sobre IA que mira a la persona y sobre realidad aumentada. La inteligencia artificial leyó cada título
        y cada resumen, y los ordenó con una lista cerrada. Otra lectura a ciegas repitió una muestra, y{' '}
        <Inside href="/investigacion/ia/mapa#metodo">la página del mapa</Inside> dice cuánto coincidieron. Un programa comprueba que cada
        cifra de los usos esté en las palabras de su fuente. Ningún especialista revisó estas páginas.
      </p>
      <h2>Adicciones, trastornos y beneficios</h2>
      <p>
        Las páginas de <Inside href="/adicciones">Adicciones</Inside>, <Inside href="/trastornos">Trastornos</Inside> y{' '}
        <Inside href="/beneficios">Beneficios</Inside> se hacen igual: las prepara la inteligencia artificial leyendo organismos, leyes,
        guías clínicas y la página de cada grupo, y, al prepararlas, un programa buscó ahí las frases en que se apoyan. No las revisó un
        profesional de la salud. Orientan para pedir ayuda: no diagnostican ni recomiendan un tratamiento.
      </p>
      <p>
        Los montos y los requisitos cambian. Cada página dice qué día se leyó, qué no encontramos y de dónde sale. Antes de hacer un
        trámite, confirmá en el organismo.
      </p>
      <h2>Temas</h2>
      <p>
        Las páginas de <Inside href="/temas">Temas</Inside> responden preguntas que la gente hace en los buscadores de Uruguay. Las escribe
        la inteligencia artificial, que suma algunas cada día. Un programa comprueba que cada cifra y cada gráfico salgan de una frase
        copiada de la fuente que se enlaza, y que no haya dosis ni diagnósticos. Al sumar o cambiar una, otro programa abre cada fuente y
        busca esa frase. Ninguna persona las revisa antes de que salgan. Las ilustraciones hechas con IA lo dicen al pie.
      </p>
      <h2>Guías de consulta y apps</h2>
      <p>
        <Inside href="/consulta">Tu consulta con el psiquiatra</Inside> y la <Inside href="/familias">guía para familiares</Inside> resumen
        leyes uruguayas y páginas de organismos de salud de otros países. Las listas de preguntas las armamos nosotros con esas fuentes. Las
        prepara la inteligencia artificial y todavía no las revisa un profesional.
      </p>
      <p>
        En <Inside href="/apps">Apps</Inside> leemos las tiendas, la página de cada app y los estudios publicados sobre ella. No las
        instalamos. No entran las que hacen de terapeuta con inteligencia artificial.
      </p>
      <h2>Errores</h2>
      <p>
        Podés <Inside href="/contacto">avisar un error</Inside>. Lo que corregimos queda anotado en{' '}
        <Inside href="/correcciones">Correcciones</Inside>.
      </p>
      {said && (
        <>
          <h2 id="opiniones">Qué opinan de Trama</h2>
          <p>
            {said.total === 0
              ? 'Todavía nadie opinó de Trama en Trustpilot, un sitio de reseñas independiente. '
              : `En Trustpilot, un sitio de reseñas independiente, hay ${plural(said.total, 'opinión', 'opiniones')}${said.score ? `, con un puntaje de ${decimal(said.score, 1)} sobre 5` : ''}. `}
            Si el sitio te sirvió, o no, podés <Outside href={TRUSTPILOT.write}>dejar la tuya</Outside>. Ahí es pública y lleva el nombre
            que pongas: no cuentes datos de salud tuyos ni de otra persona.
          </p>
          {shown.length > 0 && (
            <>
              <OpinionTurner opinions={shown} />
              <p>
                Acá van las que ya leyó una persona del sitio, buenas y malas, sin el nombre de quien las escribió. No copiamos las que
                hablan de suicidio, cuentan datos de salud, nombran a alguien o traen un contacto.
              </p>
            </>
          )}
          {said.total > 0 && (
            <p>
              <Outside href={TRUSTPILOT.page}>Todas están en Trustpilot</Outside>.
            </p>
          )}
        </>
      )}
      <h2>Fuentes que leemos</h2>
      <p>
        De los medios tomamos los hechos, los contamos con palabras propias y enlazamos la nota original. Los diarios por suscripción sólo
        se enlazan. Cuando contamos un editorial o un análisis de una institución, decimos de quién es: es su posición, no la nuestra. De
        Instagram leemos cuentas de instituciones, nunca de personas.
      </p>
      <p>
        Del Parlamento buscamos lo que se decidió sobre salud mental en las sesiones de las dos cámaras. Las leemos en el subtitulado
        automático de sus videos oficiales, que reúne Con la tuya, otro sitio del mismo responsable. Ese texto puede oír mal un nombre o una
        cifra: por eso el enlace lleva al momento exacto del video.
      </p>
      <ul className="gap-x-10 sm:columns-2">
        {SOURCES.map((source) => {
          const state = reads.get(source.id);
          return (
            <li key={source.id}>
              <Outside href={source.home}>{source.name}</Outside>
              {state?.ok_at && (
                <>
                  , última lectura el <Day day={dayOf(state.ok_at)} />
                </>
              )}
              {(state?.failures ?? 0) >= 6 && ' (hoy no responde)'}
            </li>
          );
        })}
      </ul>
      <h2>Usar lo que publicamos</h2>
      <p>
        Los textos y datos propios tienen licencia <Outside href={SITE.license}>CC BY 4.0</Outside>: podés usarlos citando a Trama y
        enlazando la página. Las citas y los artículos originales son de sus autores.
      </p>
    </TextPage>
  );
}
