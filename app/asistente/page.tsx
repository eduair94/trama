import { Assistant } from '@/components/assistant';
import { HelpBox } from '@/components/blocks';
import { TakeBack } from '@/components/lending';
import { Body, Bullets, Inside, JsonLd, Phone, Section, Small } from '@/components/ui';
import { NATIONAL_LINE } from '@/content/help';
import { keepsChats } from '@/lib/account-chats';
import { accountsOpen } from '@/lib/identity';
import { staticMetadata } from '@/lib/metadata';
import { paysForAnswers } from '@/lib/settings';
import { pageData } from '@/lib/trail';
import { visitorIfKnown } from '@/lib/visitor';

export const metadata = staticMetadata('/asistente');
const TITLE = 'Preguntale a Trama';

/** The answer to all of them is in the site. Four: they fit over the box on a phone. */
const SAMPLES = [
  '¿Cómo pido hora con un psiquiatra en mi mutualista?',
  '¿Qué papeles piden para la pensión por invalidez?',
  '¿Pueden internar a alguien sin su acuerdo?',
  '¿Qué grupos hay para familiares?',
];

/** What it does and what happens with what is written. In a sheet while there is JavaScript, and in the page without it. */
const About = () => (
  <div className="space-y-5">
    <Section title="Qué puede y qué no" level={3}>
      <Bullets
        items={[
          'Contesta sobre servicios, trámites, derechos, beneficios, psiquiatras, compromisos y noticias de Uruguay.',
          'Podés adjuntar hasta 3 imágenes, por ejemplo una carta o un formulario, y ver qué se leyó en ellas.',
          'En algunos navegadores podés preguntar hablando, y escuchar la respuesta.',
          'No diagnostica, no recomienda tratamientos ni profesionales y no hace de terapeuta.',
          'Puede equivocarse. Antes de decidir algo, leé la página que enlaza.',
        ]}
      />
    </Section>
    <Section title="Quién lee lo que escribís" level={3}>
      <p>
        La empresa que elijas para escribir la respuesta recibe tu pregunta, las imágenes y lo que se habló antes, y lo trata según sus
        condiciones. Sea cual sea, un programa de Trama revisa la respuesta y saca los teléfonos, las cifras y los enlaces que no estén en
        el sitio.
      </p>
      <Small>
        Las conversaciones quedan en tu navegador{accountsOpen() && ' o, si vos querés, en tu cuenta de Trama'}. Podés descargarlas o
        borrarlas. <Inside href="/privacidad#asistente">Más sobre privacidad</Inside>
      </Small>
      <TakeBack />
    </Section>
  </div>
);

export default async function AssistantPage() {
  const reader = await visitorIfKnown();
  const keeps = reader && keepsChats(reader);
  return (
    <>
      <JsonLd data={pageData({ path: '/asistente', title: TITLE })} />
      <Assistant
        title={TITLE}
        welcome={
          <>
            <p>Una inteligencia artificial busca en este sitio, te contesta y te muestra de dónde lo sacó.</p>
            <Small>
              Para hablar con una persona: <Phone inline number={NATIONAL_LINE.number} />, gratis, las 24 horas.
            </Small>
          </>
        }
        about={<About />}
        samples={SAMPLES}
        phones={<HelpBox />}
        paid={paysForAnswers()}
        owner={reader && { id: reader.id, home: keeps === undefined ? 'ask' : keeps ? 'on' : 'off' }}
        enter={accountsOpen() ? '/cuenta?volver=/asistente' : undefined}
      />
      <noscript>
        <Body className="max-w-text">
          <About />
        </Body>
      </noscript>
    </>
  );
}
