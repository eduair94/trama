import type { Process } from '@/lib/processes';

/*
 * What is being followed. Written by hand from the linked documents: the daily pipeline never edits it.
 * A promise becomes kept only with `kept: { on, source }`, the public document that proves it.
 */
export const STRATEGY =
  'https://www.gub.uy/ministerio-salud-publica/sites/ministerio-salud-publica/files/documentos/publicaciones/MSP_ESTRATEGIA_SALUD_MENTAL_BIENESTAR_2025_2030_16_04_2026.pdf';
const ORDER_1436 =
  'https://www.gub.uy/ministerio-salud-publica/sites/ministerio-salud-publica/files/documentos/noticias/Ordenanza%201436_2026.pdf';

/** The ministry's own account of 2020 to 2025, signed in April 2026 and published on 23 December. */
const REPLY_1846 = {
  name: 'MSP, respuesta 3/1846/2026 a un pedido de información (abril de 2026, publicada el 23/12/2026)',
  url: 'https://www.gub.uy/ministerio-salud-publica/institucional/informacion-gestion/informes-sobre-solicitudes-acceso-informacion-publica-2026-375',
};

/** Its text at the official site (impo.com.uy/bases/leyes/20585-2026) was still closed to the public on 30 December 2026. */
const LAW_20585 = {
  name: 'Parlamento, ficha del asunto 171530, Ley 20.585 (promulgada el 24/12/2026)',
  url: 'https://parlamento.gub.uy/documentosyleyes/ficha-asunto/171530',
};

/** What the ministry says it will do next, published on the day that the promises of 2026 ran out. */
const PRIORITIES = {
  name: 'MSP, prioridades para 2027 y 2028, 31/12/2026',
  url: 'https://www.gub.uy/ministerio-salud-publica/comunicacion/noticias/pais-sistema-salud-prioridades-del-msp-para-2027-2028',
};

