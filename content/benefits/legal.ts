import type { Benefit } from '@/lib/benefits';

export const LEGAL: Benefit[] = [
  {
    slug: 'consultorio-juridico-udelar',
    name: 'Abogados gratis de la Facultad de Derecho',
    area: 'derechos',
    where: ['Montevideo'],
    summary: 'El Consultorio Jurídico atiende gratis a personas que viven en Montevideo y ganan hasta $ 55.000 nominales, valor de 2026.',
    mental:
      'No pide ni nombra una condición de salud: miran el ingreso y dónde vivís. Puede servir para reclamar un medicamento que tu prestador no te da.',
    gives: ['Consultas legales y defensa, salvo en temas penales y de violencia doméstica.', 'Amparos para reclamar medicamentos.'],
    who: [
      'Personas que viven en Montevideo con ingresos nominales de hasta $ 55.000.',
      'También hay consultorios en Maldonado, Salto, Artigas y Paysandú.',
    ],
    papers: ['Cédula.', 'Comprobante de ingresos.'],
    steps: [
      'Pedí hora en la agenda web, que abre dos veces por semestre, o llamá para saber cuándo abre.',
      'Andá a Colonia 1801, esquina Tristán Narvaja.',
      'Si es un amparo por un medicamento, escribí a agenda14@fder.edu.uy.',
    ],
    cost: 'Gratis.',
    phones: [
      {
        number: '0800 3337',
        note: 'Consultorio Jurídico, lunes a viernes de 8 a 12.30 y de 17 a 21.30',
      },
      {
        number: '2408 3311',
        note: 'Consultorio Jurídico, interno 105',
      },
    ],
    mail: 'agenda14@fder.edu.uy',
    link: 'https://www.fder.edu.uy/consultorio-juridico/consultante',
    unknowns: ['Si ya volvió la atención presencial en el consultorio para personas con discapacidad.'],
    caveat:
      'No atiende causas penales ni violencia doméstica. Hay otro consultorio para personas con discapacidad y sus familias, con la Comisión Nacional Honoraria de la Discapacidad: 2402 4412 y 091 756 406. Su página avisa que el local está en reparación.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Facultad de Derecho, Consultorio Jurídico',
        url: 'https://www.fder.edu.uy/consultorio-juridico/consultante',
      },
      {
        name: 'Comisión Nacional Honoraria de la Discapacidad, Consultorio Jurídico',
        url: 'https://cnhd.org.uy/servicios/consultorio-juridico/',
      },
    ],
  },
  {
    slug: 'defensoria-publica',
    name: 'Defensoría Pública',
    area: 'derechos',
    where: [],
    summary: 'El Poder Judicial pone un abogado para quien no puede pagarlo, en todo el país.',
    mental:
      'No depende de un diagnóstico. La Ley 19.529 dice que la persona usuaria de salud mental tiene derecho a contar con un abogado cuando haga falta para proteger su persona y sus bienes.',
    gives: ['Consejo, orientación y un abogado que te representa.'],
    who: [
      'Cualquier persona que vive en Uruguay. Para representarte miran tus ingresos. La guía del MIDES habla de un tope de 5 BPC y dice que también cuentan el alquiler y si tenés cónyuge.',
    ],
    papers: ['Cédula, si la tenés. No es excluyente.'],
    steps: [
      'Llamá al 1907 y pedí por la defensoría de tu ciudad y de tu tema.',
      'En Montevideo, la de Familia está en Av. Uruguay 941, interno 8285.',
    ],
    phones: [
      {
        number: '1907',
        note: 'Poder Judicial',
      },
    ],
    mail: 'info@poderjudicial.gub.uy',
    link: 'https://www.poderjudicial.gub.uy/institucional/defensorias-publicas',
    unknowns: ['Los topes de ingreso vigentes, en una norma del Poder Judicial.'],
    caveat: 'El tope de 5 BPC está en la guía del MIDES, que no tiene fecha.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Poder Judicial, Defensorías públicas',
        url: 'https://www.poderjudicial.gub.uy/institucional/defensorias-publicas',
      },
      {
        name: 'Guía de recursos MIDES, Defensoría Pública',
        url: 'https://guiaderecursos.mides.gub.uy/74643/crc32',
      },
      {
        name: 'IMPO, Ley 19.529, artículo 6',
        url: 'https://www.impo.com.uy/bases/leyes/19529-2017',
      },
    ],
  },
  {
    slug: 'denuncia-por-discriminacion',
    name: 'Reclamar si te discriminan por un diagnóstico',
    area: 'derechos',
    where: [],
    summary:
      'La ley prohíbe discriminarte por un diagnóstico de salud mental, actual o pasado, y podés denunciarlo gratis en la Institución Nacional de Derechos Humanos.',
    mental: 'Sí, es un derecho de la Ley de Salud Mental.',
    gives: [
      'El derecho a no ser identificado ni discriminado por un diagnóstico actual o pasado.',
      'El derecho a cambiar de profesional o de equipo, a ver tu historia clínica y a estar acompañado.',
    ],
    who: ['Personas usuarias de servicios de salud mental.'],
    papers: ['Lo que tengas por escrito sobre lo que pasó. No es obligatorio.'],
    steps: ['Contá lo que pasó por teléfono o por correo.', 'Si vas en persona a Bulevar Artigas 1532, pedí hora antes.'],
    phones: [
      {
        number: '1948',
        note: 'Institución Nacional de Derechos Humanos, opción 2 para denuncias',
      },
    ],
    mail: 'denuncias@inddhh.gub.uy',
    link: 'https://www.impo.com.uy/bases/leyes/19529-2017',
    unknowns: ['Cuánto demora la respuesta.'],
    caveat: 'La Institución recomienda y media: no es un juzgado.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'IMPO, Ley 19.529, artículo 6',
        url: 'https://www.impo.com.uy/bases/leyes/19529-2017',
      },
      {
        name: 'Protocolo de educación inclusiva 2025, contactos',
        url: 'https://www.gub.uy/institucion-nacional-derechos-humanos-uruguay/sites/institucion-nacional-derechos-humanos-uruguay/files/documentos/publicaciones/Protocolo%20-%20GT%20Educaci%C3%B3n%20Inclusiva_1.pdf',
      },
    ],
  },
];
