import type { Source } from '@/lib/processes';
import type { Treatment } from '@/lib/site';

/*
 * What each kind of decision means, read on the linked official page. The decisions themselves are not here:
 * the daily pipeline finds them and writes them as stories.
 */
export const CHECKED_ON = '2026-12-24';

const FORMULARY: Source = {
  name: 'IMPO, Decreto 130/017, artículos 1 y 2',
  url: 'https://www.impo.com.uy/bases/decretos/130-2017',
};

export const MEANINGS: Record<Treatment, { means: string; sources: Source[] }> = {
  autorizacion: {
    means:
      'El Ministerio de Salud Pública evalúa, inscribe y autoriza cada medicamento. Sin ese registro no se puede vender ni usar. Que esté registrado no obliga a tu prestador a dártelo.',
    sources: [{ name: 'IMPO, Decreto-Ley 15.443, artículo 3', url: 'https://www.impo.com.uy/bases/decretos-ley/15443-1983/3' }, FORMULARY],
  },
  cobertura: {
    means:
      'El Formulario Terapéutico de Medicamentos es la lista que los prestadores tienen que cubrir. Algunos medicamentos tienen un protocolo con condiciones, y otros los cubre el Fondo Nacional de Recursos.',
    sources: [FORMULARY],
  },
  indicacion: {
    means:
      'La norma también dice quién puede indicar cada medicamento fuera de una internación: medicina general o sólo un especialista. Otras fijan cuánto puede durar una receta.',
    sources: [
      {
        name: 'MSP, Ordenanza 426/026',
        url: 'https://www.gub.uy/ministerio-salud-publica/institucional/normativa/ordenanza-n-426026-cambio-nivel-prescripcion-del-formulario-terapeutico',
      },
      { name: 'IMPO, Decreto 66/026', url: 'https://www.impo.com.uy/bases/decretos-originales/66-2026' },
    ],
  },
};

/**
 * The articles the meanings above rest on, in the version in force. `npm run jobs -- references` compares them every
 * week with `content/references.json`: when one changes, read it, correct the meaning if it needs it, and commit the
 * file that job leaves.
 */
export const ARTICLES = [
  'https://www.impo.com.uy/bases/decretos-ley/15443-1983/3',
  'https://www.impo.com.uy/bases/decretos/130-2017/1',
  'https://www.impo.com.uy/bases/decretos/130-2017/2',
  'https://www.impo.com.uy/bases/decretos/454-1976/98',
];

/** What the ministry handed over when somebody asked for the whole register. Its online search did not open on the day of the check. */
export const REGISTER_COPY: Source & { day: string } = {
  name: 'Copia del registro que entregó el MSP',
  url: 'https://www.gub.uy/ministerio-salud-publica/institucional/informacion-gestion/informes-sobre-solicitudes-acceso-informacion-publica-2026-222',
  day: '2025-12-30',
};

export const REGISTER: Source = {
  name: 'Consulta de medicamentos registrados, MSP',
  url: 'https://listadomedicamentos.msp.gub.uy/ListadoMedicamentos/servlet/com.listadomedicamentos.listadomedicamentos',
};
