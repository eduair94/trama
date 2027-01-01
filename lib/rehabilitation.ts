import type { Service } from './services';

/** What a centre of rehabilitation costs, as far as its pages say. */
export const PAYS = {
  gratis: { title: 'Gratis', about: 'Su página dice que no se paga.' },
  dicho: { title: 'Gratis, según el centro', about: 'El centro lo dijo en la prensa. Su página no lo confirma: preguntalo al llamar.' },
  publico: {
    title: 'Públicos',
    about: 'Son de ASSE o del MIDES. Si no dice el costo, es que no lo encontramos publicado: preguntalo cuando pidas el lugar.',
  },
  precio: { title: 'Con el precio publicado', about: 'Son privados. Confirmá el precio y qué incluye antes de decidir.' },
  consultar: {
    title: 'Sin el precio publicado',
    about: 'Son privados o de organizaciones sociales. Pedí el precio por escrito, y preguntá si hay convenio o tarifa según ingresos.',
  },
} as const;
export type Pay = keyof typeof PAYS;
export const payKeys = Object.keys(PAYS) as Pay[];

export const payOf = ({ free, saidFree, runBy, cost }: Pick<Service, 'free' | 'saidFree' | 'runBy' | 'cost'>): Pay =>
  free ? 'gratis' : saidFree ? 'dicho' : runBy === 'publico' ? 'publico' : cost && /\$\s*\d/.test(cost) ? 'precio' : 'consultar';
