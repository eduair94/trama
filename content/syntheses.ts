import type { ThemeKey } from './research-vocabulary';

/*
 * What several works made in Uruguay say when they are read together, written after reading the page and the abstract of
 * each one on `SYNTHESES_CHECKED_ON`. `shows` is what they found, each sentence with the works that say it: a figure there
 * must be in one of them (`tests/syntheses.test.ts`). `so` is ours: what nobody of them says alone. It is never a cause,
 * never a treatment to follow, and `limits` says why it may be wrong. "We did not find", never "there is none".
 */
export const SYNTHESES_CHECKED_ON = '2026-12-29';

export interface Synthesis {
  id: string;
  /** The conclusion, in one line. */
  title: string;
  themes: ThemeKey[];
  shows: { text: string; works: string[] }[];
  so: string[];
  limits: string[];
  /** What it is good for, and for whom. */
  use: string;
  /** An entry of `research-gaps.ts` that would settle it. */
  gap?: string;
}

/** The ones that say something of how people are seen or attended first, the ones about the past at the end. */
export const SYNTHESES: Synthesis[] = [
  {
    id: 'cuidar',
    title: 'Quien cuida también la pasa mal, y casi nadie midió qué lo ayuda',
    themes: ['bienestar', 'demencias', 'depresion-ansiedad'],
    shows: [
      {
        text: 'Al empezar una rehabilitación infantil, 51,6 % de los cuidadores principales tenía señales de ansiedad y 29,4 % de depresión.',
        works: ['UY_39b2f7080ec5646a61e5652da94b6a88'],
      },
      {
        text: 'En cuidados paliativos pediátricos, las señales de ansiedad llegaban a 64,9 % de los cuidadores y las de depresión a 44,3 %.',
        works: ['UY_aafde1182340e60e27f634ef3e38e5f7'],
      },
      {
        text: 'Entre familiares que cuidaban a una persona con demencia, 78 % tenía sobrecarga.',
        works: ['researchgate:269875483'],
      },
      {
        text: 'En jóvenes seguidos entre 2018 y 2022, empezar a cuidar a un familiar se asoció con peor salud mental. Cerca de la mitad de la relación venía de diferencias que ya estaban antes.',
        works: ['openalex:W7214917284'],
      },
      {
        text: 'En una encuesta a 100 cuidadores, sólo 25 % recibía terapia de apoyo. Quienes iban a programas de ayuda estaban menos agotados.',
        works: ['openalex:W2972990266'],
      },
      {
        text: 'Un programa a domicilio, para la persona con demencia y su familiar a la vez, midió la sobrecarga en varias etapas y encontró diferencias. Lo completaron 14 de 22 parejas, y el resumen no dice si mejoraron.',
        works: ['openalex:W4382796812'],
      },
    ],
    so: [
      'El malestar de quien cuida aparece con niños, con personas mayores y también cuando quien cuida es adolescente. Eso sugiere que acompaña a la tarea de cuidar, sea cual sea la enfermedad.',
      'De la ayuda sabemos mucho menos. Una encuesta compara, en un solo momento, a quienes iban a un programa con quienes no iban, y un programa se midió sólo con sus participantes. No encontramos un trabajo uruguayo que pruebe un apoyo para cuidadores con un grupo de comparación.',
    ],
    limits: [
      'Una prueba rápida positiva es una señal y no un diagnóstico. Sobrecarga, agotamiento, ansiedad y depresión son cosas distintas.',
      'Son grupos chicos de servicios concretos. Quienes cuidan sin contacto con un servicio pueden estar mejor o peor.',
      'Quienes van a un programa de ayuda pueden haber estado mejor desde antes.',
    ],
    use: 'A los servicios que atienden a un niño, a una persona mayor o a alguien con una enfermedad larga, para preguntarle también a quien cuida cómo está. Y a quien cuida, para saber que lo que le pasa les pasa a muchos.',
  },
  {
    id: 'demora-diagnostico',
    title: 'La familia nota algo mucho antes de que alguien le ponga nombre',
    themes: ['neurodesarrollo', 'demencias', 'servicios'],
    shows: [
      {
        text: 'En seis países de América Latina y el Caribe, quienes cuidaban a un niño autista se preocuparon, en promedio, a los 22 meses. El diagnóstico llegó 24 meses después.',
        works: ['pubmed:36602228'],
      },
      {
        text: 'En 55 familias de Uruguay, la brecha hasta el diagnóstico de autismo fue de 20 meses.',
        works: ['UY_e9c00e9befb447cf9f85aea772c9387b'],
      },
      {
        text: 'Familias y especialistas de Uruguay describen un camino de varios pasos, dudas para dar el diagnóstico y pocos profesionales con experiencia. Fuera de la capital es más difícil.',
        works: ['pubmed:40528284'],
      },
      {
        text: 'El diagnóstico de demencia demoraba 35 meses desde los primeros síntomas. A casi 70 % de las personas no se les informaba.',
        works: ['researchgate:269875483'],
      },
      {
        text: 'En Canelones, la mayoría de los familiares ya sospechaba una dificultad del niño, y valoró mal cómo le comunicaron el diagnóstico. Algunos profesionales tenían poca o ninguna formación para hacerlo.',
        works: ['openalex:W7167171053'],
      },
    ],
    so: [
      'En las dos puntas de la vida se repite el mismo recorrido: la familia nota algo, pasa cerca de dos años o más sin respuesta, y la noticia llega mal o no llega.',
      'Que ocurra con dos condiciones tan distintas sugiere que una parte de la demora puede ser del sistema de atención y no de cada diagnóstico. No encontramos un trabajo que mida las dos juntas.',
    ],
    limits: [
      'Las demoras se cuentan desde momentos distintos: la preocupación de quien cuida en un caso, los primeros síntomas en el otro. El resumen de las 55 familias no aclara desde cuándo.',
      'Los 24 meses son un promedio de seis países y el resumen no da el de Uruguay.',
      'El dato de demencia es de 2014 y pudo cambiar.',
      'El trabajo de Canelones trata de varios diagnósticos de la infancia y no sólo de autismo.',
    ],
    use: 'A las familias, para insistir con lo que notan y anotar desde cuándo. A los servicios, para medir los meses entre la primera consulta y el diagnóstico, y para formar a quien lo comunica.',
    gap: 'tiempos-de-espera',
  },
  {
    id: 'psicoterapia-resultados',
    title: 'La psicoterapia muestra mejoras, pero casi siempre sin comparar y sin escuchar a quien la dejó',
    themes: ['psicoterapia', 'servicios'],
    shows: [
      {
        text: 'En cuatro servicios de salud, el malestar de sesenta y nueve jóvenes bajó con la psicoterapia. También hubo muchos abandonos.',
        works: ['openalex:W4296192922'],
      },
      {
        text: 'En ASSE, 49 personas estaban mejor a los tres meses de empezar. En una clínica, 17 personas con síntomas obsesivos tuvieron puntajes distintos antes y después.',
        works: ['UY_eeae974c07e716bbc2c4225ed4e103ce', 'openalex:W4401420534'],
      },
      {
        text: 'Cuando se sorteó a veintinueve sobrevivientes de cáncer entre una psicoterapia y un grupo de comparación, quienes la recibieron mejoraron. Pero frente al otro grupo sólo una de las mejoras fue clara.',
        works: ['UY_d8b8323fea49b53aa904c018e5921bdb'],
      },
      {
        text: 'Quienes contaron por qué les sirvió destacan el vínculo con el terapeuta y el apoyo de adultos cercanos. En los dos trabajos, todos habían terminado el tratamiento.',
        works: ['UY_94138a57b1cd4ed0a7b67a7e7fb4cf7c', 'openalex:W3169756580'],
      },
    ],
    so: [
      'El ensayo con sobrevivientes de cáncer muestra por qué importa comparar: hubo cambios con el tiempo que no se distinguieron con claridad de los del otro grupo. En los trabajos que miden sólo antes y después, esa duda queda abierta.',
      'Además, lo que se sabe de por qué ayuda viene de quienes llegaron al final. A quienes la dejaron, que en un trabajo fueron muchos, no encontramos que alguien les haya preguntado.',
    ],
    limits: [
      'Con 29 personas, el ensayo pudo no ver una diferencia que existe. No encontrarla no quiere decir que la psicoterapia no sirva.',
      'Los problemas, los tratamientos y las escalas son distintos, y no se pueden promediar.',
      'Dejar una psicoterapia no siempre es un fracaso: hay quien se va porque está mejor.',
      'Leímos resúmenes. El texto completo puede tener comparaciones o datos de abandono que no vimos.',
    ],
    use: 'A quien decide la cobertura, para pedir la misma medida al empezar y al terminar, y para llamar a quien dejó de ir. No dice que haya que dejar un tratamiento: eso se habla con quien te atiende.',
    gap: 'psicoterapia',
  },
  {
    id: 'satisfaccion',
    title: 'La satisfacción cambia según cómo se pregunta',
    themes: ['servicios', 'consumo'],
    shows: [
      {
        text: 'En el Hospital Vilardebó, 80 % de las personas internadas dijo en una encuesta que el servicio la ayudó. En las preguntas abiertas de la misma encuesta hubo reclamos fuertes.',
        works: ['spu:2019-satisfaccion-de-los-usuarios-internados-en-hospital'],
      },
      {
        text: 'En el mismo hospital, un investigador siguió de cerca a personas en tratamiento por alcohol. La mayoría no estaba conforme y pedía que la escucharan más.',
        works: ['UY_c636ec8fe2005e4ae4fd3bacb852accd'],
      },
      {
        text: 'En el primer nivel de ASSE, los cuestionarios de 49 personas mostraron una satisfacción alta. Los autores proponen usarla como señal de calidad.',
        works: ['UY_eeae974c07e716bbc2c4225ed4e103ce'],
      },
    ],
    so: [
      'Un puntaje alto y un reclamo fuerte pueden salir de la misma encuesta. Por eso la satisfacción medida sólo con opciones para marcar no alcanza para decir que un servicio es bueno.',
      'Lo que aparece cuando se deja hablar es concreto: más información sobre el tratamiento, más escucha, y planes que tienen que ver con la vida y no con la enfermedad.',
    ],
    limits: [
      'Una policlínica y una internación son muy distintas. La satisfacción alta en ASSE puede ser real.',
      'Las personas con problemas de alcohol pueden vivir la internación de otra manera que el resto.',
      'Ninguno comparó las dos formas de preguntar con ese objetivo.',
    ],
    use: 'A quien evalúa un servicio, para agregar una pregunta abierta y publicar también lo que contesta la gente. A quien fue atendido, para saber que un reclamo es información útil.',
  },
  {
    id: 'agotamiento-en-el-trabajo',
    title: 'Un burnout «bajo» puede esconder a mucha gente agotada',
    themes: ['trabajo'],
    shows: [
      {
        text: 'Entre docentes de carreras de la salud, 1,4 % tenía el síndrome completo y 45 %, cansancio emocional alto.',
        works: ['UY_8edb991aedec8e8d83d98a977e19e46a'],
      },
      {
        text: 'Entre trabajadores de la salud de Sanidad Militar, 6 % tenía el síndrome completo y 38 %, cansancio emocional alto.',
        works: ['openalex:W4389402082'],
      },
      {
        text: 'Entre personal de enfermería de quirófano, 1,8 % tenía el síndrome completo y 15,8 %, agotamiento emocional alto.',
        works: ['UY_982c2bafc26a9ad4de2a80c8c4cf3a51'],
      },
      {
        text: 'Entre docentes de secundaria, 4,2 % tenía niveles altos de burnout y 42 %, valores altos en al menos una de sus partes.',
        works: ['openalex:W2175103558'],
      },
    ],
    so: [
      'En los tres primeros grupos, por cada persona con el síndrome completo hay varias con un cansancio emocional alto. En secundaria pasa algo parecido con cualquiera de sus partes. La cifra que se publica depende sobre todo de cuál de las dos cosas se cuenta.',
      'Por eso no sirve ordenar oficios por su porcentaje de burnout si cada estudio usó un criterio distinto. Y un porcentaje bajo no alcanza para decir que un equipo está bien.',
    ],
    limits: [
      'Una definición que pide tres condiciones siempre da menos casos que una que pide una. Lo que informa es el tamaño de la diferencia.',
      'Contestó quien quiso: en el primer grupo, 145 de 820 docentes.',
      'Los puntos de corte pueden cambiar de un estudio a otro. En secundaria, la cifra amplia cuenta cualquiera de las partes y no sólo el agotamiento.',
    ],
    use: 'A quien cuida la salud de un equipo, para mirar el agotamiento por separado y actuar antes. A quien lee una noticia sobre burnout, para preguntar qué se contó.',
  },
  {
    id: 'intentos-y-muertes',
    title: 'El registro de intentos y las muertes por suicidio señalan a personas distintas',
    themes: ['suicidio'],
    shows: [
      {
        text: 'En el primer año del registro nacional de intentos, 71,6 % de los casos fue de mujeres y casi la mitad, de personas de 15 a 29 años.',
        works: ['openalex:W4408343797'],
      },
      {
        text: 'Entre personas de 65 años o más, la muerte por suicidio fue mayor en hombres. De 2002 a 2019 bajó en Argentina, Chile, España y Portugal, pero no en Uruguay.',
        works: ['pubmed:40239422'],
      },
      {
        text: 'Otra comparación, con ocho países y datos de 2005 a 2015, también encontró en Uruguay y en Cuba los niveles más altos en hombres mayores.',
        works: ['openalex:W3132168443'],
      },
      {
        text: 'A las personas mayores entrevistadas en una institución de Montevideo les costaba hablar de lo que habían vivido. Apareció vergüenza, ligada también a la vejez.',
        works: ['pubmed:26060947'],
      },
    ],
    so: [
      'El registro de intentos es muy útil, pero muestra sobre todo a mujeres y a jóvenes. Un plan que se guíe sólo por él puede dejar en segundo plano a los hombres mayores.',
      'La dificultad para hablar en la vejez agrega una pregunta que ninguno responde: si en ese grupo se detecta menos de lo que pasa.',
    ],
    limits: [
      'Que haya más intentos en mujeres y más muertes en hombres pasa en muchos países. Lo propio de Uruguay en estos datos es que en los mayores no bajó.',
      'Los años no coinciden: las muertes llegan a 2019 y el registro empezó en 2022.',
      'El trabajo con personas mayores es de una sola institución y no mide cuántos casos quedan sin detectar.',
    ],
    use: 'A quien diseña la prevención, para mirar las dos fuentes juntas. A quien tiene cerca a un hombre mayor que está solo o muy triste, para preguntarle cómo está y acompañarlo a pedir ayuda.',
    gap: 'suicidio-varones-y-mayores',
  },
  {
    id: 'duelo-por-suicidio',
    title: 'En el duelo por suicidio, la vergüenza puede alejar justo del apoyo que hace falta',
    themes: ['suicidio', 'trauma'],
    shows: [
      {
        text: 'En treinta entrevistas a personas en duelo por distintas muertes apareció la necesidad de hablar de lo que pasó y de compartir la pena.',
        works: ['UY_63edbbc1a82a2c6c3ed7ccffcf6ce6a2'],
      },
      {
        text: 'Después de un suicidio, la vergüenza se relaciona con el miedo al juicio de los demás, sobre todo al principio. Lo que hacen los demás puede aliviar o aumentar el sufrimiento.',
        works: ['openalex:W7252802039'],
      },
      {
        text: 'Estas personas buscan apoyos de muchos tipos para volver a estar con otros después de aislarse.',
        works: ['UY_af85ca46719ebefc08307a8ee40c15b0'],
      },
      {
        text: 'En seis madres, los vínculos nuevos con grupos de la comunidad fortalecieron la capacidad de sobreponerse.',
        works: ['UY_ca2ddd7e99dbbdc4739ea418337c071f'],
      },
    ],
    so: [
      'Leídos juntos, sugieren que la dificultad propia de este duelo está en llegar al apoyo. Compartir la pena es una forma de sobrellevarla, y el miedo al juicio puede empujar a callar cuando más falta hace.',
      'También dicen que el entorno pesa: la reacción de los demás puede cambiar cómo se vive. No encontramos un trabajo que mida el efecto de los grupos de apoyo en Uruguay.',
    ],
    limits: [
      'Son entrevistas: muestran cómo se vive y no cuántas personas lo viven así.',
      'Dos de los cuatro trabajos son de los mismos autores y pueden compartir entrevistas.',
      'Quien acepta una entrevista puede ser quien ya logra hablar.',
    ],
    use: 'A quien perdió a alguien, para saber que otras personas también contaron vergüenza y que se puede pedir compañía. A quien está cerca, para acercarse temprano y sin juzgar.',
  },
  {
    id: 'medir-lo-comunitario',
    title: 'La atención comunitaria se describe mucho y se mide poco',
    themes: ['servicios', 'consumo'],
    shows: [
      {
        text: 'Los tratamientos comunitarios por consumo de drogas crecieron entre 2005 y 2019, según una revisión de documentos.',
        works: ['UY_614f275e167a65e9601e0e1242f22685'],
      },
      {
        text: 'El programa Aleros se apoya en vínculos de confianza y en acompañantes que pasaron por lo mismo. Tiene dificultades para medir su impacto.',
        works: ['openalex:W7124470093'],
      },
      {
        text: 'De la Casa Comunitaria del barrio Colón y de una policlínica de Barros Blancos hay relatos de sus equipos sobre cómo trabajan y qué aprendieron.',
        works: ['openalex:W4414220620', 'openalex:W4390555523'],
      },
      {
        text: 'Medir se puede: un centro de día evaluó a 108 personas que pasaron por él en un período de 10 años. Los síntomas y el funcionamiento mejoraron poco, y la calidad de vida no cambió.',
        works: ['spu:2014-evaluacion-de-resultados-de-un-programa-de-rehabilitacion'],
      },
    ],
    so: [
      'La ley pide pasar de los hospitales psiquiátricos a la atención en la comunidad. De las experiencias comunitarias que encontramos se sabe cómo trabajan, pero ninguna informa cómo están después las personas que participan.',
      'Eso no quiere decir que no sirvan. Quiere decir que hoy no se puede mostrar cuáles conviene repetir en otros lugares, ni qué cambiarles.',
    ],
    limits: [
      'Puede haber evaluaciones internas o publicadas que no encontramos.',
      'Lo que buscan estos lugares, como participar o tener un grupo, no siempre se ve en una escala de síntomas.',
      'El centro de día tampoco tuvo un grupo de comparación, según su resumen.',
    ],
    use: 'A quien financia o coordina uno de estos lugares, para acordar con quienes participan dos o tres cosas para medir desde el primer día.',
    gap: 'alcohol',
  },
  {
    id: 'internaciones-sin-notificar',
    title: 'Las notificaciones no alcanzan para saber cuántas internaciones involuntarias hay',
    themes: ['servicios'],
    shows: [
      {
        text: 'La Institución Nacional de Derechos Humanos recibió 194 formularios en tres años. En gran parte del país no hubo ninguno.',
        works: ['openalex:W7152991294'],
      },
      {
        text: 'La comisión que controla la ley informó 224 hospitalizaciones notificadas en sólo cinco meses de 2022: 220 de Montevideo y 4 del interior.',
        works: ['spu:2024-puntos-criticos-en-la-implementacion-de-la-ley-19529-la'],
      },
      {
        text: 'Entre 2023 y 2024 se hicieron dos talleres en el norte para que los equipos notifiquen, porque el registro era débil. Los objetivos se cumplieron en parte.',
        works: ['openalex:W7225289983'],
      },
    ],
    so: [
      'La ley pide avisar a los dos organismos, y sus cuentas no se parecen: uno recibió en cinco meses más avisos que el otro en tres años. Con cualquiera de las dos, el número de internaciones queda sin saberse.',
      'Las 4 notificaciones del interior no muestran que allí se interne poco contra la voluntad. Muestran que casi nadie avisó.',
    ],
    limits: [
      'Los períodos no son los mismos: la diferencia puede venir, en parte, de que los avisos aumentaron con los años.',
      'No toda internación se tiene que notificar. La obligación es para las involuntarias, las judiciales y las voluntarias de más de 45 días.',
      'Después de estos trabajos las notificaciones crecieron. El dato más nuevo que encontramos está en la página de lo que falta.',
    ],
    use: 'A quien controla la ley, para publicar una sola cuenta por departamento y por prestador, que diga también quién no avisó. A quien fue internado contra su voluntad, para saber que ese aviso es obligatorio.',
    gap: 'internacion-involuntaria',
  },
  {
    id: 'benzodiacepinas',
    title: 'Las benzodiacepinas se repiten en policlínicas, internaciones y mutualistas, y no encontramos quién probó cómo dejarlas',
    themes: ['medicacion', 'psicosis'],
    shows: [
      {
        text: 'En la policlínica del Vilardebó, 87 % de las personas atendidas entre 2009 y 2010 retiró al menos una benzodiacepina. El 47 % siguió con las mismas todo el período.',
        works: ['spu:2012-estudio-de-consumo-de-benzodiacepinas-en-la-policlinica'],
      },
      {
        text: 'De un grupo con esquizofrenia de esa policlínica, 398 personas seguían en tratamiento diez años después, en 2016. Mantenían una benzodiacepina 184.',
        works: ['spu:2021-estudio-de-utilizacion-de-psicofarmacos-en-usuarios-de-la'],
      },
      {
        text: 'En 2022, 85,1 % de quienes salieron de una internación en ese hospital tenía indicada una benzodiacepina.',
        works: ['spu:2024-prescripcion-de-psicofarmacos-al-egreso-hospitalario-durante'],
      },
      {
        text: 'Fuera del hospital también aparecen. En 2019, entre los psicofármacos que pueden ser inapropiados para personas de 65 años o más, fueron los más entregados en dos prestadores privados de Montevideo. En la red de ASSE del área metropolitana, el primero de esa lista fue el clonazepam, que es una de ellas.',
        works: ['UY_c72488982752cf3bcc50adcc9aa02dda', 'openalex:W4390353479'],
      },
    ],
    so: [
      'Cada trabajo mira un lugar, un año o un grupo. Juntos muestran que el uso no es de un solo hospital ni de un momento: aparece en lo público y en lo privado, al salir de una internación, en la vejez y en tratamientos de años.',
      'Los autores que siguieron a las personas con esquizofrenia piden revisar el uso prolongado. No encontramos un trabajo que cuente qué pasó cuando se intentó reducir las benzodiacepinas.',
    ],
    limits: [
      'Retirar un medicamento, tenerlo indicado al salir de una internación y contar dosis entregadas son medidas distintas. No es una serie.',
      'Los tres trabajos del Vilardebó son de un mismo equipo, y quienes van a ese hospital suelen tener cuadros más difíciles.',
      'Lo que entrega una farmacia no siempre es lo que la persona toma.',
      'Los resúmenes no dicen por cuánto tiempo se indicó al salir de la internación.',
    ],
    use: 'A quien toma una benzodiacepina hace años, para preguntar en la próxima consulta si la sigue necesitando. No la dejes por tu cuenta: hay que bajarla de a poco y con quien te la receta.',
    gap: 'psicofarmacos',
  },
  {
    id: 'ninos-con-psicofarmacos',
    title: 'Los antipsicóticos crecieron en la niñez y la adolescencia, y los controles no siempre acompañan',
    themes: ['medicacion', 'neurodesarrollo'],
    shows: [
      {
        text: 'Entre 2018 y 2022, el uso de antipsicóticos de 1 a 19 años creció en ocho centros de salud de Montevideo. Fue mayor en los prestadores de nivel socioeconómico bajo.',
        works: ['UY_6c934651a068b46d00e4b924b31bca7f'],
      },
      {
        text: 'Entre los niños internados en el Pereira Rossell que usaban psicofármacos, tomaban más de uno 21 de 46 en 2014 y 47 % en 2023. Los autores del segundo trabajo concluyen que esa combinación aumentó, y que el control no es el correcto.',
        works: ['UY_88e3d91a8406567a4c2be5d81793c44b', 'openalex:W4411724354'],
      },
      {
        text: 'En 2022, más de la mitad de 53 niños y adolescentes internados con antipsicóticos tenía alguna alteración metabólica, como el peso o las grasas en la sangre.',
        works: ['openalex:W4416142350'],
      },
      {
        text: 'En centros de protección para adolescentes de Montevideo, 46,6 % tenía psicofármacos recetados.',
        works: ['UY_333db3a94985fd049370e795bc81188f'],
      },
    ],
    so: [
      'El aumento se vio en las farmacias, y los problemas de control, en la internación. Leídos juntos, sugieren que los controles del peso y de la sangre importan cada vez más, y que donde se miró no siempre se hacían bien.',
      'También sugieren que el lugar pesa. Los antipsicóticos se usan más en los prestadores de nivel más bajo, y en los centros de protección casi la mitad tenía recetado algún psicofármaco. No encontramos un trabajo que siga a estos niños para saber cómo les va con los años.',
    ],
    limits: [
      'El aumento se midió en dosis entregadas y no en personas: puede haber más niños que toman, o dosis más altas.',
      'Más uso no quiere decir mal uso: puede haber más niños que llegan a tratarse.',
      'Con los dos porcentajes del Pereira Rossell no se ve el aumento que concluyen sus autores. Son pocos niños, en salas y edades distintas, y el resumen no explica con qué compararon.',
      'Los niños internados y los que viven en un centro de protección suelen tener situaciones más difíciles. No valen para todos los que toman medicación.',
      'Que un niño tome más de un medicamento puede ser lo indicado para él.',
    ],
    use: 'A la familia y a quien cuida, para preguntar para qué es cada medicamento, qué controles hacen falta y cuándo se revisa. Ningún medicamento se suspende sin hablar con quien lo indicó.',
  },
  {
    id: 'alcohol-en-el-embarazo',
    title: 'Lo que se declara sobre el alcohol en el embarazo cambia mucho, y lo que miden los análisis casi nada',
    themes: ['consumo', 'perinatal'],
    shows: [
      {
        text: 'En un estudio de 900 nacimientos en Montevideo, publicado en 2007, 36,8 % de las mujeres declaró alcohol en el embarazo. El análisis lo encontró en 43,5 %.',
        works: ['openalex:W279986018'],
      },
      {
        text: 'En el Pereira Rossell, entre 2010 y 2011, lo declaró 33,75 % y el análisis dio 49,78 %.',
        works: ['UY_047610fb9080a102cad996263308806f'],
      },
      {
        text: 'En otras 611 mujeres, 6 % declaró alcohol en el último tercio del embarazo. El análisis de sangre dio positivo en 45,8 %.',
        works: ['pubmed:32441809'],
      },
      {
        text: 'Sólo con preguntas, el alcohol declarado en el Pereira Rossell pasó de 23,82 % en 2013 a 35,3 % en 2016.',
        works: ['UY_82bc71ddc7da8a1ff7b247441a4bff11'],
      },
    ],
    so: [
      'Con análisis, las tres muestras dan entre 43,5 % y 49,78 %. Con preguntas, las cifras van de 6 % a 36,8 %. Lo que más se mueve es lo que se cuenta.',
      'Por eso, la suba entre 2013 y 2016 no alcanza para decir que se tomó más. Puede ser que más mujeres se hayan animado a decirlo, o que el valor raro sea el de 2013.',
    ],
    limits: [
      'Los análisis no son iguales: miran momentos distintos del embarazo y usan otros puntos de corte. El parecido puede ser casualidad.',
      'El 6 % es sólo del último tercio, y las otras cifras son de todo el embarazo.',
      'Sin un análisis en 2013 y 2016, un aumento real sigue siendo posible.',
      'Un resultado positivo no dice cuánto ni cuántas veces.',
    ],
    use: 'A los equipos de salud, para preguntar sin juzgar, porque el miedo puede hacer callar. A quien lee estas cifras, para fijarse si salen de una pregunta o de un análisis. Si estás embarazada y te cuesta no tomar, contalo en el control: se puede pedir ayuda.',
    gap: 'perinatal',
  },
  {
    id: 'cannabis-adolescentes',
    title: 'Las dos evaluaciones de la ley del cannabis en adolescentes dependen de compararse con Chile',
    themes: ['consumo'],
    shows: [
      {
        text: 'Entre 2001 y 2016, el uso de marihuana en estudiantes creció en Argentina, en Chile y en Uruguay.',
        works: ['pubmed:31207452'],
      },
      {
        text: 'Una evaluación comparó a Uruguay con 15 regiones de Chile. No encontró que la ley cambiara el consumo adolescente.',
        works: ['pubmed:32388170'],
      },
      {
        text: 'Otra, con encuestas de los dos países de 2007 a 2018, tampoco encontró un aumento general.',
        works: ['pubmed:35491741'],
      },
      {
        text: 'Un comentario discute esa comparación: en Chile el consumo adolescente pasó de 14,9 % en 2009 a 33,4 % en 2015, y allí también se debatía legalizar.',
        works: ['openalex:W4295328927'],
      },
    ],
    so: [
      'El consumo adolescente subía desde antes de la ley y también en países que no legalizaron. Eso no permite culpar a la ley por la suba.',
      'Tampoco permite presentarla como un éxito probado. Las dos evaluaciones miden a Uruguay contra el país donde el consumo creció mucho. Si Chile no sirve para comparar, la conclusión queda sin apoyo.',
    ],
    limits: [
      'Las dos evaluaciones comparten autores: no son del todo independientes.',
      'Las dos llegan a 2018. La venta en farmacias empezó en 2017, así que casi no la miden.',
      'Que la comparación sea discutida no quiere decir que esté mal. Puede haber respuestas de los autores que no leímos.',
    ],
    use: 'A quien discute la ley, a favor o en contra, para no decir más de lo que estos trabajos muestran. Y para pedir una evaluación con datos posteriores a 2018 y con más de un país para comparar.',
  },
  {
    id: 'locura-y-pobreza',
    title: 'En la historia uruguaya, la internación por locura también fue una respuesta a la pobreza',
    themes: ['historia', 'servicios'],
    shows: [
      {
        text: 'En la época colonial, las personas con una enfermedad mental vagaban y pedían limosna, y podían ir presas. El primer asilo se creó en 1860.',
        works: ['pubmed:27010442'],
      },
      {
        text: 'Muchas personas entraron a la Colonia Etchepare, abierta en 1912, por falta de recursos, por ser consideradas vagabundas o porque la familia decía no poder cuidarlas.',
        works: ['spu:2013-cien-anos-de-la-colonia-etchepare'],
      },
      {
        text: 'En los años treinta, la mendicidad, la vagancia y la locura se asociaron con el delito y pasaron a vigilarse.',
        works: ['openalex:W2992697182'],
      },
      {
        text: 'Entre 1985 y 2017, el movimiento contra los manicomios mostró cómo trata el Estado a quienes viven a la vez la locura y la pobreza.',
        works: ['UY_89ce863c2ce32678fc60747600d364c2'],
      },
    ],
    so: [
      'Cada trabajo cuenta su época. Juntos muestran que la respuesta a la locura y la respuesta a la pobreza se mezclaron una y otra vez, con nombres distintos.',
      'Por eso, las cifras viejas de internación no sirven solas para saber cuánta enfermedad mental había. Y cerrar los asilos es también un asunto de vivienda, ingresos y cuidados.',
    ],
    limits: [
      'Ninguno cuenta cuántas personas entraron por pobreza.',
      'Son cuatro momentos con fuentes distintas y no una serie continua.',
      'Las palabras «locura» y «vagancia» no quisieron decir siempre lo mismo.',
    ],
    use: 'A quien planifica el cierre de los asilos, para preguntar de cada persona qué necesita para vivir afuera además del tratamiento. Y a quien estudia historia, para leer con cuidado los números de esos años.',
    gap: 'egreso-asilos',
  },
];
