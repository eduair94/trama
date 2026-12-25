import type { Benefit } from '@/lib/benefits';

export const CARE: Benefit[] = [
  {
    slug: 'asistente-personal',
    name: 'Asistente personal del Sistema de Cuidados',
    area: 'cuidados',
    where: [],
    summary:
      'Paga todo o parte de una persona que ayuda en casa 80 horas por mes a quien tiene una dependencia severa y es menor de 30 o mayor de 80 años.',
    mental:
      'El Sistema de Cuidados cuenta la pérdida de autonomía psíquica, además de la física y la intelectual. Pero un diagnóstico no alcanza: decide el grado de dependencia que mide el equipo. Entre los 30 y los 80 años no hay lugar en este programa: mirá el Programa de Apoyo Parcial.',
    gives: [
      'Una persona formada que ayuda con las tareas de cada día, 80 horas por mes.',
      'Un subsidio según los ingresos de tu casa: total hasta 3 BPC, 67 % de 3 a 6 BPC, 33 % de 6 a 11 BPC. Con más de 11 BPC no hay subsidio.',
    ],
    who: [
      'Personas de 0 a 29 años o mayores de 80, con dependencia severa.',
      'Viven en una casa particular, no en una residencia ni en un hospital.',
      'Tienen ciudadanía natural o legal, o 10 años de residencia.',
    ],
    papers: ['Cédula.', 'Lo que te pida el equipo en la visita.'],
    steps: [
      'Llamá al 0800 1811 o escribí al correo del Sistema de Cuidados para postularte.',
      'Un equipo va a tu casa y mide el grado de dependencia.',
      'Si te aprueban, elegí a la persona en el registro del BPS. No puede ser un familiar cercano.',
      'Avisá al BPS a quién elegiste.',
    ],
    time: 'Tenés 120 días para elegir a la persona. Si se pasa el plazo sin prórroga, hay que empezar de nuevo.',
    cost: 'Depende de los ingresos del hogar.',
    ifDenied:
      'Podés pedir que revisen la decisión si cambió la situación, si midieron mal la dependencia o si hubo un error con los ingresos.',
    phones: [
      {
        number: '0800 1811',
        note: 'Sistema de Cuidados',
      },
    ],
    mail: 'sistemadecuidados@mides.gub.uy',
    link: 'https://www.gub.uy/sistema-cuidados/node/640',
    unknowns: ['Cuánto demora la visita y si hay lista de espera.'],
    caveat: 'El plan 2026 a 2030 habla de cambios. Confirmá las edades antes de pedirlo.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Sistema de Cuidados, Asistentes personales',
        url: 'https://www.gub.uy/sistema-cuidados/node/640',
      },
      {
        name: 'Sistema de Cuidados, Personas con discapacidad',
        url: 'https://www.gub.uy/sistema-cuidados/politicas-y-gestion/personas-discapacidad-situacion-dependencia',
      },
      {
        name: 'Sistema de Cuidados, teléfono',
        url: 'https://www.gub.uy/sistema-cuidados/tramites-y-servicios/servicios/teleasistencia-casa',
      },
      {
        name: 'IMPO, Decreto 117/016',
        url: 'https://www.impo.com.uy/bases/decretos/117-2016',
      },
      {
        name: 'BPS, Programa de asistentes personales',
        url: 'https://www.bps.gub.uy/9973/programa-de-asistentes-personales.html',
      },
    ],
  },
  {
    slug: 'programa-apoyo-parcial',
    name: 'Programa de Apoyo Parcial, de 30 a 65 años',
    area: 'cuidados',
    where: ['Montevideo', 'Canelones', 'Cerro Largo', 'Paysandú', 'Rivera', 'Rocha'],
    summary:
      'Manda a una persona que acompaña por horas a quien tiene entre 30 y 65 años, una discapacidad y dependencia moderada o severa.',
    mental:
      'Sí. El documento del programa nombra la discapacidad física, mental o intelectual. Hace falta una dependencia moderada o severa: el diagnóstico solo no alcanza.',
    gives: ['Un operador de apoyo, dentro o fuera de tu casa, hasta 20 horas por mes.', 'También es un respiro para quien cuida.'],
    who: [
      'Personas de 30 a 65 años con discapacidad y dependencia moderada o severa.',
      'Viven en Montevideo, Canelones, Cerro Largo, Paysandú, Rivera o Rocha.',
    ],
    papers: ['Cédula.', 'Informe médico.', 'Certificados de ingresos de la familia.'],
    steps: [
      'Llamá al número de tu zona o escribí al correo del programa.',
      'Juntá los papeles.',
      'El equipo hace una visita a tu casa para conocer la situación.',
    ],
    phones: [
      {
        number: '091 787 160',
        note: 'Montevideo',
      },
      {
        number: '2400 0302',
        note: 'Paysandú, interno 4512. Resto del país, interno 6144',
      },
      {
        number: '099 566 856',
        note: 'Todo el país',
      },
    ],
    mail: 'operadoresdeapoyo@mides.gub.uy',
    link: 'https://guiaderecursos.mides.gub.uy/28385/programa-de-apoyo-parcial',
    unknowns: ['Cuánto demora y si hay lista de espera.', 'Si las horas y los cupos siguen iguales: el documento es de 2023.'],
    caveat: 'Tiene pocos lugares: el documento de 2023 habla de 100 a 130 cupos a la vez.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Guía de recursos MIDES, Programa de Apoyo Parcial',
        url: 'https://guiaderecursos.mides.gub.uy/28385/programa-de-apoyo-parcial',
      },
      {
        name: 'MIDES, documento del programa, 2023',
        url: 'https://www.gub.uy/ministerio-desarrollo-social/sites/ministerio-desarrollo-social/files/documentos/publicaciones/SNCyD_Discapacidad_2023_%20Apoyo%20Parcial.pdf',
      },
    ],
  },
  {
    slug: 'centros-de-dia-y-teleasistencia',
    name: 'Centros de día y teleasistencia para mayores',
    area: 'cuidados',
    where: [],
    summary:
      'Para personas mayores con dependencia leve o moderada: un centro de día gratis desde los 65 años y un botón de aviso en casa desde los 70.',
    mental:
      'La página de centros de día dice que la dependencia puede venir de límites físicos o mentales. La de teleasistencia no habla de salud mental: cuentan la edad y la dependencia.',
    gives: [
      'Centro de día: actividades y cuidados 2, 3 o 5 días por semana, sin costo.',
      'Teleasistencia: una pulsera o un collar para avisar a la familia, a un vecino o al servicio médico, las 24 horas. El subsidio depende de los ingresos y puede ser total.',
    ],
    who: [
      'Centro de día: 65 años o más, con dependencia leve o moderada, y un centro cerca.',
      'Teleasistencia: 70 años o más, con dependencia leve o moderada, teléfono fijo y electricidad en casa.',
    ],
    papers: ['Cédula.', 'Ingresos del hogar, para el subsidio de teleasistencia.'],
    steps: ['Llamá al 0800 1811 y preguntá por el servicio que te sirve.', 'Preguntá si hay un centro de día en tu zona.'],
    cost: 'Los centros de día no tienen costo. La teleasistencia puede ser gratis o tener una parte a tu cargo.',
    phones: [
      {
        number: '0800 1811',
        note: 'Sistema de Cuidados',
      },
    ],
    link: 'https://www.gub.uy/sistema-cuidados/tramites-y-servicios/servicios/centros-dia',
    unknowns: ['El costo de teleasistencia en 2026: la página muestra valores de 2019.'],
    caveat: 'Hay centros en pocos lugares: Montevideo, Pando, La Paz, Tranqueras, Rocha, Juan Lacaze, Melo, Paysandú y Paso de los Toros.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Sistema de Cuidados, Centros de día',
        url: 'https://www.gub.uy/sistema-cuidados/tramites-y-servicios/servicios/centros-dia',
      },
      {
        name: 'Sistema de Cuidados, Teleasistencia',
        url: 'https://www.gub.uy/sistema-cuidados/tramites-y-servicios/servicios/teleasistencia-casa',
      },
    ],
  },
  {
    slug: 'licencia-para-cuidar-a-un-familiar',
    name: 'Licencia para cuidar a un familiar con discapacidad',
    area: 'cuidados',
    where: [],
    summary: 'Si tenés a cargo un familiar con discapacidad, tenés 96 horas de licencia por año. Dos tercios son pagas.',
    mental: 'No nombra la salud mental. Se prueba la discapacidad, no el diagnóstico.',
    gives: [
      '96 horas al año, juntas o separadas. Se pagan hasta 64.',
      'En el sector privado, además, hasta 10 días pagos al año para controles médicos de un hijo con discapacidad.',
    ],
    who: [
      'Trabajadores privados y funcionarios públicos con familiares a cargo.',
      'Cuenta como familiar: padre, madre, hijos, cónyuge, concubinos y hermanos.',
    ],
    papers: [
      'En el sector privado, uno de estos: certificado médico que diga que hay discapacidad, constancia del registro o recibo de la pensión por invalidez.',
    ],
    steps: ['Juntá uno de los comprobantes.', 'Avisá en el trabajo. Para controles de un hijo, con 48 horas de anticipación.'],
    ifDenied:
      'Si trabajás en una empresa, consultá en la Inspección General del Trabajo. Si sos funcionario público, reclamá en tu organismo.',
    phones: [
      {
        number: '0800 7171',
        note: 'Inspección General del Trabajo',
      },
    ],
    link: 'https://www.impo.com.uy/bases/leyes/18345-2008',
    unknowns: [],
    caveat: 'Estar enfermo un familiar no da derecho a que te certifiquen a vos. El teléfono sale de un folleto de 2021.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'IMPO, Ley 18.345, licencias especiales privadas',
        url: 'https://www.impo.com.uy/bases/leyes/18345-2008',
      },
      {
        name: 'IMPO, Ley 19.996, licencia de funcionarios públicos por familiar con discapacidad',
        url: 'https://www.impo.com.uy/bases/leyes/19996-2021/21',
      },
      {
        name: 'BPS, taller sobre incapacidad laboral para médicos',
        url: 'https://www.bps.gub.uy/bps/file/12884/17/taller-de-sensibilizacion-incapacidad-laboral.pdf',
      },
      {
        name: 'MTSS y BPS, folleto sobre trabajo y discapacidad',
        url: 'https://www.bps.gub.uy/bps/file/18527/2/folleto-accesible.pdf',
      },
    ],
  },
];
