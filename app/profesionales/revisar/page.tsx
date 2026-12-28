import { Doors } from '@/components/blocks';
import { Box, Bullets, Columns, Heading, Inside, Mail, Section } from '@/components/ui';
import { staticMetadata } from '@/lib/metadata';
import { SITE } from '@/lib/site';

const PATH = '/profesionales/revisar';

/** Those that can do most harm if they are wrong. */
const FIRST = [
  ['/trastornos/depresion', 'Depresión', '¿Puede llevar a alguien a dejar un tratamiento bien indicado?'],
  ['/trastornos/autolesiones', 'Autolesiones', '¿Hay una frase que pueda hacer daño a quien la lee?'],
  ['/adicciones/alcohol', 'Alcohol', '¿Queda claro cuándo dejarlo de golpe es peligroso?'],
  ['/adicciones/tranquilizantes', 'Tranquilizantes', '¿Queda claro que no hay que cortarlos sin un médico?'],
] as const;

export const metadata = staticMetadata(PATH);

export default function Review() {
  return (
    <>
      <Heading title="Ayudanos a revisar una página" trail={{ section: '/profesionales', label: 'Para profesionales', path: PATH }}>
        <p>Si trabajás en salud, leé una página de Trama y decinos qué está mal, qué falta o qué puede hacer daño.</p>
      </Heading>
      <Columns
        aside={
          <Box title="Es voluntario">
            <p>
              Trama no tiene fines de lucro, no recibe dinero de nadie y no tiene publicidad. Tampoco paga por revisar. El responsable es{' '}
              {SITE.responsible}, que es programador y no trabaja en salud.
            </p>
            <Inside href="/como-trabajamos" alone>
              Cómo trabajamos
            </Inside>
          </Box>
        }
      >
        <Section title="Por qué lo pedimos">
          <p>
            Los textos los escribe una inteligencia artificial con fuentes públicas, como la OMS y el Ministerio de Salud Pública, y los
            controla un programa. Todavía no los leyó ningún profesional. Los lee cualquier persona, también alguien que la está pasando
            mal.
          </p>
        </Section>
        <Section title="Por dónde empezar">
          <p>Con una sola ya ayudás. Puede ser una de estas o cualquier otra del sitio.</p>
          <Doors doors={FIRST} two />
        </Section>
        <Section title="Qué mirar">
          <Bullets
            items={[
              'Algo que es incorrecto o quedó viejo.',
              'Una frase que alguien puede entender mal, o que puede llevarlo a dejar un tratamiento.',
              'Una señal de urgencia que falta.',
              'Una palabra que lastima o culpa.',
              'Un trámite o un servicio que en la práctica no funciona como lo contamos.',
            ]}
          />
        </Section>
        <Section title="Cómo mandarlo">
          <p>
            Escribinos desde <Inside href="/contacto?tipo=revision">Contacto</Inside> o a <Mail address={SITE.mail} />. Copiá la frase,
            contanos qué cambiarías y en qué trabajás. Si algo puede poner en riesgo a una persona, empezá con la palabra URGENTE.
          </p>
          <p>
            No mandes datos de pacientes. Si lo tuyo es un servicio que falta, una tesis o un curso, va por{' '}
            <Inside href="/profesionales/aportar">Aportá lo que sabés</Inside>.
          </p>
        </Section>
        <Section title="Qué hacemos con lo que mandes">
          <Bullets
            items={[
              'Lo comparamos con la fuente y corregimos lo que esté mal.',
              <>
                Los errores que corregimos quedan anotados en <Inside href="/correcciones">Correcciones</Inside>.
              </>,
              'No publicamos tu nombre ni decimos que revisaste el sitio, salvo que nos lo pidas.',
            ]}
          />
        </Section>
      </Columns>
    </>
  );
}
