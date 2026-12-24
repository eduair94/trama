import type { Metadata } from 'next';
import Link from 'next/link';
import { Day, Heading, Outside, Page } from '@/components/ui';
import { all } from '@/lib/db';
import { dayOf } from '@/lib/dates';
import { SITE } from '@/lib/site';
import { SOURCES } from '@/lib/sources';

export const metadata: Metadata = {
  title: 'Cómo trabajamos',
  description: 'De dónde salen las notas de Trama, qué hace la inteligencia artificial, qué controles hay y quién responde.',
  alternates: { canonical: '/como-trabajamos' },
};

export default function Method() {
  const reads = new Map(
    all<{ id: string; ok_at: string | null; failures: number }>('SELECT id, ok_at, failures FROM sources').map((row) => [row.id, row]),
  );
  return (
    <>
      <Heading title="Cómo trabajamos">
        <p>De dónde salen las notas, qué hace la inteligencia artificial, qué controles hay y quién responde.</p>
      </Heading>
      <Page className="py-8 md:py-11">
        <div className="prose">
          <h2>Quién responde</h2>
          <p>
            El responsable del sitio es {SITE.responsible}. Trama no pertenece a ningún partido, institución de salud, laboratorio ni medio.
            Hoy no recibe dinero de nadie y no tiene publicidad. Si eso cambia, se va a decir acá.
          </p>
          <h2>Todavía no hay revisión profesional</h2>
          <p>
            Ningún profesional de la salud revisa las notas antes de que salgan. Cada nota lo dice al final. Cuando una persona con
            formación la revise, la nota va a mostrar la fecha de esa revisión.
          </p>
          <h2>Qué hace la inteligencia artificial</h2>
          <ol>
            <li>Un programa lee las fuentes cada media hora y separa lo que habla de salud mental en Uruguay.</li>
            <li>
              Un modelo de lenguaje, Claude, de Anthropic, descarta lo que no corresponde y junta las publicaciones que cuentan el mismo
              hecho.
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
            para los medios. No contamos métodos, lugares ni notas, no lo explicamos por una sola causa y siempre mostramos dónde pedir
            ayuda.
          </p>
          <h2>Lo que no publicamos</h2>
          <p>
            No cubrimos casos de personas particulares ni nombramos a pacientes, familiares, víctimas o acusados. No recomendamos
            tratamientos, medicamentos ni profesionales: la lista de psiquiatras sólo dice dónde trabajan. No hay comentarios abiertos,
            tests ni un chat de apoyo.
          </p>
          <h2>Tratamientos</h2>
          <p>
            En <Link href="/tratamientos">Tratamientos</Link> juntamos las notas que cuentan una decisión oficial: un medicamento o una
            terapia que se autoriza, que los prestadores tienen que cubrir o que cambia la forma en que se indica. Un programa lee la
            normativa que publica el Ministerio de Salud Pública y toma el texto de los decretos de IMPO, el diario oficial. La inteligencia
            artificial decide qué notas entran, con los mismos controles que las demás.
          </p>
          <p>
            El registro de medicamentos del ministerio no publica sus novedades. Las buscamos en las respuestas que da a pedidos de acceso a
            la información, donde dice qué medicamentos registró. Esas respuestas salen a veces meses después del informe, y sólo hablan de
            lo que alguien preguntó: puede faltar alguna decisión.
          </p>
          <h2>Seguimiento de compromisos</h2>
          <p>
            Los plazos se cargan a mano, con el documento que los prueba. Un compromiso figura cumplido sólo cuando hay un documento público
            que lo muestra. Cualquiera puede ver y discutir los cambios en el <Outside href={SITE.repo}>repositorio público</Outside>.
          </p>
          <h2>Lista de psiquiatras</h2>
          <p>
            Una persona figura en la <Link href="/psiquiatras">lista</Link> cuando se cumplen dos cosas: una institución o su propia página
            dice dónde atiende o enseña, y su título está en el registro del Ministerio de Salud Pública. Un programa junta los datos, la
            mayoría cada semana, y, si el nombre puede ser de dos personas, no publica a ninguna. No hay puntajes, opiniones ni denuncias, y
            nadie paga por figurar. Quien no quiera estar puede pedirlo desde <Link href="/contacto">Contacto</Link>.
          </p>
          <h2>Errores</h2>
          <p>
            Podés <Link href="/contacto">avisar un error</Link>. Lo que corregimos queda anotado en{' '}
            <Link href="/correcciones">Correcciones</Link>.
          </p>
          <h2>Fuentes que leemos</h2>
          <p>
            De los medios tomamos los hechos, los contamos con palabras propias y enlazamos la nota original. Los diarios por suscripción
            sólo se enlazan. De Instagram leemos cuentas de instituciones, nunca de personas.
          </p>
          <p>
            Del Parlamento buscamos lo que se decidió sobre salud mental en las sesiones de las dos cámaras. Las leemos en el subtitulado
            automático de sus videos oficiales, que reúne Con la tuya, otro sitio del mismo responsable. Ese texto puede oír mal un nombre o
            una cifra: por eso el enlace lleva al momento exacto del video.
          </p>
          <ul>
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
            Los textos y datos propios tienen licencia{' '}
            <Outside href="https://creativecommons.org/licenses/by/4.0/deed.es">CC BY 4.0</Outside>: podés usarlos citando a Trama y
            enlazando la página. Las citas y los artículos originales son de sus autores.
          </p>
        </div>
      </Page>
    </>
  );
}
