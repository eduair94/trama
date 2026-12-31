import type { Action } from './types';

export const WORK: Action[] = [
  {
    id: 'cambiar-la-organizacion',
    topic: 'organizacion',
    title: 'Cambiar primero la organización del trabajo y sumar apoyo a las personas',
    firm: 'probado',
    steps: [
      'Preguntar al personal, con encuestas, entrevistas y grupos, qué desgasta: carga de trabajo, recursos, funciones, ingresos y reconocimiento.',
      'Elegir con el personal qué cambiar primero, fijar metas y comprometer a las jefaturas.',
      'Designar un equipo interno que impulse los cambios y sumar apoyo a las personas.',
      'Medir el estrés y el agotamiento antes y después, y revisar qué metas se cumplieron.',
    ],
    why: [
      {
        text: 'Una unidad universitaria uruguaya de ginecología y obstetricia cambió su organización. El desgaste profesional (agotamiento por el trabajo) pasó del 63,3 % al 40,0 % entre docentes y residentes.',
        works: ['pubmed:40819969'],
      },
      {
        text: 'En una unidad de ginecología de la Facultad de Medicina, el personal priorizó la carga de trabajo y los recursos. Según los autores, el compromiso de las jefaturas fue clave.',
        works: ['UY_c1b16a2cd47d9bd2df7fcc4a7e72ee84'],
      },
      {
        text: 'Una revisión de 31 estudios de América Latina encontró resultados favorables en los que combinaron cambios en la organización con apoyo a las personas.',
        works: ['openalex:W7125574764'],
      },
      {
        text: 'Un estudio encuestó a 71 maestras de colegios privados de Montevideo. El desgaste se asoció con la falta de reconocimiento y la tensión por lo esperado del puesto.',
        works: ['openalex:W2304257365'],
      },
    ],
    limits: [
      'La prueba en Uruguay no tuvo grupo de comparación. De 76 personas invitadas, 30 hicieron la evaluación final, y no se sabe si el cambio dura.',
      'La unidad de ginecología no cumplió todas las metas. Falta saber si los resultados valen en otros lugares de trabajo.',
      'No encontramos, en estos trabajos, una prueba de que mejorar la paga o aclarar las funciones reduzca el desgaste.',
    ],
  },
  {
    id: 'horas-y-descansos',
    topic: 'organizacion',
    title: 'Limitar las horas, asegurar los descansos y ajustar la carga de cada servicio',
    firm: 'sugerido',
    steps: [
      'Revisar las horas semanales, las jornadas seguidas, las noches y los fines de semana libres de cada persona.',
      'Asegurar pausas en las guardias, un lugar para comer y descansar, 24 horas libres por semana y vacaciones.',
      'Comparar la cantidad de pacientes o casos por persona con el tiempo disponible.',
      'Cubrir las faltas de personal y quitar las tareas ajenas al puesto.',
    ],
    why: [
      {
        text: 'En 96 médicos intensivistas de Uruguay, el estrés laboral severo se asoció con trabajar más de 40 horas semanales en cuidados intensivos.',
        works: ['rmu:872'],
      },
      {
        text: 'En 58 residentes de anestesiología, descansar menos de 15 días al año se asoció con burnout. El burnout es un desgaste ligado al trabajo.',
        works: ['UY_a14038c57f41cf8d58b6820540329697'],
      },
      {
        text: 'Médicos residentes de cuatro hospitales públicos de Montevideo relataron jornadas de hasta 18 horas seguidas sin descanso.',
        works: ['openalex:W4417424765'],
      },
      {
        text: 'De 119 internistas y residentes de Medicina Interna, el 81,5 % dijo que tenía demasiados pacientes para el tiempo disponible.',
        works: ['openalex:W1424306419'],
      },
    ],
    limits: [
      'No encontramos trabajos que probaran estos cambios en Uruguay. Las encuestas muestran asociaciones y no prueban una causa.',
      'En los residentes de anestesiología, el burnout completo no se asoció con claridad con las horas semanales ni con las guardias de 24 horas.',
      'Casi todos los trabajos estudiaron personal de salud. No se sabe si los resultados valen para otros trabajos.',
    ],
  },
  {
    id: 'espacios-de-equipo',
    topic: 'personas',
    title: 'Abrir reuniones periódicas para que el equipo discuta su trabajo y proponga cambios',
    firm: 'probado',
    steps: [
      'Preguntar al personal qué le cuesta en la tarea. Usar encuestas, entrevistas y charlas en grupo.',
      'Reservar reuniones periódicas para hablar de esos problemas y pensar formas de prevenir. Incluir a los mandos medios.',
      'Comprometer a las jefaturas y nombrar un equipo interno que impulse el bienestar del personal.',
      'En terapia intensiva, ofrecer espacios de apoyo al personal de enfermería después de semanas con muertes.',
    ],
    why: [
      {
        text: 'Operadores de una plataforma digital discutieron su trabajo en grupo. La experiencia mostró que esos espacios sirven para crear formas de prevenir y de cambiar el trabajo.',
        works: ['researchgate:419375224'],
      },
      {
        text: 'Mandos medios de enfermería de un centro de terapia intensiva se reunieron en grupo. Las reuniones ayudaron a recuperar la capacidad de pensar en el trabajo.',
        works: ['openalex:W4405429421'],
      },
      {
        text: 'Una unidad universitaria de ginecología aplicó un programa de bienestar. Según los autores, fue clave el compromiso de las jefaturas y de un equipo interno.',
        works: ['UY_c1b16a2cd47d9bd2df7fcc4a7e72ee84'],
      },
      {
        text: 'En enfermería de 12 centros de terapia intensiva, llevarse bien con médicos y supervisores se asoció con menos burnout, un desgaste emocional ligado al trabajo.',
        works: ['openalex:W2042943409'],
      },
    ],
    limits: [
      'Los trabajos que hicieron reuniones no las compararon con equipos sin reuniones. No se sabe cuánto mejoran la salud ni cuánto dura el cambio.',
      'La unidad de ginecología no cumplió todas las metas. Falta medir sus resultados con números.',
      'El apoyo después de semanas con muertes es una sugerencia de los datos. En estos trabajos no encontramos una prueba de esa medida.',
    ],
  },
  {
    id: 'consulta-confidencial',
    topic: 'personas',
    title: 'Ofrecer al personal de salud una vía confidencial y rápida para consultar por salud mental',
    firm: 'probado',
    steps: [
      'Preguntar al personal, con un cuestionario anónimo, qué le impide consultar: la demora, el acceso u otro motivo.',
      'Acordar una vía de consulta rápida, sencilla y gratuita que conecte a cada persona con su prestador de salud.',
      'Explicar desde el inicio qué se mantiene en reserva y en qué casos de riesgo se informa a otros.',
      'Revisar en el servicio la autoprescripción, que es recetarse a uno mismo, y el acceso a benzodiacepinas sin consulta.',
    ],
    why: [
      {
        text: 'En una encuesta de 2022 a 149 trabajadores de la salud que usaban psicofármacos, la demora fue una razón frecuente para no consultar.',
        works: ['UY_e90d64ba45be6cb91deb22d62f52afb3'],
      },
      {
        text: 'Entre trabajadores de la salud, el 48 % de quienes usaban benzodiacepinas, calmantes o para dormir, las obtuvo con receta dada en una consulta.',
        works: ['UY_e90d64ba45be6cb91deb22d62f52afb3'],
      },
      {
        text: 'En once países de las Américas, incluido Uruguay, menos de un tercio del personal de salud que dijo necesitar atención psicológica la recibió.',
        works: ['researchgate:357791623'],
      },
      {
        text: 'El Colegio Médico del Uruguay lanzó en 2018 un programa gratuito y confidencial. El programa facilita la atención psiquiátrica y psicológica de los médicos.',
        works: ['pubmed:33858666'],
      },
    ],
    limits: [
      'No encontramos en estos trabajos una prueba de que esta vía mejore la salud mental o reduzca la automedicación.',
      'Los datos son de personal de salud. No sabemos si valen para otros lugares de trabajo.',
      'Los médicos pueden sentir como amenaza un programa de cuidado si lo ofrece quien también regula su profesión.',
    ],
  },
  {
    id: 'medir-el-desgaste',
    topic: 'organizacion',
    title: 'Medir el desgaste del personal antes y después de cada cambio en el trabajo',
    firm: 'sugerido',
    steps: [
      'Aplicar un cuestionario anónimo que mida por separado el agotamiento, el trato distante y la sensación de logro.',
      'Agregar preguntas sobre sueño, ansiedad, ánimo y horas de trabajo por semana.',
      'Combinar cambios en la organización con apoyo a las personas, y facilitar el acceso a atención psicológica.',
      'Repetir el mismo cuestionario después de cada cambio y comparar los resultados.',
    ],
    why: [
      {
        text: 'Una revisión analizó 31 estudios de América Latina sobre estrategias contra el estrés laboral. La mayoría no evaluó resultados antes y después.',
        works: ['openalex:W7125574764'],
      },
      {
        text: 'En 2023, el 32,1 % de 1.086 médicos encuestados en Uruguay tenía burnout, un desgaste por estrés crónico en el trabajo. Se asoció con ser joven, cursar la residencia y trabajar en emergencias o cuidados intensivos.',
        works: ['UY_ea4fe55ceed2483854de69591ad4b480'],
      },
      {
        text: 'Entre 213 trabajadores de salud del primer nivel de atención, el 6 % tenía burnout. El 38 % tenía cansancio emocional alto.',
        works: ['openalex:W4389402082'],
      },
      {
        text: 'En seis centros de cuidados intensivos de Uruguay, el 67,4 % de los trabajadores encuestados tenía mala calidad de sueño.',
        works: ['openalex:W2154576144'],
      },
    ],
    limits: [
      'No encontramos estudios que probaran en Uruguay si medir el desgaste de forma periódica lo reduce.',
      'Casi todos los datos son de personal de salud que respondió en un solo momento. No muestran qué causa el desgaste ni representan a todos los trabajos.',
      'El cuestionario no reemplaza la consulta con un profesional de la salud.',
    ],
    read: [['/trastornos/estres-laboral-y-burnout', 'Estrés laboral y burnout']],
  },
  {
    id: 'violencia-en-el-trabajo',
    topic: 'personas',
    title: 'Acordar un protocolo contra la violencia, el acoso y la discriminación en el trabajo',
    firm: 'sugerido',
    steps: [
      'Reunir a la empresa o institución, al sindicato y a los trabajadores para acordar el protocolo por escrito.',
      'Incluir la violencia de colegas, docentes, superiores y clientes, el acoso sexual y la discriminación.',
      'Definir cómo denunciar, quién evalúa el hecho, cómo se asiste a quien lo sufre y cómo se evita que se repita.',
      'Distinguir el conflicto puntual del acoso laboral, que se repite y se mantiene. Atender también los hechos únicos de violencia.',
    ],
    why: [
      {
        text: 'En una encuesta de 2023 a 113 médicos de terapia intensiva de Uruguay, el 70,7 % dijo haber sufrido violencia en el trabajo. El 39,9 % señaló a colegas.',
        works: ['openalex:W4411374257'],
      },
      {
        text: 'En talleres de 2023, médicos residentes de hospitales públicos de Montevideo relataron tratos denigrantes de docentes.',
        works: ['openalex:W4417424765'],
      },
      {
        text: 'Operadores de una plataforma digital en Uruguay, que atendían desde su casa, contaron violencia verbal de clientes.',
        works: ['researchgate:419375224'],
      },
      {
        text: 'En una encuesta a personal de salud de cinco países, incluido Uruguay, sentirse discriminada se asoció con problemas de salud mental en las mujeres.',
        works: ['openalex:W4389315790'],
      },
    ],
    limits: [
      'No encontramos, entre estos trabajos, ninguno que haya probado un protocolo así. No se sabe cuánto reduce la violencia o el acoso.',
      'Casi todos los datos son de personal de salud. En la encuesta a médicos de terapia intensiva contestaron quienes quisieron, y eso puede sesgar las cifras.',
      'Un artículo de 2008 analizó un solo caso y muestra que la respuesta de la institución a un pedido de ayuda puede sumar daño.',
    ],
    read: [['/temas/acoso-laboral-en-uruguay', 'Acoso laboral en Uruguay']],
  },
  {
    id: 'teletrabajo',
    topic: 'organizacion',
    title: 'Acordar horarios, descansos y recursos antes de empezar el teletrabajo',
    firm: 'sugerido',
    steps: [
      'Revisar con cada persona el equipo, la conexión, el espacio y el apoyo técnico antes de empezar.',
      'Acordar por adelantado los horarios y los descansos. Considerar las tareas de cuidado de cada persona.',
      'No aumentar el control sobre las personas cuando trabajan desde la casa.',
      'Abrir un espacio de discusión colectiva para hablar del aislamiento, los problemas y las formas de prevenirlos.',
    ],
    why: [
      {
        text: 'En una organización pública de Montevideo, las mujeres y las personas con contratos precarios tuvieron menos equipos, conexión estable y espacio adecuado para teletrabajar.',
        works: ['openalex:W7125037196'],
      },
      {
        text: 'Mujeres jóvenes de Montevideo y Córdoba contaron que en el teletrabajo de la pandemia tuvieron jornadas más largas, menos descansos y más control.',
        works: ['UY_5a01aedc525bdbc07e58d2e450069125'],
      },
      {
        text: 'Operadores de una plataforma digital en Uruguay valoraron tener menos traslados. También señalaron aislamiento, conflictos familiares y violencia verbal de clientes.',
        works: ['researchgate:419375224'],
      },
      {
        text: 'Trabajadores de dos empresas de software de Uruguay valoraron manejar mejor el tiempo en casa. También señalaron distracciones y falta de trato con otras personas.',
        works: ['UY_95caafd9eab8ec3ac4cbaabb000f3e0e'],
      },
    ],
    limits: [
      'No encontramos, entre estos trabajos, una prueba de que estos acuerdos mejoren la salud mental.',
      'Los trabajos estudiaron grupos acotados, y varios durante la pandemia. Los resultados pueden no valer para otros lugares de trabajo.',
      'En las dos empresas de software no hubo una diferencia clara en las emociones entre la casa y la oficina.',
    ],
  },
];
