/*
 * Words that the works of the catalog use and that many readers do not know, each one with the same meaning on every page.
 * The page of a work shows the ones it uses. They say what a word means and nothing about what to do. `pages` leads to the
 * page of the site that tells more, with its sources. `is` is looked for in the text without accents and in lower case.
 */
export interface Term {
  word: string;
  is: RegExp;
  means: string;
  page?: string;
}

export const TERMS: Term[] = [
  // How a study is made
  {
    word: 'Muestra',
    // Only the noun: «muestra» is also a verb, and most pages use it.
    is: /(?<!\bno )\b(?:la|una|de|esa|esta|su|otra|cada|misma|pequena|gran) muestra\b(?! (?:que|como|cuant[oa]s?|de (?:sangre|orina|saliva|pelo|adn))\b)|\bmuestras\b(?! (?:de (?:cortisol|sangre|orina|saliva|pelo|cabello|adn|meconio|laboratorio)|biologicas)\b)/,
    means: 'Las personas, historias o documentos que se estudiaron. Es una parte de todos los que existen.',
  },
  {
    word: 'Se asocia',
    is: /\b(?:se )?asoci(?:a|an|o|aron|ada|adas|ado|ados|acion|aciones)\b(?! (?:civil|down|psic|medica|de psic|de famil|urugua))/,
    means: 'Dos cosas aparecen juntas más de lo esperable. No quiere decir que una cause la otra.',
  },
  {
    word: 'Diferencia significativa',
    is: /\bsignificativ(?:a|o|as|os|amente)\b/,
    means:
      'Una diferencia que difícilmente se explica por azar. Puede ser chica. «No significativa» quiere decir que el azar alcanza para explicarla.',
  },
  {
    word: 'Al azar',
    // A result that may be «debido al azar» is luck, and nobody drew lots.
    is: /(?<!\bdeb\p{L}* (?:solo )?)\bal azar\b|\baleatori/u,
    means: 'Un sorteo decide quién participa o en qué grupo queda. Así los grupos se parecen más entre sí.',
  },
  {
    word: 'Grupo de comparación',
    is: /\bgrupos? (?:de )?(?:control|comparacion)\b/,
    means: 'Personas que no recibieron lo que se prueba. Sirven para saber si el cambio viene de eso o hubiera pasado igual.',
  },
  {
    word: 'Estudio cuasiexperimental',
    is: /\bcuasi.?experimental/,
    means:
      'Prueba algo en un grupo y lo compara con otro, sin sortear quién va a cada uno. Los grupos pueden ser distintos desde el comienzo.',
  },
  {
    word: 'Estudio cualitativo',
    is: /\bcualitativ/,
    means: 'Trabaja con lo que las personas cuentan o con lo que se observa. Busca entender una experiencia y no contar cuántos la viven.',
  },
  {
    word: 'Estudio etnográfico',
    is: /\betnogra/,
    means: 'Quien investiga pasa tiempo con un grupo de personas, mira qué hacen y habla con ellas en su lugar.',
  },
  {
    word: 'Estudio transversal',
    is: /(?<!\b(?:mensaj|ej|tem|contenid|competenci)\p{L}* )\btransversal(?:es)?\b/u,
    means: 'Mide todo en un solo momento. No puede decir qué pasó primero.',
  },
  {
    word: 'Revisión sistemática',
    is: /\brevision(?:es)? sistematica/,
    means: 'Busca todos los estudios sobre una pregunta con reglas fijadas antes, y los lee juntos.',
  },
  {
    word: 'Escala',
    is: /(?<!\b(?:gran|pequena|mayor|menor) )\bescalas?\b(?! (?:nacional|regional|mundial|global|humana))/,
    means: 'Un cuestionario con puntaje. El número orienta y no alcanza para un diagnóstico.',
  },
  {
    word: 'Propiedades de medición',
    is: /\bpropiedades (?:de medicion|psicometricas)\b|\bpsicometric/,
    means: 'Lo que dice si un cuestionario mide bien: que mida lo que promete y que dé parecido cuando se repite.',
  },
  {
    word: 'Fiabilidad',
    is: /\bfiabilidad\b|\bconfiabilidad\b|\bconsistencia interna\b/,
    means: 'Que un cuestionario dé resultados parecidos cuando nada cambió, y que sus preguntas apunten a lo mismo.',
  },
  {
    word: 'Mediana',
    is: /\bmediana\b(?! edad)/,
    means: 'El valor del medio: la mitad de los casos queda por debajo y la otra mitad, por encima.',
  },
  { word: 'Prevalencia', is: /\bprevalencia/, means: 'Qué parte de un grupo tiene algo en un momento o en un período.' },
  { word: 'Incidencia', is: /\bincidencia\b/, means: 'Cuántos casos nuevos aparecen en un período.' },
  {
    word: 'Tamizaje',
    is: /\btamizaje|\bscreening\b/,
    means: 'Unas pocas preguntas para saber a quién conviene evaluar mejor. No da un diagnóstico.',
  },
  // Services
  {
    word: 'Primer nivel de atención',
    is: /\bprimer nivel\b|\batencion primaria\b/,
    means: 'Las policlínicas y los equipos que atienden primero y cerca de donde vive la persona, sin internación.',
  },
  {
    word: 'ASSE',
    is: /\basse\b/,
    means: 'Administración de los Servicios de Salud del Estado. Es el prestador público de salud de Uruguay.',
  },
  {
    word: 'INAU',
    is: /\binau\b/,
    means: 'Instituto del Niño y Adolescente del Uruguay. Es el organismo público que protege a niños, niñas y adolescentes.',
  },
  { word: 'MIDES', is: /\bmides\b/, means: 'Ministerio de Desarrollo Social.' },
  {
    word: 'Egreso',
    is: /\begres(?:o|os|an|aron|ar)\b(?! parcial)/,
    means:
      'La salida del hospital cuando termina la internación. El «lugar de egreso» es adonde va la persona después: su casa, un refugio u otro lugar. En la enseñanza, el final de los estudios.',
  },
  { word: 'Reingreso', is: /\breingres/, means: 'Una nueva internación de alguien que ya había salido del hospital.' },
  {
    word: 'Dispositivo',
    is: /\bdispositivos?\b(?! (?:movil|electronic|digital|intrauter))/,
    means: 'En salud mental, un lugar o programa de atención: un centro diurno, una casa asistida o un equipo que visita.',
  },
  {
    word: 'Comunidad terapéutica',
    is: /\bcomunidad(?:es)? terapeutica/,
    means: 'Un lugar donde las personas viven un tiempo y hacen tratamiento juntas, con un equipo.',
  },
  {
    word: 'Desmanicomialización',
    is: /\bdesmanicomializ|\bdesinstitucionaliz/,
    means: 'Dejar de atender en hospitales psiquiátricos cerrados y pasar a servicios en la comunidad.',
  },
  {
    word: 'Cuidados paliativos',
    is: /\bcuidados paliativos\b/,
    means: 'Atención que alivia el dolor y otros malestares de una enfermedad grave, y que acompaña a la familia.',
  },
  // Words of psychology and medicine
  {
    word: 'Antipsicótico',
    is: /\bantipsicotic/,
    means:
      'Medicamento que se indica sobre todo para la psicosis: oír voces, ver cosas o creer con firmeza algo que no pasa. También tiene otros usos.',
  },
  {
    word: 'Antidepresivo',
    is: /\bantidepresiv/,
    means: 'Medicamento que se indica para la depresión y también para la ansiedad y otros problemas.',
  },
  {
    word: 'Benzodiacepina',
    is: /\bbenzodia[cz]epin/,
    means: 'Medicamento que calma la ansiedad o ayuda a dormir, como el clonazepam. Con el uso seguido puede crear dependencia.',
    page: '/adicciones/tranquilizantes',
  },
  {
    word: 'Psicofármaco',
    is: /\bpsicofarmac/,
    means: 'Cualquier medicamento que actúa sobre el ánimo, el pensamiento, la ansiedad o el sueño.',
  },
  {
    word: 'Clozapina',
    is: /\bclozapin/,
    means: 'Antipsicótico que se indica cuando otros no alcanzaron. Pide análisis de sangre periódicos.',
  },
  {
    word: 'Desgaste laboral (burnout)',
    is: /\bburnout\b|\bdesgaste (?:laboral|profesional)\b/,
    means: 'Agotamiento por un estrés del trabajo que duró mucho. Se suma distancia con la tarea y la sensación de rendir poco.',
    page: '/trastornos/estres-laboral-y-burnout',
  },
  {
    word: 'Despersonalización',
    is: /\bdespersonalizacion\b/,
    means: 'En los estudios sobre trabajo, tratar con frialdad o distancia a las personas que se atiende.',
  },
  {
    word: 'Psicosis',
    is: /\bpsicosis\b|\bpsicotic/,
    means: 'Un estado en que la persona pierde en parte el contacto con la realidad. Puede oír voces o creer con firmeza algo que no pasa.',
    page: '/trastornos/esquizofrenia-y-psicosis',
  },
  {
    word: 'Trastorno de la personalidad',
    is: /\btrastornos? (?:limite )?de (?:la )?personalidad\b/,
    means: 'Una forma de sentir, pensar y vincularse que se mantiene en el tiempo y trae sufrimiento o problemas con los demás.',
    page: '/trastornos/trastorno-limite-de-la-personalidad',
  },
  {
    word: 'Deterioro cognitivo',
    is: /\bdeterioro cognitivo\b/,
    means: 'Pérdida de memoria, atención u otras capacidades, mayor que la esperable por la edad.',
    page: '/trastornos/demencias-y-alzheimer',
  },
  {
    word: 'Consumo problemático',
    is: /\b(?:consumo|uso) problematico\b/,
    means: 'Un consumo que ya trae problemas de salud, con la familia, el trabajo, el estudio o la ley.',
  },
  {
    word: 'Dependencia',
    is: /\bdependencia (?:a|al|de|del) (?:las? |los? )?(?:sustanc|alcohol|drog|nicotin|cannab|tabac|pasta|cocain|benzod)/,
    means: 'Cuesta mucho dejar de consumir, aunque haga daño, y el cuerpo o el ánimo lo reclaman.',
  },
  {
    word: 'Abstinencia',
    is: /\babstinencia\b/,
    means: 'No consumir. El «síndrome de abstinencia» es el malestar que aparece al dejar de golpe.',
  },
  {
    word: 'Reducción de daños',
    is: /\breduccion de danos\b/,
    means: 'Acciones para que el consumo haga menos daño, sin poner como condición dejar de consumir.',
  },
  {
    word: 'Pasta base',
    is: /\bpasta base\b/,
    means: 'Cocaína a medio elaborar que se fuma.',
    page: '/adicciones/cocaina-y-pasta-base',
  },
  { word: 'Estigma', is: /\bestigma/, means: 'Prejuicio y rechazo hacia alguien por tener un diagnóstico o una condición.' },
  { word: 'Resiliencia', is: /\bresilien/, means: 'Capacidad de seguir adelante o recuperarse después de algo muy difícil.' },
  { word: 'Autoeficacia', is: /\bautoeficacia\b/, means: 'Cuánto confía una persona en que puede hacer algo.' },
  {
    word: 'Sobrecarga',
    is: /\bsobrecarga\b(?! (?:de trabajo|de tareas|laboral|horaria|asistencial))/,
    means: 'Cuando la tarea pasa lo que una persona puede sostener. Se estudia mucho en quien cuida a un familiar.',
  },
  {
    word: 'Apego',
    is: /\bapego\b(?! a (?:las|los|la|el) )/,
    means: 'El vínculo de un niño o una niña con quien le cuida, donde busca seguridad.',
  },
  {
    word: 'Perinatal',
    is: /\bperinatal/,
    means: 'Del embarazo, el parto y los primeros meses después.',
    page: '/trastornos/embarazo-y-posparto',
  },
  {
    word: 'Neurodesarrollo',
    is: /\bneurodesarrollo\b/,
    means: 'Cómo crece y madura el cerebro en la infancia, con el lenguaje, el movimiento y el aprendizaje.',
  },
  { word: 'TDAH', is: /\btdah\b/, means: 'Trastorno por déficit de atención e hiperactividad.', page: '/trastornos/tdah' },
  { word: 'Autolesión', is: /\bautolesi/, means: 'Lastimarse a propósito.', page: '/trastornos/autolesiones' },
  {
    word: 'Ideación suicida',
    is: /\bideacion suicida\b/,
    means: 'Pensar en el suicidio. No quiere decir que la persona vaya a intentarlo, y siempre merece ayuda.',
  },
  {
    word: 'Psicología positiva',
    is: /\bpsicologia positiva\b/,
    means: 'Rama de la psicología que estudia el bienestar y las fortalezas de las personas.',
  },
  {
    word: 'Terapia cognitivo conductual',
    is: /\bcognitiv[oa].?(?:conductual|comportamental)/,
    means: 'Psicoterapia que trabaja sobre lo que la persona piensa y hace, con objetivos y ejercicios.',
    page: '/temas/terapia-cognitivo-conductual',
  },
  {
    word: 'Psicoanálisis',
    is: /\bpsicoanali/,
    means: 'Teoría y forma de psicoterapia que empezó con Sigmund Freud. Busca lo que influye en la persona sin que se dé cuenta.',
  },
  {
    word: 'Medicalización',
    is: /\bmedicalizacion\b/,
    means: 'Tratar como un problema médico algo que también tiene causas sociales o de la vida diaria.',
  },
  { word: 'Adherencia', is: /\badherencia\b/, means: 'Cuánto sigue una persona el tratamiento que acordó.' },
  { word: 'Contexto crítico', is: /\bcontextos? criticos?\b/, means: 'En la enseñanza, un barrio con mucha pobreza y pocos servicios.' },
  {
    word: 'Vulnerabilidad',
    is: /\bvulnerabilidad/,
    means: 'Tener más riesgo de sufrir un daño por la situación en que se vive, como la pobreza o la falta de apoyo.',
  },
];