export const PROCESSES: Process[] = [
  {
    slug: 'vilardebo',
    title: 'Cierre del Vilardebó como hospital psiquiátrico',
    searchTitle: 'Cierre del Vilardebó: cuándo es y qué falta',
    symbol: 'casa',
    summary:
      'El MSP dijo que en 2027 deja de ser un hospital sólo psiquiátrico. ASSE tiene que presentar el plan. La ley pone 2029 como límite.',
    checkedOn: '2026-12-30',
    sensitive: true,
    plain: [
      'El 21 de diciembre de 2026 el Ministerio de Salud Pública le pidió a ASSE un plan para que el Hospital Vilardebó deje de funcionar como hospital exclusivamente psiquiátrico.',
      'La ordenanza no pone una fecha de cierre: pone plazos para presentar planes e informes. El 29 de diciembre el Ministerio dijo que el cierre va a ser en 2027. El límite que marca la ley es el año 2029.',
      'El 24 de diciembre se promulgó la Ley 20.585. Su texto vuelve a prohibir internar en los asilos que ya existen.',
    ],
    pro: [
      'La Ordenanza 1436/2026 solicita a ASSE un plan de continuidad asistencial en un máximo de 10 días, informes de avance cada 30 días y, en hasta 120 días desde la notificación, el plan de acción 2027 para el cese de actividades como establecimiento monovalente.',
      'El tope vigente surge del artículo 38 de la Ley 19.529 en la redacción del artículo 381 de la Ley 20.446, que lo llevó de 2025 a 2029. La Ley 20.585, promulgada el 24 de diciembre de 2026, sustituye otra vez el artículo 38: mantiene 2029 y repone la prohibición de internar en los asilos existentes.',
    ],
    milestones: [
      {
        date: '2017-08-24',
        kind: 'fact',
        title: 'La Ley de Salud Mental ordena cerrar los asilos y pone como límite 2025',
        detail:
          'La Ley 19.529 prohibió crear nuevos establecimientos monovalentes e internar personas en los asilos existentes, y mandó hacer un cronograma de cierre. En su texto original, el cronograma no podía pasar de 2025.',
        sources: [
          {
            name: 'IMPO, Ley 19.529, artículo 38, texto original (D.O. 19/09/2017)',
            url: 'https://www.impo.com.uy/bases/leyes-originales/19529-2017/38',
          },
        ],
      },
      {
        date: '2025-12-16',
        kind: 'fact',
        title: 'La Ley de Presupuesto corre el límite de 2025 a 2029',
        detail:
          'El artículo 381 de la Ley 20.446 cambió el artículo 38 de la Ley de Salud Mental. Llevó el límite a 2029 y dejó afuera la frase que prohibía internar en los asilos existentes. La ley dice "el año 2029", sin día ni mes.',
        sources: [{ name: 'IMPO, Ley 20.446, artículo 381 (D.O. 08/01/2026)', url: 'https://www.impo.com.uy/bases/leyes/20446-2025/381' }],
      },
      {
        date: '2026-12-15',
        kind: 'fact',
        title: 'El Parlamento aprueba reponer la prohibición de internar en los asilos existentes',
        detail:
          'Un proyecto de artículo único sustituye otra vez el artículo 38: repone la prohibición de internar en los asilos existentes y mantiene el límite de 2029. Diputados lo aprobó con 79 votos en 79. El Senado lo había aprobado el 18 de agosto de 2026, con 25 en 25.',
        sources: [
          {
            name: 'Cámara de Representantes, video de la sesión del 15/12/2026, desde 5:56:23',
            url: 'https://www.youtube.com/watch?v=7IJh59mBJTA&t=21383s',
          },
          {
            name: 'Cámara de Senadores, video de la sesión del 18/08/2026, desde 6:32:40',
            url: 'https://www.youtube.com/watch?v=uwT7te8CmBc&t=23560s',
          },
          {
            name: 'Parlamento, Repartido 736 de la Cámara de Representantes (2026)',
            url: 'https://parlamento.gub.uy/documentosyleyes/documentos/repartido/representantes/50/736/0/PDF',
          },
        ],
      },
      {
        date: '2026-12-18',
        kind: 'fact',
        title: 'Muere una mujer internada en el hospital',
        detail:
          'Una mujer internada en el Vilardebó murió en un homicidio ocurrido dentro del hospital. ASSE abrió una investigación administrativa e interviene la Fiscalía. La ordenanza del MSP cita los hechos de ese día entre sus fundamentos.',
        sources: [
          {
            name: 'UyPress, 23/12/2026',
            url: 'https://www.uypress.net/Secciones/FFSP-advierte-que-es-imposible-cerrar-el-Vilardebo-uc158847',
          },
          {
            name: 'El Observador, 18/12/2026',
            url: 'https://www.elobservador.com.uy/nacional/lustemberg-convoco-urgencia-al-directorio-asse-homicidio-el-vilardebo-que-advertencias-no-fueron-escuchadas-segun-el-sindicato-n6067683',
          },
        ],
      },
      {
        date: '2026-12-21',
        kind: 'fact',
        title: 'El MSP firma la ordenanza que pide el plan para el cese de actividades',
        detail:
          'La Ordenanza 1436/2026, firmada por la ministra Cristina Lustemberg, usa las palabras "solicítase" e "ínstase". Dice que el año 2029 es un límite máximo y que se puede terminar antes. No fija una fecha de cierre.',
        sources: [{ name: 'Ordenanza 1436/2026 del MSP, 21/12/2026', url: ORDER_1436 }],
      },
      {
        date: '2026-12-21',
        kind: 'fact',
        title: 'ASSE anuncia que deja de internar en el Vilardebó',
        detail:
          'El presidente de ASSE, Álvaro Danza, anunció que no habrá nuevas internaciones, que la emergencia queda limitada y que los hospitales generales van a recibir a quienes necesiten internarse.',
        sources: [
          {
            name: 'El Observador, 21/12/2026',
            url: 'https://www.elobservador.com.uy/nacional/asse-restringe-la-emergencia-del-vilardebo-y-trasladara-internaciones-hospitales-generales-n6067896',
          },
        ],
      },
      {
        date: '2026-12-24',
        kind: 'fact',
        title: 'Se promulga la Ley 20.585: vuelve la prohibición de internar en los asilos existentes',
        detail:
          'Es el proyecto que el Parlamento aprobó el 15 de diciembre. El Código Civil dice que las leyes obligan desde que se promulgan, y que la promulgación se da por sabida a los diez días. La prohibición nombra a los "establecimientos asilares existentes"; para los hospitales sólo psiquiátricos, como el Vilardebó, habla de transformarlos y de un cronograma de cierre.',
        sources: [
          LAW_20585,
          {
            name: 'Parlamento, Repartido 736 de la Cámara de Representantes (2026), con el texto aprobado',
            url: 'https://parlamento.gub.uy/documentosyleyes/documentos/repartido/representantes/50/736/0/PDF',
          },
          { name: 'IMPO, Código Civil, artículo 1', url: 'https://www.impo.com.uy/bases/codigo-civil/16603-1994/1' },
        ],
      },
      {
        date: '2026-12-29',
        kind: 'fact',
        title: 'El MSP y ASSE van a la Comisión de Salud de Diputados',
        detail:
          'La directora general de la Salud, Laura Llambí, dijo que el Vilardebó deja de funcionar como hospital sólo psiquiátrico durante 2027. El presidente de ASSE, Álvaro Danza, calculó dos o tres meses, por lo menos, para la investigación administrativa del homicidio; una parte de la reunión fue reservada. La habían pedido Nibia Reisch (Partido Colorado) y José Luis Satdjian (Partido Nacional) por el homicidio en el hospital, la contratación de camas de salud mental y el seguimiento del protocolo de intentos de suicidio y salud mental.',
        sources: [
          {
            name: 'Montevideo Portal, 29/12/2026',
            url: 'https://www.montevideo.com.uy/auc.aspx?987152',
          },
          {
            name: 'Montevideo Portal, 26/12/2026',
            url: 'https://www.montevideo.com.uy/auc.aspx?986819',
          },
          {
            name: 'Subrayado, 26/12/2026',
            url: 'https://www.subrayado.com.uy/lustemberg-y-danza-compareceran-el-martes-comision-diputados-homicidio-el-vilardebo-n1026933',
          },
          {
            name: 'Diario La R, 23/12/2026',
            url: 'https://grupormultimedio.com/reisch-cuestiona-la-gestion-de-salud-publica-tras-el-homicidio-en-el-hospital-vilardebo-id214566/',
          },
        ],
      },
      {
        date: '2026-12-31',
        kind: 'fact',
        title: 'El MSP dice cómo sigue el Vilardebó en 2027 y 2028',
        detail:
          'Entre sus prioridades pone seguir el cambio del hospital, como pide la Ordenanza 1436. También mantiene 2029 para el cierre o la reestructura de los centros de larga estadía. No agrega fechas nuevas.',
        sources: [PRIORITIES],
      },
      {
        date: '2027-01-07',
        kind: 'promise',
        estimated: true,
        title: 'Plan de ASSE para asegurar la continuidad de la atención',
        detail:
          'ASSE tiene que decir cómo sigue la atención mientras se hace el cambio. La ordenanza le da 10 días y no aclara si son corridos o hábiles. El 29 de diciembre, después de la reunión en Diputados, la prensa informó que vencen el 7 de enero. Antes contábamos acá el 31 de diciembre.',
        owner: 'ASSE',
        sources: [
          { name: 'Ordenanza 1436/2026 del MSP, 21/12/2026', url: ORDER_1436 },
          {
            name: 'Subrayado, 29/12/2026',
            url: 'https://www.subrayado.com.uy/msp-reafirmo-vigencia-del-plazo-cerrar-el-vilardebo-casaretto-es-imposible-que-se-corto-plazo-n1027222',
          },
          {
            name: 'Montevideo Portal, 29/12/2026',
            url: 'https://www.montevideo.com.uy/auc.aspx?987152',
          },
        ],
      },
      {
        date: '2027-01-20',
        kind: 'promise',
        title: 'Primer informe de avance de ASSE',
        detail:
          'El plan incluye informes de avance cada 30 días. La fecha es una cuenta nuestra desde el 21 de diciembre. Si se cuenta desde que ASSE presente el plan, el primer informe cae más tarde.',
        owner: 'ASSE',
        estimated: true,
        sources: [{ name: 'Ordenanza 1436/2026 del MSP, 21/12/2026', url: ORDER_1436 }],
      },
      {
        date: '2027-04-20',
        kind: 'promise',
        title: 'Plan de acción 2027 para el cese de actividades',
        detail:
          'Es el plan para que el Vilardebó deje de ser un establecimiento solo psiquiátrico. El plazo corre desde que ASSE fue notificada. Esa fecha no se publicó, así que contamos 120 días corridos desde el 21 de diciembre.',
        owner: 'ASSE',
        estimated: true,
        sources: [{ name: 'Ordenanza 1436/2026 del MSP, 21/12/2026', url: ORDER_1436 }],
      },
      {
        date: '2029',
        kind: 'promise',
        title: 'Límite legal para terminar el cierre de asilos y monovalentes',
        detail:
          'La ley sólo dice "el año 2029", y la Ley 20.585 lo mantiene. El límite vale para todo el cronograma de cierre del país, no sólo para el Vilardebó.',
        owner: 'Poder Ejecutivo, MSP y ASSE',
        sources: [
          {
            name: 'IMPO, Ley 19.529, artículo 38 (el 30/12/2026 todavía sin el cambio de la Ley 20.585)',
            url: 'https://www.impo.com.uy/bases/leyes/19529-2017',
          },
          LAW_20585,
        ],
      },
    ],
    positions: [
      {
        who: 'Ministerio de Salud Pública',
        says: 'El año 2029 es un límite máximo. Se puede dejar de usar el hospital antes si su situación lo exige.',
        source: {
          name: 'Presidencia, 21/12/2026',
          url: 'https://www.gub.uy/presidencia/comunicacion/noticias/msp-insta-asse-presentar-plan-cese-actividades-del-vilardebo-centro',
        },
      },
      {
        who: 'INDDHH',
        says: 'Ve positiva la ordenanza de cerrar el hospital. Pide mirar más allá de este episodio y aplicar la ley completa.',
        source: {
          name: 'INDDHH, 22/12/2026',
          url: 'https://www.gub.uy/institucion-nacional-derechos-humanos-uruguay/comunicacion/comunicados/inddhh-senala-urgencia-transformar-sistema-atencion-salud-mental',
        },
      },
      {
        who: 'INDDHH (marzo de 2026)',
        says: 'Criticó que la Ley de Presupuesto quitara la prohibición de internar en asilos.',
        source: {
          name: 'INDDHH, 04/03/2026',
          url: 'https://www.gub.uy/institucion-nacional-derechos-humanos-uruguay/comunicacion/comunicados/inddhh-advierte-sobre-cambios-sustantivos-ley-salud-mental',
        },
      },
      {
        who: 'Federación de Funcionarios de Salud Pública (FFSP)',
        says: 'Comparte que el modelo tiene que cambiar, pero no la forma, los tiempos ni las condiciones. Dice que las medidas de ASSE fueron apresuradas y que faltan psiquiatras y dispositivos en la comunidad. Lo escribió en un documento de 12 páginas que citó El País; no lo encontramos publicado entero.',
        source: {
          name: 'El País, 29/12/2026',
          url: 'https://www.elpais.com.uy/informacion/salud/fueron-apresuradas-las-medidas-que-tomo-asse-tras-homicidio-en-el-vilardebo-aseguro-el-sindicato-ffsp',
        },
      },
      {
        who: 'Federico Casaretto, diputado del Partido Nacional',
        says: 'Dice que es "absolutamente imposible" cerrar el hospital a corto plazo, por la dificultad de reubicar a quienes están internados.',
        source: {
          name: 'Montevideo Portal, 29/12/2026',
          url: 'https://www.montevideo.com.uy/auc.aspx?987152',
        },
      },
      {
        who: 'Sociedad de Psiquiatría del Uruguay (SPU), Sandra Romano',
        says: 'Dice que el anuncio va en línea con la ley, que no los convocaron y que todavía no conocen el proceso. Son declaraciones a la prensa, no un comunicado.',
        source: {
          name: 'Búsqueda, 23/12/2026',
          url: 'https://www.busqueda.com.uy/homicidio-el-hospital-vilardebo-reavivo-presion-eliminar-el-modelo-asilar-n5420823',
        },
      },
      {
        who: 'Sindicato Médico del Uruguay (SMU)',
        says: 'Dice que lo ocurrido muestra problemas que ya había denunciado y rechaza dichos de algunos dirigentes gremiales. La declaración no se pronuncia a favor ni en contra del cierre.',
        source: {
          name: 'SMU, 23/12/2026',
          url: 'https://www.smu.org.uy/declaracion-sindicato-medico-uruguay-ante-situacion-hospital-vilardebo/',
        },
      },
    ],
    unknowns: [
      'Si ASSE ya presentó el plan de los 10 días. Al 30 de diciembre de 2026 no lo encontramos en ninguna página que abrimos, y el plazo todavía no venció.',
      'En qué fecha se notificó la ordenanza a ASSE. De eso depende el día exacto en que vencen los 120 días.',
      'Cómo se cuentan los 120 días y los informes de cada 30. El 7 de enero que se informó para el primer plan no son diez días corridos desde el 21 de diciembre.',
      'Quiénes integran el comité de seguimiento. La ordenanza dice ASSE y Dirección General de la Salud del MSP. Según Búsqueda (23/12/2026), todavía se estaba armando.',
      'A dónde van a ir las personas que hoy están internadas. Según Llambí son entre 310 y 320, y unas 160 están ahí por situaciones judiciales. Según Danza, la mitad viene de situación de calle (Montevideo Portal, 29/12/2026).',
      'Cuánto cuesta el cambio y con qué recursos se hace.',
    ],
  },
  {
    slug: 'estrategia-2025-2030',
    title: 'Estrategia Nacional de Salud Mental 2025-2030',
    searchTitle: 'Estrategia Nacional de Salud Mental 2025-2030: plazos',
    symbol: 'ley',
    summary: 'El plan del MSP hasta 2030: qué se va a hacer, quién se encarga y en qué años.',
    checkedOn: '2026-12-25',
    plain: [
      'Es el plan del Ministerio de Salud Pública para la salud mental hasta 2030. Dice qué se va a hacer, quién se encarga y en qué años. No pone números a alcanzar: para casi todo se puede comprobar si se hizo o no, pero no si se llegó a una cantidad prometida.',
    ],
    pro: [
      'El documento, con tapa de noviembre de 2025 y publicado en gub.uy el 20 de abril de 2026, tiene un cronograma por línea de acción (págs. 59 a 65) con responsables y años de inicio y fin.',
      'Los indicadores se presentan como una propuesta inicial y no traen línea de base ni metas numéricas. La DIGESA coordina la implementación. Los días de vencimiento que figuran acá son el 31 de diciembre del último año de cada línea.',
    ],
    milestones: [
      {
        date: '2025',
        kind: 'promise',
        title: 'Diagnóstico nacional de dispositivos alternativos',
        detail:
          'Línea 3.2, prevista solo para 2025 (cronograma, pág. 61). Es saber qué lugares hay en el país para atender fuera del hospital psiquiátrico. En abril de 2026 el MSP respondió que todavía estaba relevando los que existen. No encontramos el diagnóstico publicado.',
        owner: 'MSP',
        sources: [{ name: 'Estrategia Nacional de Salud Mental y Bienestar 2025-2030, pág. 34', url: STRATEGY }, REPLY_1846],
      },
      {
        date: '2026-04-20',
        kind: 'fact',
        title: 'Se publica la Estrategia 2025-2030',
        detail: 'La Dirección General de la Salud (DIGESA) del MSP coordina la implementación (pág. 14).',
        sources: [{ name: 'Estrategia Nacional de Salud Mental y Bienestar 2025-2030, pág. 14', url: STRATEGY }],
      },
      {
        date: '2026',
        kind: 'promise',
        title: 'Datos de salud mental en la historia clínica electrónica',
        detail:
          'Línea 1.3 (cronograma, pág. 59). Busca que los servicios registren los mismos datos básicos de salud mental en la Historia Clínica Electrónica Nacional.',
        owner: 'MSP',
        sources: [{ name: 'Estrategia Nacional de Salud Mental y Bienestar 2025-2030, pág. 23', url: STRATEGY }],
      },
      {
        date: '2026',
        kind: 'promise',
        title: 'Propuesta para cambiar la ley de estupefacientes',
        detail:
          'Línea 1.5 (cronograma, pág. 59). Lo que se promete es una propuesta de cambio del Decreto Ley 14.294, de 1974. No promete que la ley cambie.',
        owner: 'MSP',
        sources: [{ name: 'Estrategia Nacional de Salud Mental y Bienestar 2025-2030, pág. 25', url: STRATEGY }],
      },
      {
        date: '2026',
        kind: 'promise',
        title: 'Más cobertura de psicoterapia y apoyos psicosociales',
        detail: 'Línea 3.3 (cronograma, pág. 61). El indicador es que la cobertura aumente. No dice cuánto ni desde qué número.',
        owner: 'MSP y Junta Nacional de Salud (JUNASA)',
        sources: [{ name: 'Estrategia Nacional de Salud Mental y Bienestar 2025-2030, pág. 35', url: STRATEGY }],
      },
      {
        date: '2026',
        kind: 'promise',
        title: 'Nueva Estrategia de Prevención del Suicidio 2026-2030',
        detail:
          'Línea 7.1 (cronograma, pág. 65). Incluye publicar la evaluación de la estrategia anterior y aprobar la nueva con una resolución ministerial (pág. 53).',
        owner: 'Comisión Nacional Honoraria de Prevención del Suicidio (MSP, MIDES, MEC y Ministerio del Interior)',
        sources: [{ name: 'Estrategia Nacional de Salud Mental y Bienestar 2025-2030, pág. 53', url: STRATEGY }],
      },
      {
        date: '2026-12-31',
        kind: 'fact',
        title: 'El MSP publica sus prioridades para 2027 y 2028',
        detail:
          'En 2027 prevé avanzar en el Plan Nacional de Desinstitucionalización. Habla de planes de atención para cada persona, altas seguras y continuidad de los cuidados. No dice qué pasó con lo que la estrategia fijaba para 2026.',
        sources: [PRIORITIES],
      },
      {
        date: '2027',
        kind: 'promise',
        title: 'Plan de desinstitucionalización con cronograma de cierre',
        detail:
          'Línea 3.1 (cronograma, pág. 61). Lo que vence en 2027 es el plan con su cronograma, no el cierre de los asilos. El límite legal para el cierre es 2029.',
        owner: 'Comisión Intersectorial y Comisión Asesora en Salud Mental, con los prestadores',
        sources: [{ name: 'Estrategia Nacional de Salud Mental y Bienestar 2025-2030, pág. 33', url: STRATEGY }],
      },
      {
        date: '2027',
        kind: 'promise',
        title: 'Unidades de corta estadía en hospitales generales',
        detail:
          'Línea 3.6 (cronograma, pág. 61). El indicador cuenta cuántas unidades están habilitadas o en trámite. No dice cuántas tiene que haber.',
        owner: 'MSP',
        sources: [{ name: 'Estrategia Nacional de Salud Mental y Bienestar 2025-2030, pág. 36', url: STRATEGY }],
      },
      {
        date: '2028',
        kind: 'promise',
        title: 'Reglamentar los artículos pendientes de la Ley de Salud Mental',
        detail: 'Línea 1.2 (cronograma, pág. 59). Entre los primeros está el artículo 38, que es el del cierre de asilos y monovalentes.',
        owner: 'Poder Ejecutivo',
        sources: [{ name: 'Estrategia Nacional de Salud Mental y Bienestar 2025-2030, pág. 23', url: STRATEGY }],
      },
    ],
    positions: [],
    unknowns: [
      'Cuánto se avanzó en cada línea. No encontramos un informe público de seguimiento de la Estrategia.',
      'Qué cantidad se quiere alcanzar en cobertura de psicoterapia, unidades de corta estadía y otros indicadores.',
      'Si ya funciona la plataforma web sobre autismo, prevista para 2025 (línea 3.7). No encontramos su dirección ni su lanzamiento.',
      'Los años de cierre del eje 2 (promoción y prevención, pág. 60): la tabla no se pudo leer con certeza y por eso no los incluimos.',
    ],
  },
  {
    slug: 'psicoterapia',
    title: 'Ampliación de la psicoterapia',
    searchTitle: 'Psicoterapia en Uruguay: cobertura, copago y plazos',
    symbol: 'persona',
    summary: 'El MSP anunció que en el segundo semestre de 2026 iba a llegar a más personas. No encontramos la norma que lo haga.',
    checkedOn: '2026-12-25',
    plain: [
      'Hoy la psicoterapia está cubierta por los prestadores de salud hasta los 30 años inclusive, y después de esa edad solo para algunos grupos. En noviembre de 2025 el Ministerio de Salud Pública anunció que la iba a ampliar en el segundo semestre de 2026. Al 25 de diciembre de 2026 no encontramos ninguna norma que lo haga.',
    ],
    pro: [
      'El Decreto 114/024 extendió a la población de más de 25 y hasta 30 años la cobertura creada por el Decreto 305/011, pasó a las personas con intento de autoeliminación a la tasa moderadora del Modo 3 y mencionó hasta 48 sesiones anuales.',
      'La ampliación anunciada para 2026 no traía edades, sesiones ni copagos. La Estrategia 2025-2030 ubica la línea 3.3 en 2025-2026, a cargo del MSP y la JUNASA.',
    ],
    milestones: [
      {
        date: '2011-08-23',
        kind: 'fact',
        title: 'Las prestaciones de salud mental pasan a ser obligatorias',
        detail: 'El Decreto 305/011 obligó a los prestadores del sistema de salud a dar psicoterapia y otros apoyos a grupos priorizados.',
        sources: [{ name: 'IMPO, Decreto 305/011 (D.O. 09/09/2011)', url: 'https://www.impo.com.uy/bases/decretos/305-2011' }],
      },
      {
        date: '2024-04-23',
        kind: 'fact',
        title: 'La cobertura de psicoterapia se extiende hasta los 30 años',
        detail:
          'El Decreto 114/024 la amplió a personas de más de 25 y hasta 30 años inclusive. Antes llegaba a los 25, salvo grupos priorizados.',
        sources: [
          {
            name: 'IMPO, Decreto 114/024 (promulgado el 23/04/2024, publicado el 03/05/2024)',
            url: 'https://www.impo.com.uy/bases/decretos/114-2024',
          },
        ],
      },
      {
        date: '2024-04-23',
        kind: 'fact',
        title: 'Hasta 48 sesiones por año, con copago',
        detail:
          'Está en los fundamentos del decreto, que no pone el monto en pesos. La página del MSP aclara que en el Modo 2 son 48 sesiones individuales o 16 grupales por año.',
        sources: [
          {
            name: 'IMPO, Decreto 114/024 (promulgado el 23/04/2024, publicado el 03/05/2024)',
            url: 'https://www.impo.com.uy/bases/decretos/114-2024',
          },
          {
            name: 'MSP, Prestaciones en salud mental (consultado el 25/12/2026)',
            url: 'https://www.gub.uy/ministerio-salud-publica/salud-mental',
          },
        ],
      },
      {
        date: '2024-04-23',
        kind: 'fact',
        title: 'Copago más bajo para personas con un intento de autoeliminación',
        detail:
          'Pagan el valor del Modo 3, que es menor al del Modo 2. Como ejemplo, en la Asociación Española (valores al 11/08/2026) el Modo 2 costaba $584 y el Modo 3 $188. Cada prestador tiene su valor.',
        sources: [
          {
            name: 'IMPO, Decreto 114/024 (promulgado el 23/04/2024, publicado el 03/05/2024)',
            url: 'https://www.impo.com.uy/bases/decretos/114-2024',
          },
          {
            name: 'Asociación Española, tasas moderadoras (consultado el 25/12/2026)',
            url: 'https://www.asesp.com.uy/Socios/Tasas-Moderadoras-y-Precios-uc140',
          },
        ],
      },
      {
        date: '2025-07-17',
        kind: 'fact',
        title: 'El MSP anuncia que va a evaluar cómo se aplica la cobertura',
        detail: 'La evaluación compara los avances entre 2011 y 2024. No encontramos sus resultados publicados.',
        sources: [
          {
            name: 'MSP, 17/07/2025',
            url: 'https://www.gub.uy/ministerio-salud-publica/comunicacion/noticias/suicidios-uruguay-nueva-orientacion-politicas-publicas-ante-evolucion',
          },
        ],
      },
      {
        date: '2025-11-14',
        kind: 'fact',
        title: 'El MSP anuncia que va a ampliar la psicoterapia en 2026',
        detail:
          'Lo dijo Fernanda Nozar, entonces directora general de la Salud. No dio edades, cantidad de sesiones, copagos ni presupuesto.',
        sources: [
          {
            name: 'Presidencia, 14/11/2025',
            url: 'https://www.gub.uy/presidencia/comunicacion/noticias/salud-mental-mejora-respuesta-policlinicas-ultimo-trimestre-acorta-listas',
          },
        ],
      },
      {
        date: '2026-12-31',
        kind: 'fact',
        title: 'El MSP nombra la psicoterapia entre sus tareas de 2027 y 2028',
        detail:
          'Dice que va a trabajar en ampliar las prestaciones de salud mental y la psicoterapia. No da edades, cantidad de sesiones ni fecha, ni dice si es la ampliación que anunció para 2026. También anuncia que va a revisar las tasas moderadoras, que son los copagos, sin nombrar los de salud mental.',
        sources: [PRIORITIES],
      },
      {
        date: '2026',
        kind: 'promise',
        title: 'Vence el plazo anunciado para ampliar la psicoterapia',
        detail:
          'El anuncio habló del segundo semestre, sin un día. La Estrategia 2025-2030 también pone 2026 como último año de esta línea (3.3, pág. 61). El MSP dice que en 2025 elaboró un plan para cambiar las prestaciones de salud mental, pero la respuesta donde lo cuenta no trae el plan.',
        owner: 'MSP y Junta Nacional de Salud (JUNASA)',
        sources: [
          {
            name: 'Presidencia, 14/11/2025',
            url: 'https://www.gub.uy/presidencia/comunicacion/noticias/salud-mental-mejora-respuesta-policlinicas-ultimo-trimestre-acorta-listas',
          },
          REPLY_1846,
        ],
      },
    ],
    positions: [
      {
        who: 'Ministerio de Salud Pública (Fernanda Nozar, noviembre de 2025)',
        says: 'La prestación tiene que adaptarse a lo que necesita la persona.',
        source: {
          name: 'Presidencia, 14/11/2025',
          url: 'https://www.gub.uy/presidencia/comunicacion/noticias/salud-mental-mejora-respuesta-policlinicas-ultimo-trimestre-acorta-listas',
        },
      },
      {
        who: 'Sindicato Médico del Uruguay (SMU)',
        says: 'En una guía de agosto de 2026 presenta el Decreto 114/024 como la extensión vigente.',
        source: {
          name: 'SMU, 14/08/2026',
          url: 'https://www.smu.org.uy/salud-mental-personal-salud-prestaciones-garantizadas-como-acceder/',
        },
      },
    ],
    unknowns: [
      'A quiénes alcanzaría la ampliación, con cuántas sesiones y con qué copago.',
      'Si el anuncio se mantiene igual después del cambio de autoridades: en julio de 2026 la directora general de la Salud ya era Laura Llambí.',
      'Cuántas sesiones grupales corresponden: los fundamentos del decreto hablan de hasta 48 para todas las modalidades y la página del MSP dice 16 para la atención grupal.',
    ],
  },
  {
    slug: 'prevencion-suicidio',
    title: 'Prevención del suicidio',
    searchTitle: 'Prevención del suicidio en Uruguay: compromisos y plazos',
    symbol: 'sol',
    summary: 'La estrategia anterior terminó en 2025. La de 2026 a 2030 todavía no está publicada.',
    checkedOn: '2026-12-25',
    sensitive: true,
    plain: [
      'La estrategia nacional para prevenir el suicidio cubría de 2021 a 2025. La siguiente, de 2026 a 2030, se está diseñando y al 25 de diciembre de 2026 no la encontramos publicada.',
      'Mientras tanto se eligieron 42 proyectos comunitarios y se arman planes en los departamentos.',
    ],
    pro: [
      'La Estrategia 2021-2025 tiene como objetivo general disminuir la incidencia, sin un porcentaje ni una tasa a alcanzar. La Estrategia de Salud Mental 2025-2030 (línea 7.1) fija 2026 como último año para publicar la evaluación final y aprobar la Estrategia 2026-2030 por resolución ministerial.',
      'En julio de 2026 el MSP la presentó como en diseño e informó 668 muertes en 2025, con una tasa de 19,16 cada 100.000 habitantes.',
    ],
    milestones: [
      {
        date: '2004-10-21',
        kind: 'fact',
        title: 'Se crea la Comisión Nacional Honoraria de Prevención del Suicidio',
        detail:
          'La preside el MSP y participan el MEC, el Ministerio del Interior y el MIDES. Entre sus tareas está coordinar y articular las acciones.',
        sources: [{ name: 'IMPO, Decreto 378/004 (D.O. 27/10/2004)', url: 'https://www.impo.com.uy/bases/decretos/378-2004' }],
      },
      {
        date: '2021-12-28',
        kind: 'fact',
        title: 'Estrategia Nacional de Prevención de Suicidio 2021-2025',
        detail:
          'Propone bajar la incidencia, pero no dice cuánto. La única meta con número que encontramos es una espera menor a 7 días para personas en riesgo (pág. 17).',
        sources: [
          {
            name: 'MSP, Estrategia Nacional de Prevención de Suicidio 2021-2025, pág. 14',
            url: 'https://www.gub.uy/ministerio-salud-publica/sites/ministerio-salud-publica/files/documentos/publicaciones/MSP_ESTRATEGIA_NACIONAL_PREVENCION_SUICIDIO_2021_2025.pdf',
          },
        ],
      },
      {
        date: '2025-07-17',
        kind: 'fact',
        title: 'El MSP anuncia que evalúa la estrategia y prepara la siguiente',
        detail: 'Dijo que la evaluación iba a servir para diseñar la estrategia 2026-2030 y que se iban a definir recursos concretos.',
        sources: [
          {
            name: 'MSP, 17/07/2025',
            url: 'https://www.gub.uy/ministerio-salud-publica/comunicacion/noticias/suicidios-uruguay-nueva-orientacion-politicas-publicas-ante-evolucion',
          },
        ],
      },
      {
        date: '2025-09-10',
        kind: 'fact',
        title: 'Nueva integración de la Comisión y protocolo para las emergencias',
        detail:
          'Se presentó la nueva integración de la Comisión junto con un protocolo de medidas de seguridad en puertas de emergencia. El MSP también dijo que la nueva estrategia tiene que tener presupuesto.',
        sources: [
          {
            name: 'MSP, 10/09/2025',
            url: 'https://www.gub.uy/ministerio-salud-publica/comunicacion/noticias/prevencion-del-suicidio-prioridad-nacional',
          },
        ],
      },
      {
        date: '2026-07-14',
        kind: 'fact',
        title: 'Acción País elige 42 proyectos comunitarios',
        detail:
          'Se presentaron 130 y se eligieron 42, en los 19 departamentos. La inversión anunciada es de 34 millones de pesos. Los montos del acta suman $33.953.171. El anuncio es para salud mental en general, no solo para prevención del suicidio.',
        sources: [
          {
            name: 'Presidencia, 14/07/2026',
            url: 'https://www.gub.uy/presidencia/comunicacion/noticias/msp-financia-proyectos-comunitarios-para-abordaje-salud-mental-todo',
          },
          {
            name: 'MSP, acta de Acción País, etapa 2',
            url: 'https://www.gub.uy/ministerio-salud-publica/comunicacion/comunicados/acta-proyectos-accion-pais-etapa-2',
          },
        ],
      },
      {
        date: '2026-07-17',
        kind: 'fact',
        title: 'Datos de 2025 y temas de la nueva estrategia',
        detail:
          'El MSP informó 668 muertes por suicidio en 2025. En julio de 2025 había informado 764 para 2024. Las tasas se recalcularon con nuevas proyecciones de población, así que no conviene compararlas con las publicadas antes.',
        sources: [
          {
            name: 'MSP, 17/07/2026',
            url: 'https://www.gub.uy/ministerio-salud-publica/comunicacion/noticias/encuentro-trabajo-dia-nacional-prevencion-del-suicidio',
          },
          {
            name: 'MSP, presentación del 17/07/2025',
            url: 'https://www.gub.uy/ministerio-salud-publica/sites/ministerio-salud-publica/files/documentos/noticias/PRENSA%20-%20Presentacio%CC%81n%20dia%20nacional%2017-7-25.pdf',
          },
        ],
      },
      {
        date: '2026-07-17',
        kind: 'fact',
        title: 'Planes departamentales en marcha',
        detail:
          'El MSP dijo que 18 departamentos están construyendo su plan y que el de Río Negro ya se está aplicando. No dio una fecha para terminarlos.',
        sources: [
          {
            name: 'MSP, 17/07/2026',
            url: 'https://www.gub.uy/ministerio-salud-publica/comunicacion/noticias/encuentro-trabajo-dia-nacional-prevencion-del-suicidio',
          },
        ],
      },
      {
        date: '2026-12-31',
        kind: 'fact',
        title: 'El MSP publica sus prioridades para 2027 y 2028',
        detail:
          'Nombra la prevención del suicidio, la atención de las crisis y el seguimiento después de un intento. No nombra la Estrategia 2026-2030 ni le pone fecha. Anuncia que el programa Ni Silencio Ni Tabú llega a cinco departamentos más y que va a seguir los 42 proyectos de Acción País.',
        sources: [PRIORITIES],
      },
      {
        date: '2026',
        kind: 'promise',
        title: 'Publicar la evaluación final de la estrategia 2021-2025',
        detail:
          'Línea 7.1 de la Estrategia de Salud Mental 2025-2030 (cronograma, pág. 65). El MSP la anota entre lo que hizo en 2025, pero la respuesta donde lo cuenta no la trae. No encontramos la evaluación publicada.',
        owner: 'Comisión Nacional Honoraria de Prevención del Suicidio',
        sources: [{ name: 'Estrategia Nacional de Salud Mental y Bienestar 2025-2030, pág. 53', url: STRATEGY }, REPLY_1846],
      },
      {
        date: '2026',
        kind: 'promise',
        title: 'Aprobar la Estrategia 2026-2030',
        detail: 'Tiene que salir por resolución ministerial (línea 7.1, cronograma de la pág. 65). No encontramos la resolución.',
        owner: 'MSP y Comisión Nacional Honoraria de Prevención del Suicidio',
        sources: [{ name: 'Estrategia Nacional de Salud Mental y Bienestar 2025-2030, pág. 53', url: STRATEGY }],
      },
    ],
    positions: [
      {
        who: 'Cristina Lustemberg, ministra de Salud Pública',
        says: 'La prevención no depende solo del sector salud, porque intervienen muchos factores.',
        source: {
          name: 'MSP, 17/07/2026',
          url: 'https://www.gub.uy/ministerio-salud-publica/comunicacion/noticias/encuentro-trabajo-dia-nacional-prevencion-del-suicidio',
        },
      },
      {
        who: 'Laura Llambí, directora general de la Salud',
        says: 'Pide cautela al leer la baja de 2025, porque hace falta que se mantenga varios años.',
        source: {
          name: 'MSP, 17/07/2026',
          url: 'https://www.gub.uy/ministerio-salud-publica/comunicacion/noticias/encuentro-trabajo-dia-nacional-prevencion-del-suicidio',
        },
      },
      {
        who: 'Nibia Reisch, diputada del Partido Colorado',
        says: 'Dice que en el presupuesto y en la última rendición no se asignaron los recursos necesarios.',
        source: {
          name: 'Diario La R, 23/12/2026',
          url: 'https://grupormultimedio.com/reisch-cuestiona-la-gestion-de-salud-publica-tras-el-homicidio-en-el-hospital-vilardebo-id214566/',
        },
      },
    ],
    unknowns: [
      'Cuándo se publica la Estrategia 2026-2030.',
      'Cuánto dinero va a tener la nueva estrategia.',
      'Si los 42 proyectos ya cobraron y en qué etapa están. Las bases que leímos no fijan un plazo único para ejecutarlos.',
      'Cuándo terminan los planes de los 18 departamentos.',
    ],
  },
];
