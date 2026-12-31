import type { Action } from './types';

export const DECISIONS: Action[] = [
  {
    id: 'liceos-gratuitos',
    topic: 'ninez',
    title: 'Ofrecer a adolescentes de barrios pobres lugares por sorteo en liceos gratuitos como los evaluados',
    firm: 'comparado',
    steps: [
      'Financiar lugares en liceos gratuitos como los evaluados, para adolescentes de 12 y 13 años de barrios pobres.',
      'Abrir la inscripción y asignar los lugares por sorteo entre quienes se anotan.',
      'Sostener en el liceo altas expectativas, clima de cuidado, disciplina y participación de las familias.',
      'Comparar durante tres años a sorteados y no sorteados en avance escolar, repetición y ansiedad.',
    ],
    why: [
      {
        text: 'Un estudio en Montevideo comparó a 176 adolescentes que ganaron un lugar por sorteo con 235 que no lo ganaron.',
        works: ['openalex:W4280496113'],
      },
      {
        text: 'En 2018 cursaba cuarto año el 70 % de los sorteados. Entre los no sorteados, cursaba ese año cerca de la mitad.',
        works: ['openalex:W4280496113'],
      },
      {
        text: 'En 2017 repitió el año el 14 % de los sorteados. Entre los no sorteados, repitió uno de cada cuatro.',
        works: ['openalex:W4280496113'],
      },
      { text: 'Según sus padres, los sorteados tenían menos ansiedad que los no sorteados.', works: ['openalex:W4280496113'] },
    ],
    limits: [
      'El estudio no pasó por revisión de otros especialistas. En el tercer año faltaron datos, sobre todo de los sorteados.',
      'El estudio no encontró diferencias en motivación, autocontrol ni habilidades sociales. No se probó por separado qué rasgo del liceo explica los resultados.',
      'En 2015, el costo por estudiante fue 26 % mayor que en un liceo público de un solo turno.',
    ],
  },
  {
    id: 'apoyo-emocional-infantil',
    topic: 'ninez',
    title: 'Priorizar la detección y la atención en salud mental infantil en contextos desfavorables',
    firm: 'sugerido',
    steps: [
      'Empezar la detección por escuelas de contexto desfavorable y hogares pobres o con madres de baja educación.',
      'Estimar cuántos servicios hacen falta en Montevideo a partir de las cifras de sus escolares. Reunir datos actuales, también del interior, antes de decidir para todo el país.',
      'Acordar entre escuelas, talleres y servicios de salud cómo derivar y seguir a quien necesite atención.',
      'Abrir más hospitales de día, centros diurnos y unidades públicas de internación breve, también en el interior.',
    ],
    why: [
      {
        text: 'En 2006, una encuesta a padres de 513 escolares de Montevideo encontró problemas emocionales y de conducta en el 20,1 % de los niños.',
        works: ['spu:2008-caracteristicas-epidemiologicas-de-la-salud-mental-de-los'],
      },
      {
        text: 'En Montevideo y el área metropolitana, los niños y adolescentes de hogares más pobres tenían puntaje de riesgo psicológico mucho más seguido.',
        works: ['UY_babd2c98ce5104da4f74fddee137e239'],
      },
      {
        text: 'En Maldonado, un estudio de 2024 y 2025 observó talleres para adolescentes. No encontró una estrategia para seguir las situaciones que aparecían.',
        works: ['UY_7f978912a160a15f75de443f91e4ef7d'],
      },
      {
        text: 'Un documento de 2026 de sociedades científicas señala una brecha entre Montevideo y el interior. También pide más hospitales de día y centros diurnos.',
        works: ['openalex:W7203551656'],
      },
    ],
    limits: [
      'No encontramos, entre estos trabajos, una prueba de esta acción en Uruguay. Los datos y las opiniones de expertos la sugieren.',
      'Las cifras de escolares son de 2006 y preliminares. Un puntaje de riesgo en un cuestionario no es un diagnóstico.',
      'La pobreza y la educación materna se asocian con más dificultades, pero los estudios no muestran que sean la causa.',
    ],
  },
  {
    id: 'prevenir-suicidio-por-grupos',
    topic: 'suicidio',
    title: 'Planificar la prevención del suicidio por grupo, por territorio y con metas sociales',
    firm: 'sugerido',
    steps: [
      'Fijar acciones distintas para varones jóvenes, hombres mayores, hombres separados, divorciados o viudos, y personas con intentos de suicidio previos.',
      'Usar mapas actualizados de tasas para elegir por dónde empezar. Incluir zonas rurales y la distancia al centro de salud.',
      'Sumar al plan medidas sobre pobreza, empleo y vínculos sociales. Convocar a la comunidad, además de los servicios de salud.',
      'Mejorar el registro de suicidios e intentos previos. Revisar con esos datos si las tasas cambian en cada grupo.',
    ],
    why: [
      {
        text: 'Entre 1997 y 2021, Uruguay tuvo tasas de suicidio de 10 a 29 años más altas que Argentina, Chile y España.',
        works: ['pubmed:43134160'],
      },
      {
        text: 'En 2012 murieron por suicidio 76,8 de cada 100.000 hombres divorciados o separados y 70,4 de cada 100.000 viudos. Entre los casados fueron 18,6.',
        works: ['UY_389048cacd9d2e49d7e6a0ed649acdc6'],
      },
      {
        text: 'Entre 2012 y 2017, la tasa fue de 40,6 cada 100.000 habitantes en zonas rurales y de 15,6 en zonas urbanas.',
        works: ['openalex:W4200277153'],
      },
      {
        text: 'En Montevideo, un estudio de 934 muertes por suicidio encontró menos riesgo, en general, en las zonas de mejor nivel socioeconómico.',
        works: ['openalex:W7140802488'],
      },
    ],
    limits: [
      'Ninguno de estos trabajos probó si un plan así reduce las muertes por suicidio. Los datos muestran relaciones, no causas.',
      'La mayoría de las muertes ocurrió en ciudades, aunque la tasa rural es más alta. Un plan sólo rural deja afuera a muchas personas.',
      'Puede haber suicidios sin registrar. En departamentos con pocos casos, pequeñas variaciones cambian mucho la tasa.',
    ],
  },
  {
    id: 'registro-de-intentos',
    topic: 'suicidio',
    title: 'Sostener el registro digital de intentos de suicidio y unificar cómo se anotan',
    firm: 'probado',
    steps: [
      'Mantener el registro digital en todas las emergencias del país y pedir pocos datos por cada caso.',
      'Establecer una forma común de anotar los motivos de consulta y los intentos de suicidio previos.',
      'Capacitar al personal de las emergencias sobre suicidio e intentos de suicidio.',
      'Revisar los datos cada año, por edad, género y lugar de atención. El registro no guarda dónde vive la persona, así que no muestra la situación de cada localidad.',
    ],
    why: [
      {
        text: 'El sistema nacional cubre las 97 emergencias del país. Completar un registro lleva en promedio 5 minutos.',
        works: ['pubmed:40238570'],
      },
      {
        text: 'En su primer año, el sistema registró 4.723 consultas por intento de suicidio. Casi la mitad fue de personas de 15 a 29 años.',
        works: ['openalex:W4408343797'],
      },
      {
        text: 'Un equipo revisó consultas de 2012 en emergencias públicas y clasificó 380, de jóvenes, como intento de suicidio. En 118, el médico no había anotado ese diagnóstico. El equipo lo dedujo de la ficha.',
        works: ['spu:2017-conducta-suicida-en-adolescentes-y-jovenes-en-uruguay'],
      },
      {
        text: 'Un estudio de muertes por suicidio de 2012 a 2017 halló que no todos los registros informan si hubo intentos previos.',
        works: ['openalex:W4200277153'],
      },
    ],
    limits: [
      'El registro digital ya funciona, pero no encontramos una comparación que muestre si reduce los intentos o las muertes por suicidio. Nadie probó la forma común de anotar.',
      'El sistema sólo registra a quienes llegan a una emergencia, y algunos hospitales todavía no anotan todos los intentos que atienden.',
      'El registro no asegura que cada persona en riesgo reciba una atención adecuada. En localidades con pocos casos, un cambio pequeño puede mover mucho la tasa.',
    ],
  },
  {
    id: 'linea-de-apoyo',
    topic: 'suicidio',
    title: 'Sostener una línea telefónica gratuita de apoyo emocional, también durante las crisis',
    firm: 'probado',
    steps: [
      'Financiar una línea gratuita, con respuesta inmediata y horario amplio. En emergencias, mantenerla abierta las 24 horas.',
      'Dar a quienes atienden un protocolo de riesgo, formación en crisis y una vía de derivación a otros servicios.',
      'Priorizar el apoyo a quienes perdieron ingresos, están en peor situación económica o ya tenían un trastorno mental.',
      'Agregar seguimiento para quienes lo necesitan. Preguntar a las personas que llaman si la línea les sirvió.',
    ],
    why: [
      {
        text: 'En Uruguay, una línea gratuita de 24 horas atendió más de 10.000 llamadas en los primeros meses de la pandemia.',
        works: ['spu:2020-atencion-en-salud-mental-y-covid-19-algunas-respuestas'],
      },
      {
        text: 'Un estudio entrevistó a 13 profesionales que atendieron la línea en 2020. Ellos la consideraron útil y destacaron la respuesta inmediata y el horario amplio.',
        works: ['spu:2023-experiencia-de-la-linea-0800-1920-durante-la-emergencia'],
      },
      {
        text: 'Muchas llamadas trataron de angustia, soledad o crisis personales y familiares que iban más allá de la pandemia.',
        works: [
          'spu:2023-experiencia-de-la-linea-0800-1920-durante-la-emergencia',
          'spu:2020-atencion-en-salud-mental-y-covid-19-algunas-respuestas',
        ],
      },
      {
        text: 'En encuestas a la población uruguaya, las personas en peor situación socioeconómica tuvieron más malestar emocional. La diferencia se mantuvo en todos los momentos analizados.',
        works: ['openalex:W4317880738'],
      },
    ],
    limits: [
      'No se sabe si la línea mejoró la salud de quienes llamaron. La utilidad se valoró sólo con la opinión de profesionales.',
      'A los profesionales les costó evaluar por teléfono el riesgo de intento de suicidio. La línea no preveía seguimiento.',
      'El seguimiento, el protocolo de riesgo y la prioridad a ciertos grupos son propuestas. En estos trabajos no encontramos pruebas de su resultado.',
    ],
  },
  {
    id: 'alcohol-cero',
    topic: 'consumo',
    title: 'Mantener el alcohol cero al conducir y planificar controles por vehículo y región',
    firm: 'sugerido',
    steps: [
      'Mantener el límite de alcohol cero en sangre para todos los conductores.',
      'Medir cada mes las muertes y los heridos graves, por tipo de vehículo y por región.',
      'Usar esos datos para planificar los controles de alcohol en Montevideo y en el Interior.',
      'Hacer pruebas de alcohol a más personas involucradas en siniestros, y con menos demora.',
    ],
    why: [
      {
        text: 'Un estudio comparó los siniestros de Uruguay con los de zonas de Chile. A los 12 meses de la ley de alcohol cero al volante, estimó 20,9 % menos siniestros mortales.',
        works: ['pubmed:32830394'],
      },
      {
        text: 'Un estudio comparó datos de Uruguay de antes y después de la ley de alcohol cero al volante. La tasa de muertes de motociclistas bajó 20 % en el Interior y más de 37 % en Montevideo.',
        works: ['openalex:W4205584550'],
      },
      {
        text: 'En una emergencia hospitalaria estudiaron a 121 personas con trauma, es decir, lesiones por golpes o heridas. El 28 % tenía alcohol en sangre.',
        works: ['openalex:W2959220219'],
      },
      {
        text: 'Un análisis de 371 accidentes con alcohol, de 1995 a 2002, encontró pocas pruebas y demasiada demora para hacerlas.',
        works: ['rmu:867'],
      },
    ],
    limits: [
      'La comparación con Chile apoya el límite cero. No encontramos una prueba de los controles por vehículo y región, ni de las pruebas más rápidas.',
      'En la comparación con Chile, los siniestros con lesiones moderadas o graves no bajaron de forma clara. La baja de los mortales fue menor a los 24 meses.',
      'Las cifras de motociclistas ya bajaban poco antes de la ley. Los autores no saben si el efecto durará.',
    ],
  },
  {
    id: 'impuestos-y-publicidad',
    topic: 'consumo',
    title: 'Actualizar los impuestos al alcohol y al tabaco y controlar la publicidad de alcohol',
    firm: 'sugerido',
    steps: [
      'Debatir un aumento del impuesto al tabaco, del 65 % actual a por lo menos el 75 % del precio.',
      'Evaluar un impuesto especial al vino, cobrar más a mayor graduación y ajustar los montos con regularidad.',
      'Reforzar el control de la venta de alcohol a menores y de su publicidad, incluidas la digital y las actividades sociales de empresas.',
      'Mejorar los datos sobre consumo de alcohol, incluido el no registrado, para seguir la meta de 2030.',
    ],
    why: [
      {
        text: 'En encuestas de gastos de hogares uruguayos, un precio más alto del alcohol se asoció con menos demanda. La demanda cambió en menor proporción que el precio.',
        works: ['pubmed:38219676'],
      },
      {
        text: 'Una comparación de leyes de las Américas, vigentes en 2020, encontró que Uruguay no aplica un impuesto especial al vino.',
        works: ['pubmed:36710463'],
      },
      {
        text: 'Entre las personas de 15 a 64 años en Uruguay, los fumadores pasaron de 29,03 % en 2006 a 19,53 % en 2022.',
        works: ['openalex:W4401755257'],
      },
      {
        text: 'Una revisión de 2025 encontró que las normas uruguayas sobre alcohol son más débiles en publicidad y venta que en el tránsito.',
        works: ['openalex:W7216933980'],
      },
    ],
    limits: [
      'Estos trabajos no probaron en Uruguay el efecto de estos cambios. Los datos sólo los sugieren.',
      'El estudio de precios midió la demanda para consumir fuera de bares y restaurantes. Falta medir la demanda total de alcohol.',
      'El consumo no registrado de alcohol y el comercio ilegal de tabaco son difíciles de estimar. Conviene seguirlos si cambian los impuestos.',
    ],
  },
  {
    id: 'medir-el-cannabis',
    topic: 'consumo',
    title: 'Medir de forma continua los efectos de la regulación del cannabis, sobre todo en jóvenes',
    firm: 'sugerido',
    steps: [
      'Repetir encuestas a estudiantes y adultos. Separar los resultados por edad y sexo.',
      'Preguntar con qué frecuencia y cuánto cannabis consume cada persona, no sólo si consume.',
      'Seguir también el uso de servicios de salud, los siniestros de tránsito, el consumo de alcohol y el cultivo no registrado.',
      'Financiar estudios con grupos de comparación. Acordar con otros territorios qué indicadores medir.',
    ],
    why: [
      {
        text: 'Un estudio comparó a estudiantes de secundaria de Uruguay y Chile. La ley no se asoció con un aumento general del consumo.',
        works: ['pubmed:35491741'],
      },
      {
        text: 'Tras la ley, el consumo frecuente de cannabis subió de forma pasajera en 2014 entre estudiantes uruguayos de 18 a 21 años.',
        works: ['pubmed:35491741'],
      },
      {
        text: 'En encuestas a personas de 15 a 64 años en Uruguay, el consumo anual pasó de 1,4 % en 2001 a 13,3 % en 2018.',
        works: ['pubmed:32196789'],
      },
      {
        text: 'Una revisión internacional de 2025 encontró que los estudios de Uruguay tenían limitaciones de diseño o de tiempo. Faltaban estudios sobre algunos resultados.',
        works: ['pubmed:40393091'],
      },
    ],
    limits: [
      'No encontramos trabajos que prueben si este seguimiento continuo mejora las decisiones o la salud.',
      'Los resultados no coinciden. Una revisión de varios países asoció la legalización con un aumento moderado del consumo en adolescentes.',
      'Las encuestas recogen lo que cada persona declara. Si la ley cambia cuánto se animan a declarar, es difícil saber si un aumento es real.',
    ],
  },
  {
    id: 'reglas-del-cannabis',
    topic: 'consumo',
    title: 'Revisar con los usuarios el registro del cannabis legal y controlar la potencia en los clubes',
    firm: 'sugerido',
    steps: [
      'Consultar a usuarios, cultivadores y socios de clubes sobre el registro obligatorio, el anonimato, la vía única y los límites.',
      'Revisar las trabas prácticas y el temor al estigma, es decir, al rechazo social. Considerar la influencia de grupos criminales en los barrios.',
      'Crear un control de calidad único para los clubes. Medir el THC, la sustancia que produce el efecto.',
      'Seguir en el tiempo el THC del cannabis legal y sus efectos en la salud. Revisar también la cuota fija de los clubes.',
    ],
    why: [
      {
        text: 'Un estudio de 2024 con encuestas y entrevistas a usuarios encontró barreras para registrarse: temor al estigma, pocos beneficios percibidos y trabas prácticas.',
        works: ['UY_2cac27c1648e2177dcb60dafa24fa106'],
      },
      {
        text: 'Usuarios de barrios con influencia de grupos criminales tienen 77 % menos probabilidad de registrarse que los de barrios similares sin esos grupos.',
        works: ['openalex:W7253982056'],
      },
      {
        text: 'Una encuesta estudió a 928 usuarios. El cannabis con 20 % o más de THC fue más probable en clubes y otras fuentes.',
        works: ['openalex:W7138847572'],
      },
      {
        text: 'El cannabis de farmacia tiene un tope de 9 % de THC. Ese tope no rige para los clubes ni para el cultivo en casa.',
        works: ['openalex:W4361278209'],
      },
    ],
    limits: [
      'No encontramos trabajos que hayan probado estos cambios en Uruguay. No se sabe si aumentan el registro o reducen daños.',
      'Facilitar el acceso exige cuidado. Una revisión de 32 estudios de varios países asoció más acceso a locales con más daños, sin demostrar que los locales los causen.',
      'Limitar la potencia puede dejar demanda sin cubrir, según los autores de la encuesta a 928 usuarios. Esa muestra no se eligió al azar.',
    ],
  },
  {
    id: 'tratamiento-sin-internar',
    topic: 'consumo',
    title: 'Ampliar el tratamiento ambulatorio por consumo, empezando por los departamentos con menor cobertura',
    firm: 'sugerido',
    steps: [
      'Identificar los departamentos con menor acceso a servicios especializados en adicciones y los servicios con esperas largas.',
      'Abrir allí servicios ambulatorios, es decir, sin internación, con respuesta inmediata o espera prudencial.',
      'Facilitar el acceso de los jóvenes. En la atención por alcohol, prever que pocas personas piensan en pedir ayuda.',
      'Asignar recursos para atender en conjunto el consumo y los otros trastornos psiquiátricos.',
    ],
    why: [
      {
        text: 'Una encuesta urbana estudió a 321 personas con dependencia de cannabis o cocaína en Uruguay. El 14,7 % buscó o recibió tratamiento por alcohol o drogas.',
        works: ['pubmed:35939947'],
      },
      {
        text: 'Una revisión de 2025 encontró acceso desigual a los servicios especializados entre departamentos. También encontró esperas largas en algunos servicios.',
        works: ['openalex:W7216933980'],
      },
      {
        text: 'Un centro uruguayo del primer nivel de salud ofreció hasta 12 consultas a 22 personas. Quienes hicieron el tratamiento redujeron su consumo.',
        works: ['UY_d2af9661ea68448741cf80c4b90a4acb'],
      },
      {
        text: 'Una encuesta de 18 países estudió a adultos que tomaban alcohol. En Uruguay era raro que pensaran en pedir ayuda.',
        works: ['pubmed:20072722'],
      },
    ],
    limits: [
      'Nadie probó esta ampliación por departamentos. El programa breve se midió en un solo centro, durante la pandemia y sin grupo de comparación.',
      'Las personas en situación de calle parecen tener más dificultades para lograr sus objetivos de tratamiento.',
      'La encuesta en hogares no representa a la población rural. Sus resultados pueden no aplicar a personas presas o sin vivienda estable.',
    ],
  },
  {
    id: 'salud-antes-que-castigo',
    topic: 'consumo',
    title: 'Revisar las respuestas penales al consumo de drogas y priorizar las sociales y de salud',
    firm: 'sugerido',
    steps: [
      'Revisar cómo la Policía y la justicia aplican la Ley de Faltas a quienes usan pasta base.',
      'Revisar las exigencias a madres que consumen pasta base después del parto, y la protección que reciben durante el embarazo.',
      'Diseñar políticas sobre situación de calle que aborden en conjunto vivienda, trabajo, consumo y salud mental.',
      'Coordinar las instituciones para atender los problemas que van más allá del consumo.',
    ],
    why: [
      {
        text: 'Un estudio en Montevideo señala que la Policía usa la Ley de Faltas para castigar a diario a personas que usan pasta base.',
        works: ['openalex:W2625783144'],
      },
      {
        text: 'Un estudio observó a mujeres que consumían pasta base y parieron en un hospital público de Montevideo. Tras el parto, el Estado les exigía requisitos muy difíciles de cumplir.',
        works: ['openalex:W2890178293'],
      },
      {
        text: 'Entre 2022 y 2024, un estudio entrevistó a 42 personas en situación de calle en Montevideo. Sus historias combinaban, entre otros factores, consumo, pobreza y problemas de salud mental.',
        works: ['openalex:W7160040757'],
      },
      {
        text: 'Un informe revisó 21 países que despenalizaron, es decir, quitaron el castigo penal por consumo propio. El modelo elegido influía poco en cuánta gente consume.',
        works: ['openalex:W112664462'],
      },
    ],
    limits: [
      'No encontramos, entre estos trabajos, una prueba en Uruguay de estos cambios en conjunto. No se sabe qué resultados darían.',
      'Los estudios sobre pasta base y situación de calle se hicieron en Montevideo. Describen experiencias y no miden el efecto de cambiar una ley.',
      'Una comparación de siete países concluye que ninguna solución sirve para todos. Según su autora, los mejores resultados combinan de forma equilibrada castigo, tratamiento y reducción de daños (medidas que bajan riesgos).',
    ],
  },
  {
    id: 'viviendas-con-apoyo',
    topic: 'servicios',
    title: 'Abrir residencias y viviendas con apoyo antes de cerrar hospitales psiquiátricos',
    firm: 'sugerido',
    steps: [
      'Asignar presupuesto para residencias y viviendas con apoyo antes de cerrar camas de larga estadía.',
      'Crear plazas de distinto nivel de apoyo, desde casas de medio camino hasta lugares con enfermería las 24 horas.',
      'Exigir un plan de salida para cada persona internada, hecho con su participación, que considere vivienda, ingresos y red social.',
      'Aprobar la reglamentación de los servicios de apoyo y llevar un registro completo de ellos.',
    ],
    why: [
      {
        text: 'Dos análisis de documentos encontraron que el hospital Musto cerró en 1996 sin una red suficiente en la comunidad.',
        works: ['openalex:W7165800336', 'openalex:W4417346583'],
      },
      {
        text: 'Una tesis encontró que las personas internadas en el Musto pasaron con apuro a otras instituciones, sin evaluaciones completas.',
        works: ['openalex:W7165800336'],
      },
      {
        text: 'En 2018, un estudio siguió a 63 personas con más de 6 meses de internación en el Vilardebó. Cuatro meses después, el 78 % seguía internada.',
        works: ['spu:2020-analisis-de-la-poblacion-ingresada-con-internacion'],
      },
      {
        text: 'La comisión que controla la atención en salud mental revisó la aplicación de la ley desde 2023. Encontró lentitud para crear los apoyos que permiten cerrar.',
        works: ['spu:2026-puntos-criticos-en-la-implementacion-de-la-ley-19529-la'],
      },
    ],
    limits: [
      'No encontramos, entre estos trabajos, una prueba en Uruguay que compare abrir residencias antes del cierre con otra forma de cerrar.',
      'Una autora advierte que dar prioridad en vivienda a usuarios de salud mental puede separarlos y estigmatizarlos.',
      'Los datos sobre plazas y personas internadas son de 2017 a 2019, y hay que actualizarlos antes de calcular el presupuesto.',
    ],
  },
  {
    id: 'equipos-en-el-barrio',
    topic: 'servicios',
    title: 'Asignar equipos y cargos de salud mental a las zonas donde más faltan',
    firm: 'sugerido',
    steps: [
      'Cruzar en mapas los barrios de origen de las personas internadas con la ubicación de los equipos comunitarios.',
      'Relevar en todo el país dónde faltan especialistas y equipos de varias profesiones.',
      'Redistribuir los cargos hacia esas zonas y reforzar la asistencia psiquiátrica en el interior.',
      'Dar recursos estables a equipos móviles que atiendan crisis en domicilio y registrar los criterios de cada llamado.',
    ],
    why: [
      {
        text: 'En 2003, el equipo móvil del Hospital Vilardebó, en Montevideo, resolvió en el domicilio el 64 % de los llamados por crisis.',
        works: ['spu:2004-servicio-de-emergencia-del-hospital-vilardebo'],
      },
      {
        text: 'Un estudio revisó 871 primeras internaciones de montevideanos en el Hospital Vilardebó, en 2007 y 2008. Los barrios con peor nivel socioeconómico tendieron a tener más de esas internaciones.',
        works: ['spu:2015-estudio-de-los-ingresos-primarios-del-hospital-vilardebo-en'],
      },
      {
        text: 'En 2024, cerca de 100 representantes de instituciones debatieron la Ley de Salud Mental. Declararon que la distribución de especialistas es muy desigual.',
        works: ['spu:2024-primera-jornada-de-debate-sobre-la-implementacion-de-la-ley'],
      },
      {
        text: 'En 2026, un documento de sociedades científicas señaló una brecha entre Montevideo y el interior en especialistas y recursos para niños y adolescentes.',
        works: ['openalex:W7203551656'],
      },
    ],
    limits: [
      'No encontramos en estos trabajos una prueba de que redistribuir equipos o cargos reduzca las internaciones. Los datos del equipo móvil no tienen grupo de comparación.',
      'Tener equipos cerca puede no alcanzar. En 2007 y 2008, algunas zonas de Montevideo tenían las tasas más altas de primeras internaciones en el Hospital Vilardebó. Esas zonas ya reunían casi la mitad de los equipos comunitarios.',
      'Los datos por barrio son de 2007 a 2009 y sólo del Hospital Vilardebó. Hay que actualizarlos antes de decidir.',
    ],
  },
  {
    id: 'psicoterapia-al-alcance',
    topic: 'servicios',
    title: 'Ampliar la psicoterapia en los prestadores de salud con tickets accesibles y plazos suficientes',
    firm: 'sugerido',
    steps: [
      'Revisar en cada prestador el costo de los tickets, las esperas y los criterios de acceso a la psicoterapia.',
      'Revisar la duración máxima de los tratamientos, sobre todo para los casos complejos.',
      'Asignar presupuesto para más profesionales, más lugares de atención, más horarios y consultas más frecuentes.',
      'Medir los síntomas y la satisfacción al inicio y a los tres meses. Preguntar también después del final.',
    ],
    why: [
      {
        text: 'Un estudio publicado en 2025 entrevistó a 14 psicólogos de prestadores privados de Montevideo. Consideran que la duración alcanza para problemas menos graves, pero no para casos complejos.',
        works: ['UY_5ee9e03d500e6563fff6fb76a8525b5a'],
      },
      {
        text: 'Usuarios consultados sobre el Plan de salud mental de 2011 señalaron esperas largas, pocos profesionales y tickets con un costo que llega a ser insostenible.',
        works: ['openalex:W2905718169'],
      },
      {
        text: 'En el Hospital de Clínicas, 33 de 42 personas dijeron sentirse moderada o considerablemente mejor, entre 8 y 48 meses después de la psicoterapia.',
        works: ['UY_be6f250de8dfb199d12874f106742d8c'],
      },
      {
        text: 'En ASSE, la red pública, un estudio siguió a 49 usuarios de atención psicológica. A los tres meses tenían menos síntomas, con cambios pequeños.',
        works: ['UY_eeae974c07e716bbc2c4225ed4e103ce'],
      },
    ],
    limits: [
      'No encontramos entre estos trabajos una prueba de esta ampliación. Tampoco sabemos cuánto cuesta ni qué plazo es suficiente.',
      'Los estudios son pequeños o recogen opiniones, y no representan a todo el país. Los dos seguimientos no tuvieron grupo de comparación, y la mejoría puede tener otras causas.',
      'El estudio de ASSE no pudo confirmar cambios en el bienestar general ni en la calidad de vida.',
    ],
  },
  {
    id: 'primer-nivel',
    topic: 'servicios',
    title: 'Reforzar el primer nivel de atención con cargos, formación y tiempo para salud mental',
    firm: 'sugerido',
    steps: [
      'Definir por norma las tareas del psicólogo en el primer nivel, es decir, en policlínicas y centros de salud.',
      'Crear cargos de psicólogo en ese nivel, con sueldos acordes a la formación y recursos materiales.',
      'Financiar formación en salud mental para el personal del primer nivel, incluidos el trato y el estigma.',
      'Prever más tiempo de consulta y un asesoramiento semanal entre médicos de familia y Equipos de Salud Mental.',
    ],
    why: [
      {
        text: 'Una encuesta de 2019 consultó a 125 médicos de familia de ASSE en la Región Sur. El 74 % dijo que generalmente le falta tiempo para atender estos problemas.',
        works: ['UY_e5d25be36d74dd0e4a9a6b350e3c2c83'],
      },
      {
        text: 'Entre 125 médicos de familia de ASSE, el 74 % sintió incomodidad o inseguridad en las consultas de salud mental. Sólo el 6 % mantenía contactos regulares con los Equipos de Salud Mental.',
        works: ['UY_e5d25be36d74dd0e4a9a6b350e3c2c83'],
      },
      {
        text: 'Una revisión de 2022 encontró que las tareas de los psicólogos en el primer nivel no tienen una definición ni una norma clara.',
        works: ['UY_5e5710b5eb05580f58222c91a06fa954'],
      },
      {
        text: 'Un estudio de 2025 comparó siete países, incluido Uruguay. Una mejor aplicación de las políticas se asoció con más servicios en la comunidad.',
        works: ['openalex:W4414394354'],
      },
    ],
    limits: [
      'No encontramos en estos trabajos una prueba de este conjunto de medidas en Uruguay. No se sabe cuánto mejoraría la atención.',
      'El equipo de Paysandú contó que salir a las policlínicas colapsó su atención en poco tiempo. Hay que prever personal estable antes de extender el trabajo.',
      'La encuesta a médicos abarcó sólo a ASSE en la Región Sur. Sus cifras no describen a todo el país ni a los prestadores privados.',
    ],
  },
  {
    id: 'plan-de-demencia',
    topic: 'servicios',
    title: 'Asignar presupuesto al plan de demencia para equipos, tratamientos psicosociales y apoyo a familias',
    firm: 'sugerido',
    steps: [
      'Asignar una partida específica para aplicar el plan nacional de demencia.',
      'Financiar equipos de varias disciplinas y tratamientos psicosociales, que son apoyos sin fármacos, como ejercitar la memoria.',
      'Reforzar el primer nivel de atención con formación en demencia. Establecer la derivación de los casos complejos a especialistas.',
      'Incluir en el presupuesto los exámenes de diagnóstico y el apoyo a los familiares que cuidan.',
    ],
    why: [
      {
        text: 'Una revisión de 2024 encontró que Uruguay ya tiene un plan nacional de demencia. La mayoría de los países no tiene dinero suficiente para aplicar el suyo.',
        works: ['UY_04ae4b3db50f93fc0c782db65e5f0b0b'],
      },
      {
        text: 'Un estudio entrevistó a 116 familiares y 15 médicos en Uruguay. Al diagnóstico, el 90 % de los tratamientos eran casi sólo fármacos.',
        works: ['UY_97d4b4a5fad75a106fa6c7a83ba07eb7'],
      },
      {
        text: 'Una tesis con familiares y profesionales de Uruguay encontró que el diagnóstico demora en promedio 35 meses desde los primeros síntomas. Las familiares tenían mucho estrés.',
        works: ['researchgate:372482797'],
      },
      {
        text: 'En 2023, 15 personas de 12 países, incluido Uruguay, hablaron del final de la vida con demencia. Dijeron que muchas familias cuidan sin apoyo suficiente.',
        works: ['pubmed:41446814'],
      },
    ],
    limits: [
      'No encontramos entre estos trabajos una prueba de esta acción en Uruguay. No se sabe cuánto cuesta ni qué resultados da.',
      'Los trabajos de Uruguay sobre demora y tratamientos se publicaron en 2016 y 2018. La situación actual puede ser distinta.',
      'Esta acción trata de servicios y presupuesto. Cada persona debe consultar a su médico antes de cambiar o dejar una medicación.',
    ],
  },
  {
    id: 'mirar-los-psicofarmacos',
    topic: 'control',
    title: 'Monitorear cada año los psicofármacos que entregan las farmacias de los prestadores de salud',
    firm: 'sugerido',
    steps: [
      'Pedir cada año a todos los prestadores de salud, públicos y privados, los datos de entrega de sus farmacias.',
      'Ordenar los datos por fármaco, edad, sexo, prestador y zona, y compararlos con los años anteriores.',
      'Mirar primero las benzodiacepinas, los antipsicóticos en niños y adolescentes, y los psicofármacos en personas mayores.',
      'Sumar el gasto anual y reunir los datos sobre psicofármacos en los hogares del INAU y conveniados.',
    ],
    why: [
      {
        text: 'Los psicofármacos son medicamentos que actúan sobre la mente. En ocho prestadores de Montevideo, la entrega de antipsicóticos a niños y adolescentes aumentó entre 2018 y 2022.',
        works: ['UY_6c934651a068b46d00e4b924b31bca7f'],
      },
      {
        text: 'Las benzodiacepinas se usan para la ansiedad y el insomnio. Su consumo subió 7 % entre 2014 y 2018 en siete instituciones de salud uruguayas.',
        works: ['openalex:W4293175816'],
      },
      {
        text: 'En la red pública metropolitana, las personas de 65 años o más retiraron más quetiapina y risperidona, dos antipsicóticos, en 2019 que en 2016.',
        works: ['spu:2026-uso-ambulatorio-de-psicofarmacos-potencialmente-inadecuados'],
      },
      {
        text: 'En la policlínica psiquiátrica del Hospital Vilardebó, el consumo de antipsicóticos subió cerca de 7 % entre 2009 y 2015. El gasto subió 153 %.',
        works: ['spu:2017-evolucion-del-consumo-de-antipsicoticos-en-la-policlinica'],
      },
    ],
    limits: [
      'Varios trabajos midieron entregas de farmacia, pero ninguno probó un monitoreo nacional anual ni sus efectos.',
      'Los registros muestran lo que se entregó, no lo que cada persona tomó, y pueden omitir las ventas de farmacias comunitarias.',
      'Una cifra alta no muestra por sí sola un mal uso, porque varios registros no dicen para qué se indicó el medicamento.',
    ],
  },
  {
    id: 'internaciones-a-la-vista',
    topic: 'control',
    title: 'Reclamar las notificaciones de internación que faltan y controlar los plazos de los juzgados',
    firm: 'sugerido',
    steps: [
      'Detectar qué prestadores y departamentos no notifican internaciones sin consentimiento o de más de 45 días. Reclamar esos datos.',
      'Definir en cada prestador quién notifica, en qué plazo y con qué formulario. Corregir las fallas del formulario.',
      'Controlar con el Poder Judicial que los juzgados respondan en 3 días ante cada alta médica.',
      'Preparar proyectos de salida para personas internadas por orden judicial. Revisar las medidas curativas (tratamiento por orden penal) sin plazo.',
    ],
    why: [
      {
        text: 'Entre julio de 2020 y diciembre de 2021, sólo 6 de los 19 departamentos enviaron formularios de internación. En los formularios faltaban datos.',
        works: ['openalex:W7152991294'],
      },
      {
        text: 'Dos talleres virtuales reunieron a 32 personas de prestadores del norte. Un año después, la comisión de control seguía sin recibir notificaciones de esa zona.',
        works: ['openalex:W7225289983'],
      },
      {
        text: 'Un estudio de 2020 describió a 63 personas con más de 6 meses en el Hospital Vilardebó en setiembre de 2018. Algunas tenían alta médica y esperaban respuesta del juzgado.',
        works: ['spu:2020-analisis-de-la-poblacion-ingresada-con-internacion'],
      },
      {
        text: 'La comisión de control señaló internaciones judiciales más largas que la eventual pena. Un análisis de normas y un proyecto universitario de apoyo legal señalan que las medidas curativas no tienen plazo mínimo ni máximo.',
        works: ['spu:2024-puntos-criticos-en-la-implementacion-de-la-ley-19529-la', 'researchgate:401965754', 'researchgate:393644457'],
      },
    ],
    limits: [
      'No encontramos trabajos que hayan probado estos pasos. Los autores los proponen a partir de los problemas que vieron.',
      'Los talleres solos no lograron que llegaran las notificaciones del norte. El sector privado participó poco.',
      'Un plazo judicial no alcanza para todas las salidas. En 2018 faltaban lugares con enfermería especializada las 24 horas para algunas personas.',
    ],
  },
  {
    id: 'presupuesto-propio',
    topic: 'control',
    title: 'Asignar presupuesto propio a salud mental y detallar los recursos de cada acción',
    firm: 'sugerido',
    steps: [
      'Asignar a la dirección de salud mental del Ministerio un presupuesto propio, estable y con personal.',
      'Escribir qué personas, materiales y dinero necesita cada acción, con objetivos y metas.',
      'Consolidar los servicios en la comunidad antes de cerrar un hospital psiquiátrico. Pasar hacia ellos personal y dinero.',
      'Explicar las medidas concretas cuando anuncie un monto. Seguir su aplicación con indicadores, es decir, datos que muestran el avance.',
    ],
    why: [
      {
        text: 'Un estudio de 2025 comparó siete países, incluido Uruguay. Una mejor aplicación de las políticas se asoció con más servicios en la comunidad.',
        works: ['openalex:W4414394354'],
      },
      {
        text: 'Una comparación de normas de Suramérica, de 2016, encontró que Uruguay no describía las personas, los materiales ni el dinero para cumplir sus acciones.',
        works: ['openalex:W2395601044'],
      },
      {
        text: 'En 2018, el 30 % del personal de salud mental de ASSE, el prestador público, trabajaba en servicios de orientación comunitaria.',
        works: ['spu:2018-atencion-a-la-salud-mental-de-la-poblacion-usuaria-de-la'],
      },
      {
        text: 'Un análisis de documentos encontró que el Hospital Musto cerró en 1996 sin una red consolidada de servicios y apoyos en la comunidad.',
        works: ['openalex:W4417346583'],
      },
    ],
    limits: [
      'No encontramos, entre estos trabajos, ninguno que haya probado esta acción en Uruguay.',
      'El estudio de siete países muestra datos que aparecen juntos. No demuestra que el presupuesto propio cause mejores servicios.',
      'Los datos de ASSE son de 2018 y la comparación de normas es de 2016. La situación actual puede ser distinta.',
    ],
  },
  {
    id: 'decidir-con-usuarios',
    topic: 'control',
    title: 'Incluir a personas usuarias en las políticas y responder por escrito sus planteos',
    firm: 'sugerido',
    steps: [
      'Convocar directamente a personas usuarias de los servicios de salud mental al diseñar, reglamentar y controlar las políticas.',
      'Incluir a representantes de usuarios y familiares en el órgano que supervisa la atención.',
      'Responder por escrito qué planteos se incorporan a las normas, cuáles no y por qué.',
      'Revisar con los usuarios organizados si los espacios oficiales de participación inciden en las decisiones.',
    ],
    why: [
      {
        text: 'Una tesis estudió la reforma de la ley entre 2014 y 2017. Las personas usuarias fueron, en promedio, el 7,6 % de quienes participaron en instancias estatales.',
        works: ['UY_d40e71c26ffac4295220c4767f62171d'],
      },
      {
        text: 'Las personas usuarias entrevistadas dijeron que en el Parlamento no se sintieron realmente escuchadas. Todas vieron cambios positivos por haber participado en el proceso.',
        works: ['UY_d40e71c26ffac4295220c4767f62171d'],
      },
      {
        text: 'Un estudio consultó a técnicos y usuarios entre 2017 y 2019. Los usuarios organizados dijeron que los espacios oficiales no los escuchan y que inciden poco.',
        works: ['openalex:W3158541712'],
      },
      {
        text: 'Un trabajo analizó documentos del debate de la ley de salud mental. Según la autora, las personas usuarias sólo participaron directamente en los aportes dentro de una comisión de organizaciones.',
        works: ['openalex:W3200539023'],
      },
    ],
    limits: [
      'Ninguno de estos trabajos probó esta acción. No se sabe si responder por escrito aumenta la incidencia de las personas usuarias.',
      'Abrir un espacio para hablar no alcanza si quienes deciden no escuchan, según lo que contaron las personas usuarias entrevistadas.',
      'Falta investigar por qué los legisladores no tomaron en cuenta planteos de las personas usuarias. Un pedido sobre el cierre de centros asilares sí parece haber sido considerado.',
    ],
  },
  {
    id: 'control-independiente',
    topic: 'control',
    title: 'Dar al órgano de control de salud mental independencia del Ministerio de Salud Pública',
    firm: 'sugerido',
    steps: [
      'Comparar la norma actual con los Principios de París, que son pautas internacionales de autonomía para órganos de derechos humanos.',
      'Cambiar la norma para que el órgano de control no dependa del Ministerio de Salud Pública.',
      'Encargar al órgano revisar todos los servicios y procedimientos, no sólo las hospitalizaciones.',
      'Definir en la norma el pago, la rendición de cuentas y la evaluación de los integrantes del órgano.',
    ],
    why: [
      {
        text: 'Un análisis de documentos de 2022 encontró que el órgano depende del Ministerio. Tampoco cumple las pautas internacionales de independencia.',
        works: ['UY_efbe74760c06d5372001a0b972110f4f'],
      },
      {
        text: 'Dos análisis de textos legales de 2017 vieron el mismo punto en debate. El proyecto ponía el control dentro del Ministerio y organizaciones sociales pedían independencia.',
        works: ['openalex:W3037251945', 'openalex:W2907153072'],
      },
      {
        text: 'En 2017, seis instituciones de psiquiatras opinaron sobre el proyecto de ley. Propusieron que el control abarque todos los servicios y procedimientos.',
        works: ['spu:2017-acerca-del-proyecto-de-ley-de-salud-mental-aprobado-en-el'],
      },
    ],
    limits: [
      'No encontramos trabajos que prueben si un órgano independiente mejora la atención. Estos trabajos analizan documentos o dan opiniones.',
      'No hay acuerdo sobre la dependencia. En 2015, organizaciones de psiquiatría propusieron crear el órgano de supervisión dentro del Ministerio, con usuarios y familiares.',
      'Cambiar la norma no alcanza. Después de aprobada la ley de 2017, la reglamentación fue lenta y faltaron recursos para la atención en la comunidad.',
    ],
  },
];
