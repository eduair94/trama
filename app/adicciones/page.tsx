import { MoreHelp, NotDiagnosis } from '@/components/about-health';
import { ConcernShelves } from '@/components/concern';
import { Emergency, HelpBox } from '@/components/blocks';
import { Box, Columns, Heading, Inside, Phone, Small } from '@/components/ui';
import { staticMetadata } from '@/lib/metadata';
import { addressOf } from '@/lib/services';

export const metadata = staticMetadata('/adicciones');

export default function Addictions() {
  return (
    <>
      <Heading path="/adicciones" title="Adicciones: dónde pedir ayuda" symbol="barco">
        <p>
          Con o sin sustancias: alcohol, drogas, apuestas, videojuegos, pantallas. Elegí un tema y vas a ver por dónde empezar, quién
          atiende y qué grupos hay.
        </p>
      </Heading>
      <Columns
        first={<HelpBox />}
        aside={
          <>
            <MoreHelp />
            <NotDiagnosis about="/adicciones" />
          </>
        }
      >
        <Box title="Para hablar con alguien ahora" className="mb-5">
          <h3 className="font-bold">Alcohol y otras drogas, las 24 horas</h3>
          <div className="flex flex-wrap gap-2">
            <Phone strong number="*1020" className="text-h3" />
            <Phone number="2309 1020" className="text-h3" />
          </div>
          <Small>El *1020 es desde el celular. También puede llamar la familia.</Small>
          <h3 className="font-bold">Problemas con el juego, gratis</h3>
          <Phone number="0800 8631" className="text-h3" />
          <Small>De 10 a 14 y de 17 a 19, salvo feriados. También orienta a familiares.</Small>
        </Box>
        <Emergency className="mb-5" />
        <p className="mb-5">
          <Inside href={addressOf({ tipo: 'drogas' })} alone strong>
            Todos los centros y grupos, por departamento
          </Inside>
        </p>
        <ConcernShelves section="adicciones" />
        <p className="mt-6">
          Si lo que cuesta es la comida o los atracones, mirá{' '}
          <Inside href="/trastornos/trastornos-de-la-conducta-alimentaria">Trastornos de la conducta alimentaria</Inside>.
        </p>
      </Columns>
    </>
  );
}
