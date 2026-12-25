import { companies, type Tools } from '@/lib/measurement';
import { OnMeasuredPages } from './measurement';
import { Button, Inside, Page } from './ui';

/** Two buttons that weigh the same, in a plain form. */
export const MeasurementForm = () => (
  <form action="/api/medicion" method="post" className="flex flex-wrap gap-2">
    <Button name="respuesta" value="si">
      Acepto
    </Button>
    <Button name="respuesta" value="no">
      No, gracias
    </Button>
  </form>
);

/** Part of the page, not on top of it, and never on a page that is not measured: nobody has to answer to get help. */
export const MeasurementQuestion = ({ tools }: { tools: Tools }) => (
  <OnMeasuredPages>
    <aside aria-label="Medición" data-chrome className="border-b border-hair py-3 text-small">
      <Page className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2.5">
        <p className="max-w-text">
          ¿Nos ayudás a mejorar Trama? Si aceptás, le contamos a {companies(tools)} qué noticias y secciones leés
          {tools.clarityId && ' y cómo te movés por ellas'}. Nunca lo que buscás, ni si entrás a Ayuda, Adicciones, Trastornos, Beneficios,
          Psiquiatras o Tratamientos. <Inside href="/privacidad">Más detalles</Inside>
        </p>
        <MeasurementForm />
      </Page>
    </aside>
  </OnMeasuredPages>
);
