/** What somebody who works in mental health can send, and what we need to use it (`/profesionales/aportar`). */
export const CONTRIBUTIONS = {
  correccion: {
    label: 'Una corrección',
    about: 'Algo incorrecto, viejo o que puede hacer daño. Copiá la frase y contanos qué dirías.',
  },
  servicio: {
    label: 'Un servicio o un grupo',
    about: 'Uno que falta, que cerró o que en la práctica funciona distinto a como lo contamos.',
  },
  trabajo: {
    label: 'Una tesis o un artículo',
    about: 'Tuyo o de otra persona, sobre salud mental en Uruguay. Sirve el enlace a ResearchGate, que no leemos por nuestra cuenta.',
  },
  llamado: {
    label: 'Un llamado, un curso o una jornada',
    about: 'Con la fecha, quién lo organiza y el enlace oficial.',
  },
  tema: {
    label: 'Un tema que falta explicar',
    about: 'Lo que te preguntan siempre y nadie encuentra bien explicado, sin contar ningún caso.',
  },
  otra: {
    label: 'Otra cosa',
    about: 'Un dato, una fuente oficial, una idea para mejorar el sitio.',
  },
} as const;
export type Contribution = keyof typeof CONTRIBUTIONS;
export const isContribution = (value: string): value is Contribution => Object.hasOwn(CONTRIBUTIONS, value);

interface Given {
  message: string;
  link: string;
  work: string;
  name: string;
}
/** One text for the panel, where whoever reads it sees at once whether the person may be named. */
export const contributionText = ({ message, link, work, name }: Given) =>
  [
    message,
    [link && `Enlace: ${link}`, work && `Trabaja en: ${work}`, name ? `Quiere figurar como: ${name}` : 'No pidió figurar.']
      .filter(Boolean)
      .join('\n'),
  ].join('\n\n');
