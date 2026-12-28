import type { Benefit } from '@/lib/benefits';

export const HEALTH: Benefit[] = [
  {
    slug: 'medicacion-psiquiatrica-copago',
    name: 'Medicación psiquiátrica sin copago o con tope',
    area: 'salud',
    where: [],
    summary:
      'En las mutualistas, algunos medicamentos psiquiátricos no pagan copago y los demás tickets tienen un tope que fija el Gobierno.',
    mental:
      'Sí. Son normas para salud mental. La de antidepresivos habla de las personas con un trastorno del estado de ánimo que necesitan esa medicación. Importa el medicamento, no hace falta tener una discapacidad reconocida.',
    gives: [
      'Fluoxetina y sertralina: no pagás copago, solo el timbre profesional.',
      'Escitalopram: pagás un copago con tope, más el timbre. El Gobierno actualiza ese tope.',
      'Haloperidol decanoato y pipotiazina: no pagás copago, solo el timbre.',
      'Los demás medicamentos: en 2026 ningún ticket de una mutualista puede pasar de $ 880, sin contar timbres ni impuestos.',
      'En ASSE, con afiliación gratuita o por FONASA, no pagás tickets por ninguna atención.',
    ],
    who: ['Personas afiliadas a una mutualista (IAMC) que tienen una receta de su prestador.'],
    papers: ['Receta de tu médico.'],
    steps: [
      'Preguntale a tu médico si el medicamento está en la lista de tu prestador (el formulario terapéutico).',
      'Pedí en farmacia o en la página de tu prestador la lista de tasas moderadoras.',
      'Si te cobran copago por fluoxetina o sertralina, reclamá en la oficina de atención al usuario de tu prestador y mostrá el Decreto 114/024.',
    ],
    time: 'Desde 2026 las recetas de tratamientos largos valen un año, pero esa regla no incluye los psicofármacos.',
    cost: 'Fluoxetina, sertralina, haloperidol decanoato y pipotiazina: solo el timbre. Tope general de un ticket en julio de 2026: $ 880 más timbres e impuestos.',
    ifDenied: 'Primero reclamá por escrito en atención al usuario de tu prestador.',
    phones: [],
    link: 'https://www.impo.com.uy/bases/decretos/114-2024',
    unknowns: [
      'El tope del escitalopram que rige hoy: el decreto de 2024 fijó $ 144 y dice que se actualiza, pero no encontramos el valor de 2026 en una página oficial.',
      'No encontramos una norma oficial que diga qué tickets no pagan los jubilados y pensionistas de FONASA. Cada prestador publica su lista.',
      'No pudimos confirmar qué prestadores mandan la medicación psiquiátrica a tu casa. La página del Correo estaba en mantenimiento.',
      'No encontramos medicamentos psiquiátricos en la cobertura del Fondo Nacional de Recursos.',
      'No encontramos una regla nacional sobre lo que se paga en la emergencia por un motivo de salud mental.',
    ],
    caveat: 'Cada mutualista fija sus tickets por debajo del tope, y los valores se ajustan cada tanto.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'IMPO, Decreto 114/024',
        url: 'https://www.impo.com.uy/bases/decretos/114-2024',
      },
      {
        name: 'IMPO, Decreto 15/008',
        url: 'https://www.impo.com.uy/bases/decretos/15-2008',
      },
      {
        name: 'IMPO, Decreto 163/026',
        url: 'https://www.impo.com.uy/bases/decretos/163-2026',
      },
      {
        name: 'IMPO, Ley 18.335',
        url: 'https://www.impo.com.uy/bases/leyes/18335-2008',
      },
      {
        name: 'CAMDEL, ejemplo de lista de tickets',
        url: 'https://camdeliampp.com.uy/tasas-moderadoras/',
      },
      {
        name: 'MSP, Decreto 87/026 sobre recetas largas',
        url: 'https://www.gub.uy/ministerio-salud-publica/institucional/normativa/decreto-n-87026-concepto-tratamiento-farmacologico-prolongado',
      },
      {
        name: 'gub.uy, Afiliación a ASSE',
        url: 'https://www.gub.uy/tramites/afiliacion-asse',
      },
    ],
  },
  {
    slug: 'psicoterapia-gratis-o-con-copago',
    name: 'Psicoterapia en tu prestador: gratis o con copago',
    area: 'salud',
    where: [],
    summary: 'Tu mutualista o ASSE tiene que darte psicoterapia en tres modos: uno gratis y dos con un copago que tiene tope.',
    mental:
      'Sí, es una prestación de salud mental. El modo depende de la situación, no solo del diagnóstico. El consumo de cocaína o pasta base está nombrado. El problema de juego no aparece en la lista.',
    gives: [
      'Modo 1, gratis: hasta 16 sesiones por año en grupo. Podés pedirlo vos, sin que te derive un profesional.',
      'Modo 2, con copago: hasta 48 sesiones por año individuales, de pareja o de familia, o 16 en grupo.',
      'Modo 3, con un copago más bajo: hasta 48 sesiones por año, que se pueden renovar.',
      'Hasta los 19 años: 12 sesiones gratis en grupo en el Modo 1. En el Modo 2, 24 individuales o 12 en grupo. En el Modo 3, 48 individuales, y hasta 144 si hay discapacidad física o mental, o autismo.',
      'Después de un intento de autoeliminación, el Modo 2 se cobra al precio del Modo 3.',
      'La primera consulta con el comité que te orienta paga como máximo lo mismo que el Modo 3.',
      'Si las sesiones son con la familia, se paga un solo ticket por todo el grupo.',
    ],
    who: [
      'Quienes tienen cobertura del Sistema Nacional Integrado de Salud y están en una de estas situaciones. Hasta los 19 años hay otras.',
      'Modo 1, si te toca de cerca lo que le pasa a otra persona: sos familiar o referente de alguien con consumo problemático de cocaína o pasta base, familiar de alguien con esquizofrenia o trastorno bipolar grave, o cuidás a un niño o adolescente.',
      'Modo 1, si sufriste la muerte inesperada de un familiar, si alguien cercano tuvo un intento de autoeliminación en el último año, o si vivís violencia doméstica.',
      'Modo 1, por temas de tu trabajo: docentes de primaria, secundaria y técnica, y personal de la salud.',
      'Modo 2: tenés entre 15 y 30 años, tuviste un intento de autoeliminación, sos docente de inicial, preescolar, primaria, CAIF, secundaria o técnica, o trabajás en la salud.',
      'Modo 3: consumo problemático de cocaína o pasta base, esquizofrenia o trastorno bipolar.',
      'Hasta los 19 años, Modo 1: cualquier adolescente, familias de niños y adolescentes, familiares o referentes de quienes tienen una discapacidad o autismo, niños a los que les cuesta integrarse a la escuela o que se van a operar, y quienes educan o cuidan a niños de la primera infancia.',
      'Embarazo y primer año del bebé. El Ministerio no pone una edad para la madre. Modo 1: embarazadas primerizas, madres primerizas y su pareja, y madres con indicios de depresión, que también pueden tener atención individual y, si hace falta, en su casa. Modo 2: madres con depresión.',
      'Hasta los 19 años, Modo 2: intento de autoeliminación, dificultades de aprendizaje, una operación de alta complejidad, o situaciones como violencia, abandono, pérdida de alguien cercano, separación de los padres, migración, problemas con otros chicos, una enfermedad crónica, o un padre o una madre con una enfermedad mental severa o una adicción.',
      'Hasta los 19 años, Modo 3: depresión, ansiedad u otros trastornos del humor o de la conducta, discapacidad, autismo, consumo problemático de cocaína o pasta base, y dificultades de aprendizaje o situaciones de abandono, violencia sexual o violencia en la familia que no se resolvieron antes.',
    ],
    papers: ['Cédula.', 'Para los modos 2 y 3, la indicación de tu prestador.'],
    steps: [
      'Pedí en tu prestador una consulta con el comité de recepción de salud mental.',
      'Contá tu situación y preguntá en qué modo entrás.',
      'Antes de empezar, pedí el valor del ticket del modo que te toca.',
      'Si no podés ir a una sesión, avisá y justificá la falta. En los modos 2 y 3, faltar sin justificar tres veces seguidas, o a más del 40 % de las sesiones de dos meses, cuenta como abandono.',
      'Si no te sentís cómodo con quien te atiende, decilo enseguida: podés pedir el cambio una sola vez y hasta la tercera entrevista.',
    ],
    time: 'El comité te tiene que recibir en 15 días, y el tratamiento empieza en otros 15. Por consumo problemático de drogas, cada plazo es de 7 días. Después de un intento de autoeliminación, el comité te tiene que recibir antes de las 48 horas y, si indica el tratamiento, empieza sin espera. Si abandonás el Modo 2, para volver a pedirlo hay que esperar seis meses, o tres si es el de niños y adolescentes. Entre los 15 y los 19 años, preguntá cuál te corresponde. Si lo terminaste, dos años para repetir el mismo modo. Estas esperas no corren si tuviste un intento de autoeliminación.',
    cost: 'Modo 1 gratis. En las mutualistas, los modos 2 y 3 pagan un ticket con tope, más timbre e impuesto. Cada una publica su valor. En ASSE no se pagan tickets.',
    ifDenied:
      'Reclamá en atención al usuario de tu prestador. Si no te dan hora en el plazo que marca la norma, podés pedir el cambio de prestador.',
    phones: [],
    link: 'https://www.gub.uy/ministerio-salud-publica/salud-mental',
    unknowns: [
      'El tope en pesos de los modos 2 y 3 en 2026: el decreto de 2011 trae los valores de ese año y dice que se actualizan.',
      'Si otros consumos, como el alcohol, entran en el Modo 3.',
    ],
    caveat:
      'Resumimos las listas del Ministerio de Salud Pública: la completa está en su página. Las reglas de faltas, cambios y esperas son del plan de 2011.',
    checkedOn: '2026-12-28',
    sources: [
      {
        name: 'MSP, Salud mental',
        url: 'https://www.gub.uy/ministerio-salud-publica/salud-mental',
      },
      {
        name: 'MSP, modalidad y plazos',
        url: 'https://www.gub.uy/ministerio-salud-publica/politicas-y-gestion/modalidad-plazos',
      },
      {
        name: 'MSP, plan de prestaciones en salud mental (PDF, 2011)',
        url: 'https://www.gub.uy/sites/gubuy/files/documentos/publicaciones/Plan%20de%20Prestaciones%20en%20Salud%20Mental%20%281%29.pdf',
      },
      {
        name: 'IMPO, Decreto 366/011, artículo 8',
        url: 'https://www.impo.com.uy/bases/decretos/366-2011/8',
      },
      {
        name: 'IMPO, Decreto 114/024',
        url: 'https://www.impo.com.uy/bases/decretos/114-2024',
      },
      {
        name: 'ASSE, afiliación',
        url: 'https://www.gub.uy/tramites/afiliacion-asse',
      },
      {
        name: 'CAMDEL, ejemplo de lista de tickets',
        url: 'https://camdeliampp.com.uy/tasas-moderadoras/',
      },
    ],
  },
  {
    slug: 'atencion-gratuita-asse',
    name: 'Atención gratis en ASSE',
    area: 'salud',
    where: [],
    summary: 'Si en tu casa entran pocos ingresos, ASSE te atiende sin cobrarte consultas, medicamentos ni tickets.',
    mental:
      'El diagnóstico no cuenta para entrar: miran los ingresos. Una vez adentro, la atención de salud mental y la medicación no pagan tickets.',
    gives: [
      'Atención integral gratis, con salud mental y medicación incluidas.',
      'Si trabajás y tenés FONASA, también podés elegir ASSE y tampoco pagás tickets.',
      'Si tus ingresos pasan el tope de la afiliación gratuita, podés afiliarte pagando una cuota por mes.',
    ],
    who: [
      'Personas que viven en Uruguay y no pasan el tope de ingresos de la afiliación gratuita.',
      'Quienes tienen FONASA y eligen ASSE.',
      'Uruguayos retornados, según las reglas del trámite.',
    ],
    papers: [
      'Cédula vigente.',
      'Recibo de sueldo del último mes. Si cobrás por quincena, los dos últimos.',
      'Los ingresos de todas las personas que viven con vos.',
      'Si tenés la residencia en trámite, la constancia.',
    ],
    steps: [
      'Juntá las cédulas y los recibos de tu casa.',
      'Andá a un puesto de afiliación de un centro de ASSE o a un Punto de Atención a la Ciudadanía. En Montevideo, el Centro Nacional de Afiliaciones está en Cerro Largo 1816.',
      'Declará en el momento los ingresos que no tienen recibo.',
      'Con la afiliación hecha, pedí hora en la policlínica que te toca.',
    ],
    cost: 'No tiene costo.',
    phones: [],
    link: 'https://www.gub.uy/tramites/afiliacion-asse',
    unknowns: ['El tope de ingresos en pesos para 2026. El sistema de afiliaciones de ASSE no respondió el día que lo buscamos.'],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'gub.uy, Afiliación a ASSE',
        url: 'https://www.gub.uy/tramites/afiliacion-asse',
      },
      {
        name: 'ASSE, Lugares para afiliarse',
        url: 'https://www.asse.com.uy/contenido/Lugares-para-afiliarse-5333',
      },
    ],
  },
  {
    slug: 'cambio-de-prestador-de-salud',
    name: 'Cambiar de mutualista fuera de fecha',
    area: 'salud',
    where: [],
    summary:
      'Podés pedir el cambio de prestador en cualquier momento del año si no te dan hora a tiempo, si perdiste la confianza por problemas en la atención o si te mudaste.',
    mental:
      'La norma no nombra la salud mental como motivo. Te puede servir igual si no te dan hora con psicología o psiquiatría en el plazo, o si hubo un problema en esa atención que puedas probar.',
    gives: [
      'El pase a otro prestador sin esperar el período de cambios.',
      'El pase a ASSE se puede hacer en cualquier momento, sin dar un motivo de esta lista.',
    ],
    who: [
      'Quienes tienen FONASA y cuyo prestador no cumplió los tiempos de espera que fija la norma.',
      'Quienes tuvieron problemas en la atención que les hicieron perder la confianza.',
      'Quienes se mudaron a otro departamento o ahora tienen dificultad para llegar.',
    ],
    papers: [
      'El formulario de cambio de prestador del BPS.',
      'Una nota que explique los motivos.',
      'Las pruebas de lo que contás.',
      'Si es por la espera: el comprobante de tu prestador con la fecha en que pediste la hora y la fecha que te dieron.',
    ],
    steps: [
      'Pedí a tu prestador el comprobante de la hora. Tiene obligación de dártelo.',
      'Completá el formulario del BPS y escribí la nota con los motivos.',
      'Presentalo en el BPS con las pruebas.',
      'El BPS le da vista a tu prestador y después resuelve la Junta Nacional de Salud.',
    ],
    time: 'Si es por mudanza, tenés 12 meses para pedirlo.',
    ifDenied: 'Si no te autorizan el cambio, te queda el pase a ASSE, que es posible en cualquier momento.',
    phones: [
      {
        number: '*1997',
        note: 'BPS, desde un celular',
      },
      {
        number: '0800 1997',
        note: 'BPS, desde un teléfono fijo, de lunes a viernes de 8 a 18',
      },
    ],
    link: 'https://www.bps.gub.uy/bps/file/17254/8/cambio-prestador-asistencial.pdf',
    unknowns: ['Cuánto demora la respuesta.', 'Si hay una vía por motivos económicos.'],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'IMPO, Decreto 114/023',
        url: 'https://www.impo.com.uy/bases/decretos/114-2023',
      },
      {
        name: 'BPS, formulario de cambio de prestador',
        url: 'https://www.bps.gub.uy/bps/file/17254/8/cambio-prestador-asistencial.pdf',
      },
      {
        name: 'BPS, teléfonos',
        url: 'https://www.bps.gub.uy/3540/plan-de-equidad.html',
      },
    ],
  },
  {
    slug: 'control-en-salud-gratis',
    name: 'Carné de salud gratis',
    area: 'salud',
    where: [],
    summary: 'Tu mutualista o ASSE te hace el control en salud, el viejo carné de salud, sin cobrarte.',
    mental:
      'Es para todas las personas. La norma no pone condiciones por salud mental, aunque el médico puede dar un plazo más corto según las enfermedades que tengas.',
    gives: [
      'La constancia de control en salud, que sirve para trabajar o hacer deporte.',
      'Vale en todas las instituciones públicas y privadas.',
    ],
    who: ['Personas con cobertura en un prestador integral de salud, que trabajan o hacen actividad física.'],
    papers: ['Cédula.', 'Si tenés análisis de los últimos 12 meses, llevalos: los pueden aceptar.'],
    steps: ['Pedí hora en tu prestador para el control en salud.', 'Llevá los análisis que ya tengas.'],
    time: 'Vale hasta dos años. El plazo puede ser menor según la edad y las enfermedades.',
    cost: 'Sin costo en tu prestador.',
    phones: [],
    link: 'https://www.impo.com.uy/bases/decretos/274-2017',
    unknowns: ['El precio para quien se lo hace fuera de su prestador.'],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'IMPO, Decreto 274/017',
        url: 'https://www.impo.com.uy/bases/decretos/274-2017',
      },
    ],
  },
  {
    slug: 'autoexclusion-de-casinos',
    name: 'Autoexclusión de casinos y salas del Estado',
    area: 'salud',
    where: [],
    summary: 'Si tenés un problema de juego, podés pedir gratis tu autoexclusión de los casinos y las salas del Estado.',
    mental: 'Sí: es para el problema de juego. No pide un informe médico.',
    gives: ['Quedás autoexcluido de los establecimientos de la Dirección General de Casinos.'],
    who: ['Personas con un problema de juego que lo deciden por su cuenta.'],
    papers: ['Fotocopia de la cédula.', 'Una foto de 7 por 5 cm.', 'Dos fotos de perfil, una de cada lado, de 7 por 5 cm.'],
    steps: [
      'Andá a cualquier casino o sala del Estado con los papeles, o pedí hora en la oficina central, Soriano 802, por correo.',
      'Completá el formulario delante de un funcionario.',
    ],
    cost: 'No tiene costo.',
    phones: [
      {
        number: '0800 8631',
        note: 'Dirección General de Casinos, gratis',
      },
    ],
    mail: 'psicologia@casinos.gub.uy',
    link: 'https://www.gub.uy/tramites/solicitud-autoexclusion-ludopatas-casinos-salas-esparcimiento',
    unknowns: [
      'Cuánto dura y cómo se levanta.',
      'Si vale en casinos privados.',
      'Un trámite oficial igual para el juego en línea: no lo encontramos.',
    ],
    caveat:
      'El trámite habla solo de los establecimientos que dependen de la Dirección General de Casinos. La página es de setiembre de 2024.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'gub.uy, Autoexclusión de casinos y salas',
        url: 'https://www.gub.uy/tramites/solicitud-autoexclusion-ludopatas-casinos-salas-esparcimiento',
      },
    ],
  },
  {
    slug: 'internacion-psiquiatrica-mas-de-30-dias',
    name: 'Internación psiquiátrica de más de 30 días en el año',
    area: 'salud',
    where: [],
    summary:
      'Cuando un trabajador privado necesita más de 30 días de internación psiquiátrica en el año, el BPS le devuelve al prestador de salud el costo de los días que siguen.',
    mental: 'Es específico para afecciones psíquicas que requieren internación según el médico tratante.',
    gives: ['El BPS paga al prestador los días de internación posteriores a los primeros 30 del año.'],
    who: ['Trabajadores de la actividad privada que están cobrando el subsidio por enfermedad durante toda la internación.'],
    papers: ['Los papeles los presenta el prestador de salud: nota, certificados de ingreso y egreso, y facturas de la clínica.'],
    steps: [
      'Si la internación se acerca a los 30 días en el año, hablá con la administración de tu prestador.',
      'Preguntá si van a pedir el reembolso al BPS.',
      'Cuidá que la certificación por enfermedad cubra todos los días de la internación.',
    ],
    time: 'El prestador tiene 30 días después del mes de internación para presentar las facturas.',
    ifDenied:
      'Si el prestador te quiere cobrar o cortar la internación por el plazo, pedí la respuesta por escrito y consultá en la oficina de atención al usuario.',
    phones: [
      {
        number: '0800 1997',
        note: 'BPS, desde teléfono fijo, lunes a viernes de 8 a 18',
      },
      {
        number: '*1997',
        note: 'BPS, desde celular',
      },
    ],
    link: 'https://www.bps.gub.uy/12894/',
    unknowns: ['No verificamos qué pasa con quien no está cobrando el subsidio por enfermedad. Preguntale a tu prestador.'],
    caveat:
      'La plata va al prestador, no a la persona. No se paga si se superan 24 meses de subsidio por enfermedad en los últimos 4 años.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'BPS, reembolso por internación psiquiátrica',
        url: 'https://www.bps.gub.uy/12894/',
      },
    ],
  },
];
