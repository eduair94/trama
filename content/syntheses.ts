import type { ThemeKey } from './research-vocabulary';

/*
 * What several works made in Uruguay say when they are read together, written after reading the page of each one on
 * `SYNTHESES_CHECKED_ON` or `checkedOn`, with its
 * whole document when it is open and its abstract when it is not. `shows` is what they found, each sentence with the works
 * that say it: a figure there must be in one of them (`tests/syntheses.test.ts`). `so` is ours: what nobody of them says alone. It is never a cause,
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
  /** The day its works were read, when it is not `SYNTHESES_CHECKED_ON`. */
  checkedOn?: string;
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
        text: 'En cuidados paliativos pediátricos, casi dos de cada tres cuidadores tenían señales de ansiedad, y 44,3 %, de depresión.',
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
        text: 'Entre 106 personas que cuidaban a alguien con autismo, 68,9 % tenía un estrés alto. A más estrés, más síntomas de depresión.',
        works: ['openalex:W4389625159'],
      },
      {
        text: 'Un programa a domicilio trabajó durante 3 meses con la persona con demencia y su familiar a la vez. La sobrecarga de quien cuidaba bajó de 44,43 puntos a 33,79, y siguió más baja en el control que se hizo después. Empezaron 22 parejas y se analizaron 14.',
        works: ['openalex:W4382796812'],
      },
    ],
    so: [
      'El malestar de quien cuida aparece con niños, con personas mayores y también cuando quien cuida es adolescente. Eso sugiere que acompaña a la tarea de cuidar, sea cual sea la enfermedad.',
      'De la ayuda sabemos mucho menos. El programa a domicilio es alentador, pero midió sólo a sus participantes. No encontramos un trabajo uruguayo que pruebe un apoyo para cuidadores con un grupo de comparación.',
    ],
    limits: [
      'En el trabajo de cuidados paliativos, el resumen dice 64,9 % de ansiedad y su tabla, 62,9 % (44 de 70). La diferencia no cambia lo que muestra.',
      'Una prueba rápida positiva es una señal y no un diagnóstico. Sobrecarga, agotamiento, ansiedad y depresión son cosas distintas.',
      'Son grupos chicos de servicios concretos. Quienes cuidan sin contacto con un servicio pueden estar mejor o peor.',
      'En el programa a domicilio, las parejas que no llegaron al final pueden haber estado peor. Y sin comparar no se sabe qué parte de la mejora se debe al programa.',
    ],
    use: 'A los servicios que atienden a un niño, a una persona mayor o a alguien con una enfermedad larga. Conviene preguntarle también a quien cuida cómo está. Y a quien cuida, para saber que lo que le pasa les pasa a muchos.',
  },
  {
    id: 'demora-diagnostico',
    title: 'La familia nota algo mucho antes de que alguien le ponga nombre',
    themes: ['neurodesarrollo', 'demencias', 'servicios'],
    shows: [
      {
        text: 'En seis países de América Latina y el Caribe, quienes cuidaban a un niño autista se preocuparon, en promedio, a los 22 meses. El diagnóstico llegó cerca de los 46.',
        works: ['pubmed:36602228'],
      },
      {
        text: 'En los 321 casos de Uruguay de esa encuesta, el diagnóstico llegó, en promedio, a los 43,1 meses.',
        works: ['pubmed:36602228'],
      },
      {
        text: 'En 55 familias de Uruguay, los padres notaron las primeras señales de autismo a los 19 meses, en promedio. El diagnóstico llegó a los 39.',
        works: ['UY_e9c00e9befb447cf9f85aea772c9387b'],
      },
      {
        text: 'Familias y especialistas de Uruguay describen un camino de varios pasos, dudas para dar el diagnóstico y pocos profesionales con experiencia. Fuera de la capital es más difícil. Entre 12 madres entrevistadas, pasaron 1,71 años, en promedio, desde que notaron algo hasta el diagnóstico.',
        works: ['pubmed:40528284'],
      },
      {
        text: 'Una encuesta preguntó a 2.942 cuidadores de niños con autismo de seis países, con Uruguay entre ellos. La traba más nombrada para atenderse fue la lista de espera, con 50,2 %.',
        works: ['pubmed:32715766'],
      },
      {
        text: 'El diagnóstico de demencia demoraba 35 meses desde los primeros síntomas. A casi 70 % de las personas no se les informaba.',
        works: ['researchgate:269875483'],
      },
      {
        text: 'En Canelones, la mayoría de los familiares ya sospechaba una dificultad del niño, y valoró mal varios aspectos de cómo le comunicaron el diagnóstico. Algunos profesionales tenían poca o ninguna formación para hacerlo.',
        works: ['openalex:W7167171053'],
      },
    ],
    so: [
      'En las dos puntas de la vida se repite el mismo recorrido: la familia nota algo, pasa más de un año y medio sin respuesta, y la noticia llega mal o no llega.',
      'Que ocurra con dos condiciones tan distintas sugiere que una parte de la demora puede ser del sistema de atención y no de cada diagnóstico. No encontramos un trabajo que mida las dos juntas.',
    ],
    limits: [
      'Las demoras se cuentan desde momentos distintos: la preocupación de quien cuida en un caso, los primeros síntomas en el otro.',
      'Los 22 y los 46 meses, y la lista de espera, son de seis países juntos. De la lista de espera no encontramos el dato de Uruguay por separado.',
      'La encuesta de los seis países fue por internet. Sus autores creen que, en la población general, el diagnóstico podría llegar más tarde.',
      'El dato de demencia es de 2014 y pudo cambiar.',
      'El trabajo de Canelones trata de varios diagnósticos de la infancia y no sólo de autismo. Son 15 entrevistas en una sola escuela especial.',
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
        text: 'En ASSE empezaron 49 personas. A los tres meses casi todas se midieron otra vez: tenían algo menos de síntomas, y su calidad de vida no cambió de manera clara. En una clínica, 17 personas con síntomas obsesivos tuvieron puntajes distintos antes y después.',
        works: ['UY_eeae974c07e716bbc2c4225ed4e103ce', 'openalex:W4401420534'],
      },
      {
        text: 'Cuando se sorteó a veintinueve sobrevivientes de cáncer entre una psicoterapia y un grupo de comparación, quienes la recibieron mejoraron en varias medidas. Frente al otro grupo, dos mejoras fueron claras: más cambios positivos después de lo vivido y menos ansiedad. En el malestar general, la depresión y el estrés postraumático, la diferencia no fue clara.',
        works: ['UY_d8b8323fea49b53aa904c018e5921bdb'],
      },
      {
        text: 'En un programa del Hospital de Clínicas, 86 % de los pacientes dijo, un tiempo después, que obtuvo logros. En 2001, las interrupciones del tratamiento llegaban a 49 %.',
        works: ['openalex:W155824981'],
      },
      {
        text: 'Quienes contaron por qué les sirvió destacan el vínculo con el terapeuta y el apoyo de adultos cercanos. En los dos trabajos, todos habían terminado el tratamiento.',
        works: ['UY_94138a57b1cd4ed0a7b67a7e7fb4cf7c', 'openalex:W3169756580'],
      },
    ],
    so: [
      'El ensayo con sobrevivientes de cáncer muestra por qué importa comparar: hubo cambios con el tiempo que no se distinguieron con claridad de los del otro grupo. En los trabajos que miden sólo antes y después, esa duda queda abierta.',
      'Además, lo que se sabe de por qué ayuda viene de quienes llegaron al final. A quienes la dejaron, que en dos trabajos fueron muchos, no encontramos que alguien les haya preguntado.',
    ],
    limits: [
      'Con 29 personas, el ensayo pudo no ver una diferencia que existe. No encontrarla no quiere decir que la psicoterapia no sirva.',
      'Los problemas, los tratamientos y las escalas son distintos, y no se pueden promediar.',
      'Dejar una psicoterapia no siempre es un fracaso: hay quien se va porque está mejor.',
      'De algunos trabajos leímos sólo el resumen, porque el texto completo no está abierto. Puede tener comparaciones o datos de abandono que no vimos.',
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
        text: 'En el mismo hospital, un investigador entrevistó a cuarenta personas internadas por consumo de alcohol, solo o con otras sustancias. Veintidós estaban disconformes con la atención, y dieciséis pedían que las escucharan más.',
        works: ['spu:2022-abordar-a-la-persona-entre-trayectorias-alcoholicas-y', 'UY_c636ec8fe2005e4ae4fd3bacb852accd'],
      },
      {
        text: 'En el primer nivel de ASSE, casi todas las personas que contestaron un cuestionario a los tres meses estaban satisfechas o muy satisfechas. La tesis propone usarla como una señal de calidad, y aclara que no alcanza para medir la calidad general de un servicio.',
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
        text: 'Entre docentes de secundaria, 4,2 % tenía niveles altos de burnout y 42 %, valores altos en al menos una de sus partes. Casi 30 % indicó agotamiento emocional.',
        works: ['openalex:W2175103558'],
      },
      {
        text: 'Entre psiquiatras y estudiantes de esa especialidad, 7,4 % tenía burnout y 69,4 %, una despersonalización alta, que es tomar distancia del trabajo y de las personas.',
        works: ['spu:2022-bienestar-y-burnout-en-psiquiatras-de-uruguay-estudio'],
      },
      {
        text: 'Una carta sobre otro estudio, en un hospital público de Montevideo, ya lo advertía. El porcentaje de personas con burnout depende del punto de corte que se elija.',
        works: ['UY_71720add6011bbafe9b98cabda3d6328'],
      },
    ],
    so: [
      'En los tres primeros grupos, por cada persona con el síndrome completo hay varias con un cansancio emocional alto. En secundaria se ve la misma distancia. Entre psiquiatras pasa algo parecido con la despersonalización. La cifra que se publica depende sobre todo de cuál de las dos cosas se cuenta.',
      'Por eso no sirve ordenar oficios por su porcentaje de burnout si cada estudio usó un criterio distinto. Y un porcentaje bajo no alcanza para decir que un equipo está bien.',
    ],
    limits: [
      'Una definición que pide tres condiciones siempre da menos casos que una que pide una. Lo que informa es el tamaño de la diferencia.',
      'Contestó quien quiso: en el primer grupo, 145 de 820 docentes, y entre psiquiatras, 121 de 445 personas.',
      'Los puntos de corte pueden cambiar de un estudio a otro. En secundaria, el 42 % cuenta cualquiera de las partes, y la encuesta dejó afuera a docentes con licencia médica.',
    ],
    use: 'A quien cuida la salud de un equipo, para mirar el agotamiento por separado y actuar antes. A quien lee una noticia sobre burnout, para preguntar qué se contó.',
  },
  {
    id: 'intentos-y-muertes',
    title: 'El registro de intentos y las muertes por suicidio señalan a personas distintas',
    themes: ['suicidio'],
    shows: [
      {
        text: 'En el primer año del registro nacional de intentos, 71,6 % de los casos fue de mujeres. Casi la mitad fue de personas de 15 a 29 años.',
        works: ['openalex:W4408343797'],
      },
      {
        text: 'Entre personas de 65 años o más, la muerte por suicidio fue mayor en hombres. De 2002 a 2019 bajó en Argentina, Chile, España y Portugal, pero no en Uruguay.',
        works: ['pubmed:40239422'],
      },
      {
        text: 'Otra comparación tomó sólo hombres de ocho países, de 2005 a 2015. Entre los mayores, los niveles más altos también estuvieron en Uruguay y en Cuba.',
        works: ['openalex:W3132168443'],
      },
      {
        text: 'En una institución pública de Montevideo entrevistaron a dos mujeres y dos hombres mayores. Les costaba hablar de lo que habían vivido, y la vergüenza apareció en todos los casos.',
        works: ['pubmed:26060947'],
      },
    ],
    so: [
      'El registro de intentos es muy útil, pero muestra sobre todo a mujeres y a jóvenes. Un plan que se guíe sólo por él puede dejar en segundo plano a los hombres mayores.',
      'La dificultad para hablar en la vejez agrega una pregunta que ninguno responde: si en ese grupo se detecta menos de lo que pasa.',
    ],
    limits: [
      'Que haya más intentos en mujeres y más muertes en hombres pasa en muchos países. Que no baje entre los mayores tampoco es sólo de Uruguay: en Cuba aumentó entre los hombres de 60 a 74 años.',
      'Los años no coinciden: las muertes llegan a 2019 y el registro empezó en 2022.',
      'El trabajo con personas mayores tiene cuatro entrevistas de una sola institución y no mide cuántos casos quedan sin detectar.',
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
        text: 'Después de un suicidio, la vergüenza se relaciona con el miedo al juicio de los demás, sobre todo al principio. Es frecuente que las personas suavicen o callen lo que pasó. Lo que hacen los demás puede aliviar o aumentar el sufrimiento.',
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
      'Dos de los cuatro trabajos son de los mismos autores y, por lo que describen, parten de las mismas diecinueve personas: cuentan como uno.',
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
        text: 'De la Casa Comunitaria del barrio Colón hay un relato de su equipo sobre cómo trabaja y qué aprendió.',
        works: ['openalex:W4414220620'],
      },
      {
        text: 'Un estudio de una unidad de salud de Barros Blancos entrevistó a 4 profesionales y propuso un modelo de atención. No lo probó en otros lugares.',
        works: ['openalex:W4390555523'],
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
      'El centro de día tampoco tuvo un grupo de comparación, y midió sólo a quienes se quedaron seis meses o más: 39 de los 147 que entraron se fueron antes.',
    ],
    use: 'A quien financia o coordina uno de estos lugares, para acordar con quienes participan dos o tres cosas para medir desde el primer día.',
    gap: 'alcohol',
  },
  {
    id: 'salir-del-hospital',
    title: 'Salir del hospital psiquiátrico no depende sólo de estar mejor',
    themes: ['servicios'],
    shows: [
      {
        text: 'En el Hospital Vilardebó, en 2010, quienes dependían de la decisión de un juzgado llevaban internados 500 días en promedio. La mayoría de ese grupo tenía una causa penal. Entre las personas que salieron ese año, las que dependían del juzgado también habían estado mucho más tiempo que el conjunto.',
        works: ['spu:2011-pacientes-judiciales-en-el-hospital-vilardebo-en-el-ano-2010'],
      },
      {
        text: 'En setiembre de 2018, 63 personas llevaban más de 6 meses en ese hospital. Cuatro meses después seguían 49, y 40 de ellas ya tenían un plan para salir. Algunas personas con alta médica esperaban la respuesta del juzgado.',
        works: ['spu:2020-analisis-de-la-poblacion-ingresada-con-internacion'],
      },
      {
        text: 'Un trabajo miró las internaciones de 45 días o más que se notificaron por formulario. Los motivos más anotados fueron la enfermedad y la demora del alta judicial.',
        works: ['openalex:W7152991294'],
      },
      {
        text: 'En 2018, la mayoría de las personas del Vilardebó que se evaluaron no tenía familia, o la tenía con dificultades para apoyar la salida. Las residencias con apoyo avanzaban muy lento y tenían muy pocas plazas.',
        works: ['spu:2018-atencion-a-la-salud-mental-de-la-poblacion-usuaria-de-la'],
      },
      {
        text: 'En una sala del mismo hospital, en 2023, los días de internación variaron según el lugar adonde fue la persona al salir. Según el diagnóstico no se vio una diferencia clara.',
        works: ['researchgate:377398132'],
      },
    ],
    so: [
      'Los trabajos nombran varias trabas: el juzgado, la familia y la falta de un lugar adonde ir. Juntos sugieren que una parte de los días de internación se decide fuera del tratamiento.',
      'Por eso, atender mejor adentro puede no alcanzar para que las internaciones sean más cortas. También pesan lo que tarda la respuesta del juzgado y las plazas para vivir afuera con apoyo.',
    ],
    limits: [
      'Casi todo es de un solo hospital, y va de 2010 a 2023. Las leyes y los servicios cambiaron en el medio.',
      'La enfermedad también cuenta: fue el motivo más anotado, y algunas personas necesitan cuidados permanentes.',
      'En parte de los formularios nadie anotó el motivo.',
      'El trabajo de 2023 es de una sala y de seis meses. Sus autores avisan que la muestra es chica y que no controlaron otros factores: el lugar adonde va una persona también puede depender de cómo está.',
      'Dos de estos trabajos ya lo habían dicho en parte: uno señaló la espera del juzgado y otro, que cosas ajenas a la atención alargan la internación.',
    ],
    use: 'A quien coordina altas, para anotar de cada persona qué falta para que salga y desde cuándo. A quien decide presupuestos, para mirar juntas las camas, las residencias con apoyo y los plazos judiciales. A la familia, para preguntar qué se está esperando.',
    gap: 'egreso-asilos',
  },
  {
    id: 'internaciones-sin-notificar',
    title: 'Las notificaciones no alcanzan para saber cuántas internaciones involuntarias hay',
    themes: ['servicios'],
    shows: [
      {
        text: 'Las notificaciones que recibió la Institución Nacional de Derechos Humanos bajaron de 323 en 2019 a 147 en 2021. Las que llegaron por formulario vinieron de 6 de los 19 departamentos, todos del sur.',
        works: ['openalex:W7152991294'],
      },
      {
        text: 'La comisión que controla la ley informó 224 internaciones notificadas entre agosto y diciembre de 2022, casi todas de Montevideo.',
        works: ['spu:2024-puntos-criticos-en-la-implementacion-de-la-ley-19529-la'],
      },
      {
        text: 'Entre 2023 y 2024 se hicieron dos talleres con equipos del norte. Los del sector público contaron que en su región había internaciones involuntarias y prolongadas. Un año después, la comisión seguía sin recibir notificaciones de esa zona.',
        works: ['openalex:W7225289983'],
      },
    ],
    so: [
      'La ley pide avisar a los dos organismos, y en esos años a ninguno le llegaban avisos de todo el país. Con cualquiera de las dos cuentas, el número de internaciones queda sin saberse.',
      'En el norte, los equipos dicen que se interna contra la voluntad y a la comisión no le llega ningún aviso. Que un lugar no figure no muestra que allí no pase: muestra que nadie avisó.',
    ],
    limits: [
      'Los períodos y las formas de contar no son los mismos, así que las dos cuentas no se pueden restar ni sumar.',
      'La baja de 2019 a 2021 coincide con la pandemia, y sus autores dicen que pudo influir.',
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
        text: 'De un grupo con esquizofrenia de esa policlínica, 398 personas seguían en tratamiento diez años después, en 2016. Casi la mitad mantenía una benzodiacepina o zolpidem, otro medicamento para dormir.',
        works: ['spu:2021-estudio-de-utilizacion-de-psicofarmacos-en-usuarios-de-la'],
      },
      {
        text: 'Entre abril y setiembre de 2022, 518 personas salieron de una internación en ese hospital. Más de ocho de cada diez tenían indicada una benzodiacepina.',
        works: ['spu:2024-prescripcion-de-psicofarmacos-al-egreso-hospitalario-durante'],
      },
      {
        text: 'Fuera del hospital también aparecen. Un trabajo miró en 2019 los psicofármacos que pueden ser inapropiados para personas de 65 años o más. En dos prestadores privados de Montevideo, los más entregados fueron las benzodiacepinas.',
        works: ['UY_c72488982752cf3bcc50adcc9aa02dda'],
      },
      {
        text: 'Ese año, en la red de ASSE del área metropolitana, el alprazolam fue el que retiraron más personas mayores. Por dosis, el primero fue el clonazepam, contado como se usa acá. Los dos son benzodiacepinas.',
        works: ['openalex:W4390353479'],
      },
      {
        text: 'Un estudio comparó a personas mayores internadas con y sin fractura de cadera. De las 60 sin fractura, 13 tomaban una benzodiacepina, todas desde hacía más de seis semanas.',
        works: ['rmu:214'],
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
      'El trabajo sobre las internaciones no dice por cuánto tiempo se indicó la benzodiacepina al salir.',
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
        text: 'Dos trabajos miraron a los niños internados en el Pereira Rossell que usaban psicofármacos. Tomaban más de uno 21 de los 43 con ese dato en 2014, y 47 % en 2023. Los autores del segundo trabajo concluyen que esa combinación aumentó, y que el control no es el correcto.',
        works: ['UY_88e3d91a8406567a4c2be5d81793c44b', 'openalex:W4411724354'],
      },
      {
        text: 'En 2022, de 53 niños y adolescentes internados con antipsicóticos, sólo 21 tenían análisis de sangre. De esos, 12 tenían alguna alteración en las grasas o el azúcar.',
        works: ['openalex:W4416142350'],
      },
      {
        text: 'En centros de protección para adolescentes de Montevideo, 46,6 % tenía psicofármacos recetados.',
        works: ['UY_333db3a94985fd049370e795bc81188f'],
      },
    ],
    so: [
      'El aumento se vio en las farmacias, y los problemas de control, en la internación. Leídos juntos, sugieren que los controles del peso y de la sangre importan cada vez más. Donde se miró, no siempre se hacían bien.',
      'También sugieren que el lugar pesa. Los antipsicóticos se usan más en los prestadores de nivel más bajo, y en los centros de protección casi la mitad tenía recetado algún psicofármaco. No encontramos un trabajo que siga a estos niños para saber cómo les va con los años.',
    ],
    limits: [
      'El aumento se midió en dosis entregadas y no en personas: puede haber más niños que toman, o dosis más altas.',
      'Más uso no quiere decir mal uso: puede haber más niños que llegan a tratarse.',
      'Con los datos del Pereira Rossell no se ve el aumento que concluyen sus autores. Tomaba algún psicofármaco 7,6 % de los internados en 2014 y cerca de 5,62 % en 2023. La parte que tomaba más de uno es casi igual. Son pocos niños, en salas distintas.',
      'Los análisis de sangre pudieron pedirse más a quien ya preocupaba: esos 12 de 21 no valen para todos los internados.',
      'Los niños internados y los que viven en un centro de protección suelen tener situaciones más difíciles. No valen para todos los que toman medicación.',
      'Que un niño tome más de un medicamento puede ser lo indicado para él.',
    ],
    use: 'A la familia y a quien cuida, para preguntar para qué es cada medicamento, qué controles hacen falta y cuándo se revisa. Ningún medicamento se suspende sin hablar con quien lo indicó.',
  },
  {
    id: 'alcohol-en-el-embarazo',
    title: 'En el embarazo se declara menos alcohol del que encuentran los análisis',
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
        text: 'En otras 611 mujeres, 6 % declaró alcohol en el último tercio del embarazo. El análisis de sangre dio positivo en 45,8 % de ellas y en 86,8 % de sus recién nacidos.',
        works: ['pubmed:32441809'],
      },
      {
        text: 'Sólo con preguntas, el alcohol declarado en el Pereira Rossell pasó de 23,82 % en 2013 a 35,3 % en 2016.',
        works: ['UY_82bc71ddc7da8a1ff7b247441a4bff11'],
      },
    ],
    so: [
      'En los tres trabajos que hicieron las dos cosas, el análisis encontró más que la pregunta. En uno la distancia es chica y en otro es enorme, así que lo declarado no sirve para calcular cuánto falta.',
      'Por eso, la suba entre 2013 y 2016 no alcanza para decir que se tomó más. Puede ser que más mujeres se hayan animado a decirlo, o que el valor raro sea el de 2013.',
    ],
    limits: [
      'Los análisis no son iguales, y no se comparan entre sí. Dos miran la primera materia fecal del recién nacido y uno, la sangre de la madre y del bebé, con otros puntos de corte.',
      'En ese último, los autores no saben por qué los recién nacidos tenían valores más altos que sus madres.',
      'El 6 % es sólo del último tercio. Las otras cifras declaradas son de todo el embarazo, y el análisis de la primera materia fecal muestra sólo la segunda mitad. El 6 % tampoco es firme: en otra parte del mismo trabajo, el total de Uruguay y Brasil es 13,2 %. Aun así, la distancia con el análisis es grande.',
      'El resultado depende del límite que se use: en el Pereira Rossell, con uno más alto, los positivos bajan de 49,78 % a 12,78 %.',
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
    id: 'encuestas-en-liceos',
    title: 'Tres encuestas de salud mental en liceos pueden haber dejado afuera a adolescentes con discapacidad o enfermedad grave',
    themes: ['bienestar'],
    shows: [
      {
        text: 'Una encuesta midió síntomas psicológicos en 483 estudiantes de 12 a 18 años. Sus autores advierten que no pudieron incluir a adolescentes que no estudian.',
        works: ['openalex:W4366082420'],
      },
      {
        text: 'Otra midió bienestar, autolesiones e ideas de suicidio en 282 adolescentes de 14 a 17 años, entre 2020 y 2021. Eran de zonas urbanas y de liceos privados.',
        works: ['openalex:W4412007885'],
      },
      {
        text: 'Una tercera midió bienestar, síntomas psicológicos y consumo de alcohol y marihuana en 325 estudiantes de un solo colegio privado, en 2016.',
        works: ['UY_329c1fa856751eaed47eb441e9cadbe3'],
      },
      {
        text: 'Una tesis estudió a 126 niños y adolescentes con discapacidad, de 2 a 18 años, de un centro de rehabilitación física. De ellos, 45 no iban a un centro educativo. Cuando la discapacidad era severa, contestó sólo quien los cuidaba.',
        works: ['UY_39b2f7080ec5646a61e5652da94b6a88'],
      },
      {
        text: 'Una tesis de 2019 estudió a niños y adolescentes internados con cuidados paliativos. Son cuidados para enfermedades que amenazan o limitan la vida, no sólo para el final. De los 24 que tenían 5 años o más, un 33,3 % no estudiaba y un 54 % no pudo contestar el cuestionario.',
        works: ['UY_aafde1182340e60e27f634ef3e38e5f7'],
      },
    ],
    so: [
      'Los autores de la primera encuesta ya piden incluir a quienes no estudian y a quienes viven en instituciones clínicas. Los de la tercera piden estudiar a adolescentes con problemas de salud previos. Lo que sumamos son datos uruguayos de dos lugares donde buscarlos: un centro de rehabilitación y un hospital.',
      'Leídos juntos, sugieren dos filtros. Uno es el lugar donde se encuesta. El otro puede ser la forma de preguntar: quien no puede contestar un cuestionario podría quedar afuera también en el liceo. Encuestar más liceos, por sí solo, no llegaría a quienes no estudian ni cambiaría la forma de preguntar.',
    ],
    limits: [
      'Es una deducción nuestra. Las encuestas de liceos no informan cuántos participantes tenían una discapacidad o una enfermedad grave, y puede haber algunos.',
      'Los otros datos vienen de un solo centro de rehabilitación y de un solo hospital. No representan a todas las discapacidades ni a todas las enfermedades graves. Los del centro de rehabilitación son de 2012.',
      'De los 126 en rehabilitación, 56 tenían entre 2 y 4 años. No sabemos cuántos de los 45 que no iban a un centro educativo eran adolescentes. Los 24 del hospital también incluyen niños.',
      'Entre los adolescentes de 13 a 18 años en rehabilitación, la mayoría sí pudo contestar: 18 de 22.',
      'Los trabajos de rehabilitación y del hospital miden calidad de vida. En los niños y adolescentes incluyen preguntas sobre el ánimo, pero no evalúan trastornos de salud mental.',
      'En las encuestas también faltan quienes no tenían permiso, no estaban ese día o no completaron las respuestas.',
      'Miramos tres encuestas y ninguna representa a todos los liceos del país. No revisamos la Encuesta Nacional de Adolescencia y Juventud, que podría llegar a algunos de estos adolescentes.',
    ],
    use: 'A quien diseña una encuesta para adolescentes, para sumar centros de rehabilitación y hospitales, y para prever otra forma de preguntar. Hace falta el acuerdo del adolescente y de su familia, y apoyo psicológico disponible. Conviene mostrar aparte lo que contesta quien cuida, porque no es igual a lo que contesta el adolescente. A quien lee esas cifras, para recordar que no aparecer en ellas no quiere decir estar bien.',
    checkedOn: '2026-12-31',
  },
  {
    id: 'desigualdad-segun-quien-responde',
    title:
      'En Montevideo, entre 2006 y 2008, la brecha de salud mental según la situación económica era clara. Estudios más nuevos, con adolescentes de Uruguay, la muestran menos clara',
    themes: ['bienestar'],
    shows: [
      {
        text: 'En 2006, padres o tutores contestaron sobre 513 niños de 6 a 11 años de Montevideo. En las escuelas de contexto desfavorable, 56,1 % tenía puntajes que no indican un problema. En las de contexto favorable, 87,5 %.',
        works: ['spu:2008-caracteristicas-epidemiologicas-de-la-salud-mental-de-los'],
      },
      {
        text: 'Entre 2007 y 2008 se encuestó a mujeres de Montevideo y sus alrededores. Sus hijos de 4 a 16 años tenían puntajes de riesgo mucho más seguido en los hogares más pobres que en los más ricos.',
        works: ['UY_babd2c98ce5104da4f74fddee137e239'],
      },
      {
        text: 'Otro estudio, publicado en 2021, preguntó a 483 estudiantes de 12 a 18 años de Montevideo y otros departamentos sobre sí mismos. Informa que no encontró una relación clara entre el nivel económico y tener puntajes altos, de los que piden atención. En los promedios sí hubo diferencias: en 9 medidas, los de nivel bajo tendieron a puntajes más altos. Sus autores concluyen que un nivel más bajo se asoció con más síntomas.',
        works: ['openalex:W4366082420'],
      },
      {
        text: 'Un estudio midió dos veces a los mismos jóvenes de Uruguay: a los 12 a 15 años, en 2018, y a los 16 a 19, en 2022. Las diferencias de salud mental según el ingreso fueron casi nulas.',
        works: ['openalex:W7214917284'],
      },
      {
        text: 'Otro trabajo miró a estudiantes uruguayos de tercero de educación media, en 2018 y en 2021. Los de mejor situación social y económica mostraron una regulación emocional apenas mayor. Es la capacidad de manejar lo que se siente.',
        works: ['UY_ffcf083342338933d86949ca24c754e3'],
      },
    ],
    so: [
      'Los resultados parecen contradecirse, pero no miran lo mismo. Cambian los años, las preguntas y, en parte, la edad y el lugar. También cambia quién contesta. El estudio de los 483 estudiantes ya advierte que padres y adolescentes suelen contestar distinto.',
      'Por eso, una diferencia chica entre adolescentes no alcanza para decir que la situación económica no importa. Tampoco sabemos cuánto pesan quienes ya no están en el aula, como advierte el estudio de los 483 estudiantes.',
    ],
    limits: [
      'El estudio de los 483 estudiantes no representa al país. Casi dos de cada tres iban a centros privados y sólo 76 eran de nivel alto, así que pudo no ver diferencias que existen.',
      'En ese estudio, la tabla que compara los puntajes altos repite por error en el nivel alto las cifras del nivel bajo. Dedujimos las correctas de otras tablas, y coinciden con lo que informan los autores.',
      'También en ese estudio, las diferencias aparecieron en 12 de 49 medidas. En dos, una de ellas sobre alcohol, los puntajes más altos fueron los del nivel alto.',
      'En 2006 contestaron unas tres de cada cuatro familias, y faltaron más las de escuelas de contexto muy desfavorable.',
      'En lo que leímos, ningún trabajo le preguntó lo mismo al adulto y al adolescente. No sabemos cuánto pesa quién contesta y cuánto pesa la edad.',
      'La encuesta de 2007 y 2008 da resultados por edad y por riqueza, pero en lo que leímos no los cruza. La brecha podría ser distinta a los 5 y a los 15 años.',
      'De los dos últimos leímos sólo el resumen, que no aclara del todo quién contestó. El último mide una capacidad y no síntomas. En el que midió dos veces, algunos jóvenes no siguieron hasta 2022.',
      'Cada uno midió la situación económica a su manera. El dato de 2006 compara escuelas según su contexto, no el ingreso de cada familia. Todos muestran cosas que aparecen juntas, y no causas. Los tres primeros usan cuestionarios, que no son un diagnóstico.',
    ],
    use: 'A quien reparte recursos para la adolescencia, para no leer una brecha chica como una brecha cerrada. A quien investiga, para preguntarles a la vez al adulto y al adolescente, y buscar a quienes dejaron el liceo. El estudio de los 483 estudiantes ya lo recomienda.',
    checkedOn: '2026-12-31',
  },
  {
    id: 'depresion-y-enfermedad-fisica',
    title:
      'En cuatro grupos de pacientes de hospitales de Montevideo, algunos datos médicos no mostraron una relación clara con los síntomas de depresión',
    themes: ['depresion-ansiedad'],
    shows: [
      {
        text: 'El primer grupo son 151 pacientes con insuficiencia cardíaca del Hospital de Clínicas. La proporción de sangre que el corazón expulsa en cada latido era parecida en quienes tenían síntomas de depresión más intensos y en el resto.',
        works: ['openalex:W1491861257'],
      },
      {
        text: 'El segundo son 142 personas con diabetes del Hospital Pasteur, encuestadas en 2020. No se encontró una relación clara entre los síntomas de depresión y el control del azúcar en sangre.',
        works: ['openalex:W4361290655'],
      },
      {
        text: 'El tercero son 143 adultos internados en el Hospital de Clínicas en 2024. No se encontró una relación clara entre los días de internación y los síntomas de ansiedad o de depresión.',
        works: ['openalex:W7161994678'],
      },
      {
        text: 'El cuarto son 99 pacientes de las policlínicas de medicina interna del Hospital de Clínicas, encuestados en 2009. Tampoco se encontró una relación clara entre los síntomas de depresión y el tiempo que llevaban enfermos.',
        works: ['spu:2014-frecuencia-de-depresion-en-los-pacientes-que-consultan-en'],
      },
    ],
    so: [
      'En cada grupo hubo al menos un dato médico en el que no se encontró una relación clara con la depresión. Cada trabajo lo cuenta para sus pacientes. Puestos uno al lado del otro, sugieren que mirar esos datos no reemplaza preguntar por el ánimo.',
      'En dos de los cuatro grupos, otros datos médicos sí se asociaron: el de diabetes y el de internados. Casi ningún dato se midió en todos. El tiempo de enfermedad se midió en dos, con resultados distintos: se asoció en el de diabetes y no en el de medicina interna.',
    ],
    limits: [
      'Son grupos chicos de dos hospitales y no representan a todos los pacientes. Cada trabajo usó otro cuestionario, u otro puntaje para decidir quién tiene síntomas importantes. Sus resultados no se pueden comparar directamente. No encontrar una relación no prueba que no exista.',
      'En diabetes, el tiempo de enfermedad sí se asoció. Tuvo síntomas 24 % de quienes llevaban menos de 5 años y más de 40 % del resto. En la diabetes tipo 1, mirada aparte, no se confirmó.',
      'También en diabetes, tuvo síntomas 48,9 % de quienes tenían complicaciones crónicas y 30,5 % de quienes no. La diferencia no se confirmó al mirar cada tipo de diabetes por separado.',
      'Según los autores del trabajo de diabetes, la mayoría de los estudios publicados sí encuentra relación con el control del azúcar.',
      'En los internados, los autores informan una asociación entre la depresión y una enfermedad pulmonar crónica, la EPOC. El texto y la tabla del trabajo no coinciden: en la tabla aparecen otras enfermedades asociadas, y no la EPOC. También citan estudios previos del hospital que vincularon la depresión con internaciones largas.',
      'En medicina interna, los síntomas fueron más frecuentes cuanto más grave creía cada persona que era su enfermedad: de 0 % a 43,8 %. Los autores aclaran que esa diferencia puede deberse al azar.',
      'En el grupo del corazón, todos tenían el corazón débil al entrar al programa de seguimiento. No se comparó con personas de corazón sano. Los autores citan estudios donde la depresión se asocia a más internaciones y muertes en estos pacientes.',
      'Los cuestionarios miden síntomas y no confirman un diagnóstico.',
    ],
    use: 'A quien tiene una enfermedad larga, para contar en la consulta cómo está de ánimo, sin esperar a que se lo pregunten. A un equipo, para preguntarles a todos y tener previsto a quién derivar. Tres de los trabajos ya recomiendan evaluar el ánimo de estos pacientes.',
    checkedOn: '2026-12-31',
  },
  {
    id: 'horas-y-descanso',
    title:
      'Cinco trabajos asociaron el malestar con distintas partes del horario: las horas, el descanso al año, la noche y los días que cambian',
    themes: ['trabajo'],
    shows: [
      {
        text: 'Entre residentes de anestesia de Uruguay, en 2013, descansar menos de 15 días al año se asoció con más burnout. Es el desgaste por el trabajo. Las horas semanales no mostraron una relación clara. Contestaron 58 de 89.',
        works: ['UY_a14038c57f41cf8d58b6820540329697'],
      },
      {
        text: 'Un cuestionario preguntó a 141 conductores de ómnibus y camiones de Uruguay cómo perciben su salud mental. Manejar de noche y tener horarios irregulares se asociaron con peores resultados. Las horas por día y los kilómetros no mostraron una relación clara.',
        works: ['openalex:W4414946378'],
      },
      {
        text: 'En 12 centros de cuidados intensivos de Uruguay, los enfermeros que trabajaban en días fijos tenían menos burnout.',
        works: ['openalex:W2042943409'],
      },
      {
        text: 'Se encuestó a 1.292 psiquiatras de América Latina entre 2005 y 2006. Más semanas de vacaciones se asociaron con menos insatisfacción con la tarea. Las jornadas más largas se asociaron con más insatisfacción.',
        works: ['pubmed:19267266'],
      },
      {
        text: 'En una encuesta de 2023 a médicos del Uruguay, trabajar más horas por semana se asoció con más burnout.',
        works: ['UY_ea4fe55ceed2483854de69591ad4b480'],
      },
    ],
    so: [
      'En las dos encuestas más grandes, trabajar más horas se asoció con más burnout en una y con más insatisfacción en la otra. En la de psiquiatras también contaron las vacaciones. En trabajos más chicos aparece el descanso al año, en residentes, y los días fijos, en enfermería. En conductores aparecen la noche y los horarios irregulares.',
      'Que importa cómo se reparten las horas no es una idea nueva. El trabajo de conductores ya lo señala para el transporte, y el de 2023 lo recomienda para los médicos. El de residentes ya destaca el descanso al año. Lo que hacemos es poner juntos cinco trabajos que miraron partes distintas del horario. No prueban una misma idea.',
    ],
    limits: [
      'Los trabajos midieron cosas distintas: burnout, salud mental percibida e insatisfacción con la tarea. No se pueden sumar como si fueran una sola.',
      'De lo que pudimos leer, sólo el trabajo de psiquiatras analizó juntas las horas y las vacaciones. En los demás no sabemos si el descanso, la noche o los días fijos pesan aparte de las horas: quien descansa menos puede ser quien trabaja más.',
      'En los dos grupos donde las horas no mostraron una relación clara contestó poca gente. También es impreciso el dato del descanso en residentes: sólo 10 tenían burnout. Además, casi todos los residentes trabajaban más de 48 horas por semana, así que no se pudo comparar con jornadas más cortas.',
      'La encuesta de 2023 también preguntó por los días libres por semana. Lo que pudimos leer no dice si se asociaron con el burnout. En residentes, el descanso semanal no mostró una relación clara con el burnout completo. Sí se asoció con más agotamiento emocional, que es una de sus partes.',
      'Lo de la noche sale sólo de los conductores, casi todos hombres. Entre los residentes, las guardias de 24 horas no mostraron una relación clara con el burnout, pero 53 de los 58 las hacían.',
      'A la encuesta de 2023 contestó, por voluntad propia, el 7,4 % de los afiliados al Colegio Médico. Puede no representar al resto. En la de psiquiatras contestó cerca de la mitad de la muestra, tomada de sociedades nacionales. En Brasil, México y Argentina contestó menos de un tercio.',
      'De los trabajos de conductores y de cuidados intensivos leímos sólo el resumen. Todos son de un solo momento: no prueban qué causa qué. Tampoco sabemos si pasa igual en otros empleos.',
    ],
    use: 'A quien arma los turnos, para mirar también las noches, los días fijos y las vacaciones, además del tope de horas. A quien trabaja por turnos, para poner en palabras qué parte del horario le pesa.',
    checkedOn: '2026-12-31',
  },
  {
    id: 'violencia-entre-medicos',
    title:
      'En Uruguay, médicos en formación y de cuidados intensivos señalaron muchas veces a superiores, docentes o colegas como origen de la violencia en el trabajo',
    themes: ['trabajo', 'trauma'],
    shows: [
      {
        text: 'En 2024 contestaron una encuesta 454 médicos que se formaban como especialistas. Según el trabajo, la mayoría percibía que la violencia venía de su superior y docente.',
        works: ['UY_9b2a5c053074d8197395fd512bd73c8d'],
      },
      {
        text: 'En talleres de 2023, 127 médicos residentes de hospitales públicos de Montevideo hablaron de su trabajo. Trabajan ahí mientras se forman. Contaron tratos denigrantes de docentes hacia residentes.',
        works: ['openalex:W4417424765'],
      },
      {
        text: 'De 113 médicos de cuidados intensivos de Uruguay que contestaron en 2023, 70,7 % dijo haber sufrido violencia en el trabajo, sobre todo psíquica. El origen que más señalaron fueron los colegas, con 39,9 %.',
        works: ['openalex:W4411374257'],
      },
      {
        text: 'El Colegio Médico del Uruguay lanzó en 2018 un programa gratuito y confidencial, sobre todo para problemas de salud mental de los médicos. Quienes lo describen reflexionan sobre un riesgo: el Colegio también regula la profesión, y el programa podría percibirse como una amenaza.',
        works: ['pubmed:33858666'],
      },
    ],
    so: [
      'Leídos juntos, dejan una pregunta: a quién avisar cuando la persona señalada es un superior, un docente o un colega. No encontramos que estos trabajos la estudien. El de cuidados intensivos nombra dos ámbitos para aplicar mejoras: los servicios de salud en el trabajo y las comisiones de trabajadores y empleadores.',
      'En los talleres se pidió a jefes de residentes y docentes que salieran de la sala, para que se pudiera hablar con libertad. Los dirigieron otros docentes de la Facultad de Medicina. El trabajo no midió si eso cambió lo que se contó.',
    ],
    limits: [
      'También hay violencia de afuera. Entre los médicos de cuidados intensivos, 33,6 % señaló a familiares de pacientes, lo mismo que a superiores. Se podía marcar más de un origen.',
      'Sobre de dónde viene la violencia, la encuesta a médicos en formación coincide con estudios de la región, pero no con otros de Uruguay. En esos, la violencia venía sobre todo de pacientes, familiares y compañeros.',
      'Las encuestas eran voluntarias y no representan a todos los médicos. En la de cuidados intensivos contestaron 113 de 253, y no se preguntó en qué período ocurrió la violencia. Los talleres no miden cuántos la sufrieron, y antes de hablar se mostró parte de un documental sobre residentes.',
      'Los tres trabajos que hablan de violencia estudian las condiciones de trabajo en general y comparten autores. Lo que leímos de la encuesta a médicos en formación no dice cuántos la sufrieron. No son tres miradas del todo independientes.',
      'El trabajo sobre el programa del Colegio no lo presenta como un lugar para denunciar violencia, ni muestra todavía si funciona. Dice que sólo se avisa a las autoridades del Colegio si hay riesgo para la seguridad de los pacientes y del médico.',
    ],
    use: 'A un hospital o una facultad, para pensar en prevenir la violencia y dar apoyo psicológico, como recomienda uno de los trabajos. Un lugar independiente donde avisar es una propuesta nuestra, que estos trabajos no evaluaron. A los médicos que viven violencia en el trabajo, para saber que otros también la contaron y que pueden buscar apoyo.',
    checkedOn: '2026-12-31',
  },
  {
    id: 'apoyo-al-personal-de-salud',
    title:
      'En la pandemia, muchas instituciones privadas de salud dijeron que ofrecieron algún apoyo en salud mental, y muchos trabajadores dijeron que les faltó',
    themes: ['trabajo', 'pandemia'],
    shows: [
      {
        text: 'En 2020, 74 % de las instituciones de salud privadas relevadas en Uruguay informó que había ofrecido algún apoyo en salud mental a sus trabajadores.',
        works: ['spu:2020-atencion-en-salud-mental-y-covid-19-algunas-respuestas'],
      },
      {
        text: 'En Uruguay, 566 trabajadores de la salud contestaron una pregunta abierta sobre su experiencia en la pandemia. Según los autores, muchos dijeron que necesitaban apoyo psicológico y que no lo tuvieron a su alcance.',
        works: ['UY_56c067c3ec9e5d13190295f66601a07c'],
      },
      {
        text: 'Otra parte del mismo estudio, llamado HEROES, encuestó al personal de salud de once países de América, con Uruguay entre ellos. Recibió atención psicológica entre 11 % y 25 % de quienes dijeron necesitarla.',
        works: ['researchgate:357791623'],
      },
    ],
    so: [
      'Que faltó atención ya lo dicen dos de los trabajos. Lo que sumamos es ponerlo al lado de lo que las instituciones informaron.',
      'Que una institución diga que ofreció apoyo no muestra cuántas personas lo usaron. En lo que pudimos leer, ninguno siguió el camino completo: cuántas supieron que existía, cuántas lo pidieron y cuántas lo tuvieron. El trabajo de 2020 ya pedía datos de resultados para la atención en salud mental en general.',
    ],
    limits: [
      'El 74 % sale de 31 de las 43 instituciones privadas y no incluye a las públicas. El trabajo dice que también hubo apoyo en instituciones públicas, pero no da una cifra. «Algún apoyo» va desde una consulta hasta repartir material escrito.',
      'Los trabajos no permiten saber si hablan de las mismas instituciones. Las personas a las que les faltó apoyo pueden trabajar en lugares donde nadie lo ofreció. Además, más de un tercio de quienes contestaron la pregunta abierta no trabajaba sobre todo en el sector privado.',
      'El 74 % es de los primeros meses de la pandemia. Las respuestas del personal parecen posteriores, y el trabajo no dice de qué fecha son.',
      'La pregunta abierta era opcional y pedía contar algo que el formulario no hubiera preguntado. La contestaron 566 de 2.519 encuestados, que pueden no representar a todo el personal. No sabemos cuántas personas nombraron la falta de apoyo.',
      'Los dos trabajos con la voz del personal son del mismo estudio y pueden compartir participantes. Del de once países leímos sólo el resumen. No explica qué muestra el rango de 11 % a 25 %, y no tenemos la cifra de Uruguay.',
    ],
    use: 'A quien dirige una institución de salud, para hacer una encuesta anónima y voluntaria sobre ese apoyo. Puede preguntar cuántas personas lo conocían, lo necesitaron, lo pidieron y lo tuvieron, y decir dónde pedir ayuda. Conviene no publicar cifras de equipos chicos, porque un número puede mostrar quién es. A quien trabaja en salud, para preguntar qué apoyo hay, cómo se pide y quién sabría que lo pidió.',
    checkedOn: '2026-12-31',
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
        text: 'La Colonia Etchepare abrió en 1912. Muchas personas entraron por falta de recursos, por ser consideradas vagabundas o porque la familia decía no poder cuidarlas.',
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
