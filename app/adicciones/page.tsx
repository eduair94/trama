import { ConcernShelves, MoreHelp, NotDiagnosis } from '@/components/concern';
import { Emergency, HelpBox } from '@/components/blocks';
import { Box, Columns, Heading, Inside, Phone, Small } from '@/components/ui';
import { staticMetadata } from '@/lib/metadata';
import { addressOf } from '@/lib/services';

export const metadata = staticMetadata('/adicciones');

export default function Addictions() {
  return (
    <>
      <Heading title="Adicciones: dónde pedir ayuda">
        <p>
          Con o sin sustancias: alcohol, drogas, apuestas, videojuegos, pantallas. Elegí un tema y vas a ver por dónde empezar, quién
          atiende y qué grupos hay.
        </p>
      </Heading>
      <Columns
        aside={
          <>
            <HelpBox />
            <MoreHelp />
            <NotDiagnosis about="/adicciones" />
          </>
        }
      >
        <Box title="Para hablar con alguien ahora" className="mb-9">
          <p>
            Alcohol y otras drogas: <Phone inline number="*1020" /> desde el celular o <Phone inline number="2309 1020" />, las 24 horas.
            También puede llamar la familia.
          </p>
          <p>
            Problemas con el juego: <Phone inline number="0800 8631" />, gratis, de 10 a 14 y de 17 a 19, salvo feriados. También orienta a
            familiares.
          </p>
          <Small>
            <Inside href={addressOf({ tipo: 'drogas' })} alone>
              Todos los centros y grupos, por departamento
            </Inside>
          </Small>
        </Box>
        <Emergency className="mb-9" />
        <ConcernShelves section="adicciones" />
        <p className="mt-6">
          Si lo que cuesta es la comida o los atracones, mirá{' '}
          <Inside href="/trastornos/trastornos-de-la-conducta-alimentaria">Trastornos de la conducta alimentaria</Inside>.
        </p>
      </Columns>
    </>
  );
}
