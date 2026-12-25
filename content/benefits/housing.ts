import type { Benefit } from '@/lib/benefits';

export const HOUSING: Benefit[] = [
  {
    slug: 'vivienda-con-apoyo-mides',
    name: 'Casas y apoyos para vivir, del MIDES',
    area: 'vivienda',
    where: ['Montevideo', 'Canelones', 'Cerro Largo', 'Colonia', 'Florida', 'Lavalleja', 'Rocha', 'Salto', 'San José', 'Tacuarembó'],
    summary:
      'El Programa de Salud Mental del MIDES ofrece casas de medio camino, viviendas con apoyo y ayuda para pagar un lugar a personas con problemas de salud mental o de consumo en una situación social muy difícil.',
    mental: 'Sí, está hecho para esto. Nombra la salud mental y el uso problemático de drogas. El problema de juego no aparece.',
    gives: [
      'Casas de medio camino, viviendas supervisadas, viviendas con apoyo, casas autogestionadas y hogares asistidos.',
      'Bonos habitacionales.',
      'Centros diurnos.',
    ],
    who: [
      'Personas de 18 años o más con problemas de salud mental o uso problemático de drogas.',
      'Alta vulnerabilidad social.',
      'Tienen a ASSE como prestador de salud.',
    ],
    papers: ['Cédula.', 'Informe médico y social.'],
    steps: [
      'Escribí o llamá al MIDES y pedí por el Programa de Salud Mental, o pedí al equipo que te atiende que haga la derivación.',
      'Vas a tener entrevistas con el equipo técnico.',
      'Un equipo de varias profesiones evalúa y decide el lugar.',
    ],
    phones: [
      {
        number: '2400 0302',
        note: 'MIDES',
      },
    ],
    link: 'https://guiaderecursos.mides.gub.uy/217965/programa-de-salud-mental',
    unknowns: [
      'Cuántos lugares hay y cuánto se espera.',
      'En qué departamentos funciona cada apoyo: una página del MIDES nombra sólo Montevideo y Canelones, y otra suma ocho más. Preguntá por el tuyo.',
      'No encontramos una cuota para personas con discapacidad en las cooperativas de vivienda.',
    ],
    caveat:
      'Para discapacidad con dependencia, de 18 a 64 años, el MIDES tiene otro programa: Alojamientos con Apoyos. Los dos están en nuestro directorio de servicios. La Ley 19.529 dice que se fomentarán planes de vivienda para personas con trastorno mental severo, pero eso no da un derecho que puedas reclamar en una ventanilla.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'MIDES, Guía de Recursos, Programa de Salud Mental',
        url: 'https://guiaderecursos.mides.gub.uy/217965/programa-de-salud-mental',
      },
      {
        name: 'MIDES, Programa de Salud Mental, departamentos',
        url: 'https://www.gub.uy/ministerio-desarrollo-social/node/12765',
      },
    ],
    mail: 'saludmentaldnps@mides.gub.uy',
    time: 'Depende de los cupos.',
    ifDenied: 'Pedí que te digan el motivo y si hay lista de espera.',
  },
  {
    slug: 'refugio-situacion-de-calle',
    name: 'Refugio para quien está en la calle',
    area: 'vivienda',
    where: [],
    summary: 'El MIDES recibe avisos y ofrece un lugar para dormir a personas de 18 años o más que están en la calle.',
    mental: 'No hace falta un diagnóstico. El programa puede postularte a los programas de salud mental y de consumo cuando corresponde.',
    gives: [
      'Un lugar para pasar la noche, o centros abiertos las 24 horas.',
      'El equipo puede postularte a programas de salud mental y de uso problemático de drogas.',
    ],
    who: ['Personas de 18 años o más en situación de calle.'],
    papers: [],
    steps: [
      'En Montevideo, llamá gratis al 0800 3650 o escribí por WhatsApp al 091 365 000.',
      'En los demás departamentos, llamá al 911.',
      'Decí dónde está la persona.',
    ],
    phones: [
      {
        number: '0800 3650',
        note: 'Montevideo, gratis',
      },
      {
        number: '091 365 000',
        note: 'Montevideo, WhatsApp',
      },
      {
        number: '911',
        note: 'Los demás departamentos',
      },
    ],
    link: 'https://www.gub.uy/presidencia/comunicacion/noticias/telefono-mides-personas-situacion-calle',
    unknowns: [
      'Cuántos lugares hay libres.',
      'La noticia presenta estas líneas para avisar por otra persona. No aclara si sirven para pedir lugar para vos.',
    ],
    caveat: 'El número anterior, 0800 8798, desvía al nuevo. La página que describe los centros es de 2021.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Presidencia, nuevas vías del MIDES, abril de 2026',
        url: 'https://www.gub.uy/presidencia/comunicacion/noticias/telefono-mides-personas-situacion-calle',
      },
      {
        name: 'MIDES, Programa Calle',
        url: 'https://www.gub.uy/ministerio-desarrollo-social/node/9797',
      },
    ],
  },
  {
    slug: 'garantia-de-alquiler',
    name: 'Garantía de alquiler del Estado',
    area: 'vivienda',
    where: [],
    summary: 'El Estado sale de garantía para que alquiles, si en tu casa hay un sueldo formal.',
    mental:
      'No nombra la discapacidad ni la salud mental: no da ventaja ni te deja afuera. Si tu único ingreso es una pensión, esta garantía no es la tuya: el trámite manda a jubilados y pensionistas a la garantía de la Contaduría General de la Nación.',
    gives: ['Un certificado de garantía para alquilar una vivienda de hasta 18 UR por mes, o 21 UR si es promovida.'],
    who: [
      'Mayores de 18 años con ingresos líquidos del hogar de 15 a 100 UR. El plan para jóvenes de 18 a 29 años pide de 30 a 100 UR.',
      'El ingreso mínimo tiene que venir de un trabajo formal, con más de 3 meses de continuidad.',
      'Sin una propiedad en el mismo departamento.',
      'Hasta 4 incumplimientos en el Clearing, con refinanciación, y sin categoría 4 o 5 en el Banco Central.',
    ],
    papers: [
      'Cédula de todas las personas del hogar.',
      'Recibos de sueldo de los últimos 3 meses.',
      'Historia laboral del BPS.',
      'Recibos de otros ingresos, como pensión o asignación.',
      'Facturas del último mes de los gastos fijos.',
    ],
    steps: [
      'Empezá el trámite en línea o llamá al 0800 46427.',
      'Presentá los papeles.',
      'Con la aprobación, hacé el depósito y descargá el certificado.',
      'Buscá la vivienda dentro del plazo.',
    ],
    time: 'Tenés 120 días para encontrar vivienda desde que sale el certificado.',
    cost: 'Un depósito, por única vez, de 24 % del monto de la garantía. Además, 3 % del alquiler por mes. El dueño paga otro 3 %.',
    phones: [
      {
        number: '0800 46427',
        note: 'Ministerio de Vivienda',
      },
    ],
    link: 'https://www.gub.uy/tramites/garantia-alquiler',
    unknowns: ['Las condiciones de la garantía de la Contaduría para quien cobra una pensión por invalidez.'],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'gub.uy, Garantía de alquiler',
        url: 'https://www.gub.uy/tramites/garantia-alquiler',
      },
      {
        name: 'Ministerio de Vivienda, Garantía de alquiler',
        url: 'https://www.gub.uy/ministerio-vivienda-ordenamiento-territorial/politicas-y-gestion/garantia-alquiler',
      },
      {
        name: 'gub.uy, Alquiler social, teléfono',
        url: 'https://www.gub.uy/tramites/solicitud-postulacion-alquiler-social-abriendo-puertas-alquiler',
      },
    ],
  },
  {
    slug: 'alquiler-social-abriendo-puertas',
    name: 'Alquiler social Abriendo Puertas',
    area: 'vivienda',
    where: ['Montevideo', 'Artigas', 'Tacuarembó'],
    summary:
      'Alquila viviendas públicas a un precio más bajo, con prioridad para un adulto solo que tiene a cargo niños o personas con discapacidad, y para jóvenes de 18 a 29 años.',
    mental:
      'Dice personas con discapacidad a cargo, sin aclarar de qué tipo. No nombra la salud mental. La prioridad es para quien cuida a esa persona: no hay un cupo para quien vive solo por tener una discapacidad.',
    gives: ['Una vivienda de 1, 2 o 3 dormitorios, con un subsidio si te corresponde.'],
    who: [
      'Un adulto solo con niñas, niños, adolescentes o personas con discapacidad a cargo.',
      'Jóvenes de 18 a 29 años, solos o en pareja.',
      'Sin otro subsidio de vivienda del Estado, sin deudas con el Ministerio de Vivienda o la ANV y sin categoría 5 en el Banco Central.',
      'Cada llamado fija un ingreso mínimo.',
    ],
    papers: ['Documento de identidad.', 'Lo que pida cada llamado.'],
    steps: [
      'Mirá si hay un llamado abierto en la página del trámite.',
      'Postulate en línea con tu usuario gub.uy, o pedí agenda por teléfono.',
      'Podés anotarte en más de un llamado.',
    ],
    time: 'Funciona por llamados. Mirá en la página si hay uno abierto.',
    cost: 'No tiene costo.',
    phones: [
      {
        number: '0800 46427',
        note: 'Montevideo',
      },
      {
        number: '4632 9163',
        note: 'Tacuarembó',
      },
      {
        number: '4773 0744',
        note: 'Artigas',
      },
    ],
    link: 'https://www.gub.uy/tramites/solicitud-postulacion-alquiler-social-abriendo-puertas-alquiler',
    unknowns: ['Cuándo abre el próximo llamado.', 'Con qué papel se prueba la discapacidad, en una fuente oficial.'],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'gub.uy, Alquiler social Abriendo Puertas',
        url: 'https://www.gub.uy/tramites/solicitud-postulacion-alquiler-social-abriendo-puertas-alquiler',
      },
    ],
  },
];
