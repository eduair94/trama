import type { Action } from './types';

export const SERVICES: Action[] = [
  {
    id: 'seguir-tras-un-intento',
    topic: 'suicidio',
    title: 'Organizar un seguimiento activo con un referente estable después de cada intento de suicidio',
    firm: 'probado',
    steps: [
      'Acordar el primer control posterior al alta antes de que la persona se vaya.',
      'Mantener, si es posible, al mismo profesional de la internación. Sumar llamadas periódicas y consultas sin agenda.',
      'Si es adolescente, identificar con ella o con él a un adulto comprometido. Cuidar la confidencialidad.',
      'Si la persona falta, volver a contactarla. Preguntarle por dificultades prácticas, dudas o desconfianza.',
    ],
    why: [
      {
        text: 'Un hospital pediátrico de Montevideo ofreció consultas con el mismo psiquiatra y llamadas trimestrales. De 102 pacientes, 88 % seguía en tratamiento.',
        works: ['openalex:W3196308149'],
      },
      {
        text: 'En un estudio con menores de 15 años internados, 81,2 % de los dados de alta en 2024 accedió a psiquiatra infantil. Sólo 43,7 % accedió a pediatra o médico de familia.',
        works: ['openalex:W7223294521'],
      },
      {
        text: 'Entrevistaron a 16 adolescentes mujeres que terminaron su psicoterapia tras un intento. El vínculo con el terapeuta fue fundamental para seguir en tratamiento.',
        works: ['openalex:W3169756580'],
      },
      {
        text: 'Una policlínica pública siguió a adolescentes con conducta suicida mediante encuentros y llamadas. Hubo faltas frecuentes, cambios de teléfono e interrupciones.',
        works: ['openalex:W7217952036'],
      },
    ],
    limits: [
      'Estos trabajos no compararon el seguimiento con otra forma de atención. No se sabe si evita nuevos intentos.',
      'En el hospital que usó llamadas trimestrales, 12 de 102 pacientes reingresaron por otro intento y hubo una muerte por suicidio.',
      'Las experiencias de seguimiento descritas son con niños y adolescentes. No encontramos en estos trabajos una prueba del conjunto de pasos, ni en personas adultas.',
    ],
  },
  {
    id: 'preguntar-por-suicidio',
    topic: 'suicidio',
    title: 'Preguntar en cada evaluación de riesgo por intentos previos, ideas de suicidio, violencia y pérdidas',
    firm: 'sugerido',
    steps: [
      'Preguntar en privado por ideas de suicidio, intentos previos, violencia, pérdidas y consumo de drogas.',
      'Combinar la entrevista clínica con una escala, que es un cuestionario con puntaje, sobre pensamientos suicidas.',
      'Con adolescentes, escuchar también a sus padres, cuidar la confidencialidad y conversar sobre el miedo a la internación.',
      'Registrar las respuestas de forma completa y acordar el seguimiento o la derivación según un protocolo de riesgo.',
    ],
    why: [
      {
        text: 'En una policlínica de Montevideo, el sistema de salud no había detectado antes muchos episodios de conducta suicida de adolescentes.',
        works: ['openalex:W7217952036'],
      },
      {
        text: 'De 107 adolescentes encuestados en un centro de salud público, 13 habían tenido un intento de suicidio. El intento se asoció con maltrato, abuso sexual y pérdidas.',
        works: ['openalex:W7115935083'],
      },
      {
        text: 'Entre 67 mujeres de un centro de salud, la entrevista y la escala no siempre coincidieron. Con una, otra o ambas, 24 presentaron riesgo.',
        works: ['UY_9a68818092f12f5ebf95a2927a129fd1'],
      },
      {
        text: 'Se entrevistó a 16 adolescentes que terminaron psicoterapia tras un intento de suicidio. Algunas callaban nuevas ideas por miedo a otra internación.',
        works: ['openalex:W3169756580'],
      },
    ],
    limits: [
      'No encontramos, entre estos trabajos, una prueba de que preguntar así reduzca los intentos de suicidio.',
      'La entrevista y la escala pueden marcar riesgo donde no lo hay o no detectarlo.',
      'Varios estudios son pequeños o de un solo centro, y sus resultados no representan a toda la población.',
    ],
  },
  {
    id: 'duelo-por-suicidio',
    topic: 'suicidio',
    title: 'Informar a familias en duelo por suicidio sobre grupos de ayuda mutua y psicoterapia',
    firm: 'sugerido',
    steps: [
      'Entregar a la familia los datos de contacto de grupos de ayuda mutua y de servicios de psicoterapia.',
      'Escuchar sin juzgar, sobre todo al comienzo del duelo.',
      'Incluir a la familia en el apoyo y dar lugar para hablar de la culpa y la vergüenza.',
      'Organizar con familiares y allegados muestras de fotos o talleres para conversar sobre el duelo por suicidio.',
    ],
    why: [
      {
        text: 'En entrevistas en Uruguay, personas que perdieron a alguien por suicidio describieron la psicoterapia como un apoyo fundamental. En los grupos de ayuda mutua recibieron reconocimiento y compartieron el dolor.',
        works: ['UY_af85ca46719ebefc08307a8ee40c15b0'],
      },
      {
        text: 'Un estudio entrevistó a diecinueve familiares y allegados en duelo. Encontró que la culpa puede circular en la familia y dañar la confianza, la comunicación y el apoyo.',
        works: ['openalex:W7252802039'],
      },
      {
        text: 'En un estudio de seis madres que perdieron un hijo por suicidio, los vínculos con grupos de la comunidad fortalecieron su capacidad de sobreponerse.',
        works: ['UY_ca2ddd7e99dbbdc4739ea418337c071f'],
      },
      {
        text: 'Una campaña preparada con familiares y allegados llevó una muestra de fotos a Montevideo y al interior. Sus autores cuentan que promovió el diálogo.',
        works: ['openalex:W7248866015'],
      },
    ],
    limits: [
      'No encontramos entre estos trabajos una prueba de que entregar los contactos mejore el duelo. La campaña de fotos se describió sin grupo de comparación.',
      'La familia puede sostener durante el duelo, pero en otros casos es un lugar de tensión y alejamiento.',
      'Los estudios se basan en entrevistas. En uno, el 90 % de las participantes son mujeres, y falta comparar sus vivencias con las de los hombres.',
    ],
  },
  {
    id: 'benzodiacepinas',
    topic: 'medicacion',
    title: 'Revisar las recetas prolongadas de benzodiacepinas en personas mayores y planificar su retiro',
    firm: 'sugerido',
    steps: [
      'Pedir a farmacia la lista de personas de 65 años o más que retiran benzodiacepinas (calmantes) hace meses.',
      'Empezar por clonazepam y alprazolam. Agregar flunitrazepam si la farmacia lo entrega.',
      'Revisar en la consulta desde cuándo usa cada persona el medicamento, con qué dosis, por qué motivo y quién receta.',
      'Acordar entre medicina, psiquiatría y psicología quién acompaña a cada persona. Explicarle los beneficios y los riesgos de seguir y de retirar el medicamento. El retiro se decide con ella, es gradual y lo controla el médico.',
    ],
    why: [
      {
        text: 'En la red pública metropolitana, clonazepam fue el más entregado de seis psicofármacos estudiados en personas de 65 años o más, entre 2016 y 2019.',
        works: ['spu:2026-uso-ambulatorio-de-psicofarmacos-potencialmente-inadecuados'],
      },
      {
        text: 'En la red pública metropolitana, el 22,4 % de las mujeres de 65 a 74 años retiró alprazolam en 2019. En los hombres fue el 9,8 %.',
        works: ['openalex:W4390353479'],
      },
      {
        text: 'En una mutualista, consumían benzodiacepinas 16 de 29 personas mayores con fractura de cadera y 13 de 60 sin fractura. Es una asociación, no una causa demostrada.',
        works: ['rmu:214'],
      },
      {
        text: 'En 2012 respondieron una encuesta 50 psiquiatras y 98 internistas. El 87 % recetó alguna vez benzodiacepinas por más de 4 meses y el 30 % logró retirarlas.',
        works: ['UY_698da77795677db9f212b78ff3920846'],
      },
    ],
    limits: [
      'No encontramos entre estos trabajos ninguno que haya probado esta revisión. No se sabe si reduce el uso prolongado o las fracturas.',
      'Los datos de farmacia muestran lo que la persona retira, no lo que toma. Tampoco muestran siempre el motivo ni la dosis.',
      'Nadie debe suspender ni cambiar la dosis por su cuenta. Los profesionales entrevistados cuentan que el retiro es difícil en personas mayores con años de uso.',
    ],
  },
  {
    id: 'clozapina',
    topic: 'medicacion',
    title: 'Organizar un protocolo escrito de controles para cada persona que usa clozapina',
    firm: 'sugerido',
    steps: [
      'Agendar los hemogramas (análisis de sangre) semanales desde el inicio. Mantener la vigilancia después de la semana 18.',
      'Controlar cintura, presión, grasas y azúcar en sangre.',
      'Registrar tabaquismo, obesidad, plantas medicinales y efectos adversos. Medir la clozapina en sangre si el servicio tiene acceso.',
      'Notificar a farmacovigilancia, el sistema que reúne los efectos dañinos de los medicamentos, cada reacción adversa observada.',
    ],
    why: [
      {
        text: 'En el Hospital Vilardebó, 4 de 81 personas que empezaron clozapina tuvieron neutropenia, una baja de ciertos glóbulos blancos. Un caso apareció en la semana 24.',
        works: ['researchgate:381468359'],
      },
      {
        text: 'En el Hospital Vilardebó, el 46 % de 98 pacientes con clozapina tenía síndrome metabólico. Este síndrome reúne cintura grande y otras alteraciones, como de presión o azúcar.',
        works: ['UY_fa7e69faf7e8c63710733645fd5e9b08', 'spu:2017-correlacion-de-las-concentraciones-plasmaticas-de-clozapina'],
      },
      {
        text: 'En pacientes uruguayos con esquizofrenia, el tabaco y la obesidad se asociaron con la cantidad de clozapina que circula en el cuerpo.',
        works: ['pubmed:39714785'],
      },
      {
        text: 'Una revisión de expertos encontró que los países de América Latina notifican menos reacciones adversas de la clozapina de las que deberían.',
        works: ['pubmed:37985318'],
      },
    ],
    limits: [
      'No encontramos, entre estos trabajos, una prueba de que este conjunto de controles reduzca los daños.',
      'El estudio de neutropenia fue pequeño y le faltaron registros clínicos detallados. Pocas personas completaron los hemogramas semanales.',
      'Esta acción no indica cambios de tratamiento. Ante un resultado alterado, el médico tratante decide según el protocolo y sin demora.',
    ],
  },
  {
    id: 'psicofarmacos-en-la-ninez',
    topic: 'medicacion',
    title: 'Verificar controles de salud y psicoterapia en cada niño que toma psicofármacos',
    firm: 'sugerido',
    steps: [
      'Revisar en la historia clínica cinco datos: motivo de la indicación, análisis de sangre, electrocardiograma, peso y psicoterapia (tratamiento psicológico).',
      'Si falta un control o la psicoterapia, avisar al médico tratante y gestionar el acceso.',
      'Preguntar a los cuidadores cómo dan la medicación en casa. Explicarles el motivo de cada medicamento.',
      'Definir qué hace el pediatra y qué hace el psiquiatra en el seguimiento. Anotarlo en la historia clínica.',
    ],
    why: [
      {
        text: 'En 2023 se estudió a 94 menores de 15 años internados con psicofármacos (medicamentos que actúan sobre la mente). El 64 % no tuvo pedidos de análisis ni electrocardiograma.',
        works: ['openalex:W4411724354'],
      },
      {
        text: 'De 94 menores de 15 años internados con psicofármacos, el 47 % no había recibido ninguna psicoterapia.',
        works: ['openalex:W4411724354'],
      },
      {
        text: 'Un estudio midió a 47 niños y adolescentes internados que usaban antipsicóticos, un tipo de psicofármaco. De ellos, 18 tenían sobrepeso u obesidad.',
        works: ['openalex:W4416142350'],
      },
      {
        text: 'Una encuesta de 2014 estudió a niños internados. Entre los cuidadores de niños que tomaban psicofármacos, el 30 % manejaba el tratamiento por su cuenta.',
        works: ['UY_88e3d91a8406567a4c2be5d81793c44b'],
      },
    ],
    limits: [
      'Nadie probó esta lista de control. No se sabe si mejora la salud de los niños.',
      'Los datos son de niños internados en un solo hospital de Montevideo. Puede haber controles hechos en policlínicas que los estudios no vieron.',
      'La lista no indica cambiar ni suspender la medicación. Eso lo deciden la familia y el médico de cada niño.',
    ],
  },
  {
    id: 'antipsicoticos-combinados',
    topic: 'medicacion',
    title: 'Auditar las combinaciones de antipsicóticos y registrar el motivo de cada una',
    firm: 'sugerido',
    steps: [
      'Buscar en las altas y en la policlínica a las personas que reciben dos o más antipsicóticos a la vez.',
      'Verificar que la historia clínica diga el motivo de cada combinación. Si falta, pedir al médico tratante que lo registre.',
      'Discutir los casos en equipo. Empezar por quienes reciben tres o más antipsicóticos. El médico tratante acuerda cualquier ajuste con la persona, con información clara y su consentimiento.',
      'Repetir la medición con el mismo criterio y comparar los resultados.',
    ],
    why: [
      {
        text: 'Los antipsicóticos son medicamentos para la psicosis. En 2022, el 8,8 % de las personas con antipsicóticos al alta del Hospital Vilardebó recibió tres o más.',
        works: ['spu:2024-prescripcion-de-psicofarmacos-al-egreso-hospitalario-durante'],
      },
      {
        text: 'En el Hospital Vilardebó, la proporción con tres antipsicóticos o más al alta era 19 % en 2012. La proporción con dos subió y llegó a 40,4 % en 2022.',
        works: ['spu:2024-prescripcion-de-psicofarmacos-al-egreso-hospitalario-durante'],
      },
      {
        text: 'En 2022, el 23,4 % de las personas con discapacidad intelectual y antipsicóticos recibió tres o más al alta. Fue más frecuente que en los demás diagnósticos.',
        works: ['spu:2024-prescripcion-de-psicofarmacos-al-egreso-hospitalario-durante'],
      },
      {
        text: 'Un estudio revisó datos de 2014 de 218 personas con antipsicóticos inyectables de efecto prolongado en la policlínica. El 69,7 % tenía más de un antipsicótico indicado.',
        works: ['spu:2022-prescripcion-de-antipsicoticos-de-deposito-en-la-policlinica'],
      },
    ],
    limits: [
      'No encontramos trabajos que prueben si esta auditoría cambia las recetas o mejora la salud de las personas.',
      'En personas con esquizofrenia de la policlínica, murieron más quienes recibían dos o más antipsicóticos en 2006. El estudio no consideró otros factores, así que no muestra una causa.',
      'Los datos de 2022 son de medicamentos entregados al alta. No muestran con certeza qué tomó cada persona.',
    ],
  },
  {
    id: 'consumo-en-el-embarazo',
    topic: 'consumo',
    title: 'Preguntar por alcohol, tabaco y otras drogas en cada control del embarazo',
    firm: 'sugerido',
    steps: [
      'Preguntar sin juzgar en cada control por alcohol, tabaco y otras drogas. Incluir lo consumido antes de saber del embarazo.',
      'Usar para alcohol el AUDIT-C, un cuestionario de tres preguntas. Capacitar al equipo y definir antes adónde derivar.',
      'Pedir el consentimiento de la mujer antes de cada análisis. Complementar las preguntas con análisis de orina ante factores de riesgo, o de meconio, las primeras heces del recién nacido.',
      'Usar un resultado positivo para ofrecer apoyo a la madre y planificar el seguimiento del niño.',
    ],
    why: [
      {
        text: 'En un hospital de Montevideo, el 6 % de las mujeres declaró alcohol al final del embarazo. El 45,8 % tenía una señal de consumo en sangre.',
        works: ['pubmed:32441809'],
      },
      {
        text: 'En el Hospital de Maldonado detectaron consumo de drogas en 26 embarazadas. De ellas, 10 lo habían negado y la orina lo mostró.',
        works: ['UY_18ba7e54a99068a8665efc9eca4a4491'],
      },
      {
        text: 'En 2016, el 30 % de las mujeres encuestadas en un hospital de Montevideo declaró haber fumado marihuana hasta saber del embarazo.',
        works: ['UY_82bc71ddc7da8a1ff7b247441a4bff11'],
      },
      {
        text: 'Una revisión de publicaciones encontró que el AUDIT-C detecta al 95 % de las personas con consumo de riesgo de alcohol.',
        works: ['UY_d24955b7773b0b174ac5e709415ccf89'],
      },
    ],
    limits: [
      'Los trabajos proponen preguntar en cada control, pero ninguno probó en Uruguay si eso reduce el consumo o mejora la salud.',
      'Los análisis también fallan. La orina sólo muestra consumo de pocos días atrás, y el meconio sólo muestra la segunda mitad del embarazo.',
      'Los controles pueden aumentar el estigma, es decir, el rechazo social. El miedo a ser juzgadas puede alejar a las mujeres de la atención.',
    ],
  },
  {
    id: 'dejar-de-fumar',
    topic: 'consumo',
    title: 'Ofrecer un programa grupal abierto para dejar de fumar, con medicación y seguimiento',
    firm: 'probado',
    steps: [
      'Organizar un programa de ocho semanas con grupos, trabajo sobre conductas y pensamientos, y medicación indicada por el médico.',
      'Abrir el programa a toda la población y difundirlo en medios. Prever antes si necesita ampliar el equipo.',
      'Contactar a quienes siguen fumando tras las primeras cuatro semanas y reforzar su asistencia a las consultas.',
      'Facilitar el acceso a la medicación indicada. Prever más apoyo para personas con mayor dependencia o antecedentes de depresión.',
    ],
    why: [
      {
        text: 'Un programa de una mutualista analizó a 357 personas que fueron al menos a dos sesiones. Al año, 31,6 % seguía sin fumar.',
        works: ['rmu:632'],
      },
      {
        text: 'En 143 personas atendidas en un hospital público de Montevideo, cumplir el tratamiento y usar medicación se asociaron con no fumar.',
        works: ['openalex:W1536209093'],
      },
      {
        text: 'El programa del Fondo Nacional de Recursos recibió pocas personas al inicio. La concurrencia creció cuando se abrió a la población general con difusión en medios.',
        works: ['openalex:W1912427611'],
      },
      {
        text: 'Entre las personas de 15 a 64 años, 19,53 % fumaba en 2022. Fumar bajó menos en los hogares de menores ingresos.',
        works: ['openalex:W4401755257'],
      },
    ],
    limits: [
      'Los programas se describieron sin grupo de comparación. No se sabe cuántas personas habrían dejado de fumar sin el programa.',
      'Nadie probó el refuerzo del seguimiento, el apoyo adicional ni la mejora del acceso a la medicación.',
      'Un trabajo encontró que las mujeres dejaron de fumar menos que los hombres. Otro no encontró una relación clara con el sexo.',
    ],
  },
  {
    id: 'preguntar-por-consumo',
    topic: 'consumo',
    title: 'Preguntar por consumo de sustancias y malestar en emergencia, internación y consulta',
    firm: 'sugerido',
    steps: [
      'Preguntar a cada persona que consulta en emergencia por su consumo reciente de alcohol y otras sustancias.',
      'En lesiones graves, evaluar el consumo aunque no haya antecedente conocido. Ofrecer un contacto de apoyo durante la internación.',
      'Si la persona consume, preguntar por ansiedad, depresión, intentos de suicidio previos y consumo para aliviar el malestar.',
      'Acordar con los otros centros criterios escritos de derivación y el seguimiento de cada persona derivada.',
    ],
    why: [
      {
        text: 'Una encuesta a 547 personas en una emergencia de Montevideo encontró más consultas por violencia, accidentes e intento de suicidio entre quienes consumían.',
        works: ['spu:2009-consumo-de-sustancias-psicoactivas-en-pacientes-de'],
      },
      {
        text: 'En cuidados intensivos de Montevideo, el 82,9 % de 111 pacientes con lesiones graves dio positivo a cocaína, cannabis o ambos. Muchos no tenían antecedente conocido.',
        works: ['openalex:W4401419949'],
      },
      {
        text: 'En un centro de Montevideo, el 71,6 % de 134 personas en tratamiento por drogas tenía malestar psicológico severo o muy severo.',
        works: ['openalex:W2111857011'],
      },
      {
        text: 'En universitarios de siete países, incluido Uruguay, tomar alcohol para sobrellevar el malestar se asoció con más consecuencias negativas.',
        works: ['pubmed:41027830'],
      },
    ],
    limits: [
      'No encontramos trabajos que prueben si preguntar y derivar de esta forma mejora la salud de las personas.',
      'Preguntar puede no alcanzar. En una emergencia, lo declarado sobre pasta base coincidió con la orina, pero en cuidados intensivos faltaban antecedentes de muchos pacientes.',
      'Los trabajos muestran que el consumo, el malestar y los intentos de suicidio aparecen juntos. No permiten decir que uno cause el otro.',
    ],
  },
  {
    id: 'consumo-ambulatorio',
    topic: 'consumo',
    title: 'Ofrecer tratamiento breve por consumo y coordinar el seguimiento después de cada alta',
    firm: 'sugerido',
    steps: [
      'Ofrecer en el primer nivel (la atención cercana, sin hospital) hasta 12 consultas de una hora, dos por semana.',
      'Trabajar las ganas de consumir y las emociones desagradables. Planificar con la persona cómo rechazar el consumo.',
      'Escribir y compartir los criterios de admisión, es decir, a quiénes acepta cada lugar de derivación.',
      'Acordar antes de la salida quién sigue a la persona y dónde. Planificar la vuelta a estudios y vínculos.',
    ],
    why: [
      {
        text: 'Un trabajo estudió a 22 personas que pidieron tratamiento por consumo. Quienes hicieron el tratamiento breve redujeron su consumo, según el trabajo.',
        works: ['UY_d2af9661ea68448741cf80c4b90a4acb'],
      },
      {
        text: 'En cuatro centros públicos, el 68 % de los 19 profesionales entrevistados desconocía los criterios para derivar. También contaron esperas largas y escaso seguimiento.',
        works: ['UY_d25aa0fa598817acd8be47059d6a750f'],
      },
      {
        text: 'En un hospital psiquiátrico, un autor entrevistó a personas internadas por alcohol y a funcionarios. Encontró que faltaba seguimiento después del alta.',
        works: ['spu:2022-abordar-a-la-persona-entre-trayectorias-alcoholicas-y', 'UY_c636ec8fe2005e4ae4fd3bacb852accd'],
      },
      {
        text: 'Jóvenes en tratamiento que habían dejado de estudiar valoraban el estudio. Una parte no pensaba retomarlo.',
        works: ['UY_87b78b0863c3724bef96661f4f5766fe'],
      },
    ],
    limits: [
      'No encontramos trabajos que probaran juntos el programa breve y el seguimiento coordinado. El seguimiento coordinado es una propuesta sin probar.',
      'El programa breve se estudió en un solo lugar, durante la pandemia y sin grupo de comparación. No se sabe si el programa produjo la mejora.',
      'Las personas que viven en la calle parecen tener más dificultades para lograr sus objetivos de tratamiento. Pueden necesitar otros apoyos.',
    ],
  },
  {
    id: 'espacios-en-el-barrio',
    topic: 'consumo',
    title: 'Abrir un espacio barrial para gestionar documentos, refugio y salud de personas que consumen drogas',
    firm: 'probado',
    steps: [
      'Abrir un lugar de encuentro en el barrio con desayuno, actividades y trabajo en la calle.',
      'Gestionar documentos, refugio, atención de salud y trabajo protegido junto con otras instituciones.',
      'Preguntar por violencia, deudas, vivienda y trabajo al acompañar a cada persona.',
      'Definir desde el inicio cómo registrar la experiencia, medir los resultados y sostener los fondos.',
    ],
    why: [
      {
        text: 'Un espacio de encuentro de Montevideo registró más de 115 personas con consumo problemático. El equipo gestionó documentos, refugios, atención de salud y vínculos con trabajo protegido.',
        works: ['UY_ede232a9d2b8a26f13feca7d1512fbed'],
      },
      {
        text: 'Una investigación entrevistó a 42 personas en situación de calle en Montevideo. Sus historias combinaban consumo, problemas de salud mental, violencia, pobreza y falta de vivienda.',
        works: ['openalex:W7160040757'],
      },
      {
        text: 'Técnicos y personas usuarias del programa público Aleros describieron su trabajo. El programa se apoya en pocos requisitos de acceso, vínculos de confianza y trabajo en red.',
        works: ['openalex:W7124470093'],
      },
      {
        text: 'Un análisis de documentos de 2005 a 2019 estudió los tratamientos comunitarios de drogas. Encontró una fuerte dependencia del dinero del Estado.',
        works: ['UY_614f275e167a65e9601e0e1242f22685'],
      },
    ],
    limits: [
      'Ningún trabajo comparó este espacio con otra forma de atención. No se sabe cuánto cambia la salud o el consumo de las personas.',
      'El programa Aleros tiene dificultades para sostenerse, medir su impacto e incluir a las mujeres.',
      'Otro estudio en Montevideo observó que los equipos pueden cuidar a cambio de obediencia. Revisen ese riesgo en equipo.',
    ],
  },
  {
    id: 'infecciones',
    topic: 'consumo',
    title: 'Ofrecer análisis de VIH, hepatitis y sífilis a personas que consumen drogas',
    firm: 'sugerido',
    steps: [
      'Ofrecer los análisis en servicios de consumo, controles de embarazo e ingreso a la cárcel, también a quienes no se inyectan.',
      'Derivar a atención a cada persona que lo necesite y ofrecer la vacuna contra la hepatitis B.',
      'Explicar que cada persona debe usar su propia jeringa, aguja y canuto, el tubo para aspirar la droga.',
      'Informar que lavar el material de inyección no lo desinfecta y hablar sobre sexo con protección.',
    ],
    why: [
      {
        text: 'En 367 personas de Montevideo y alrededores que consumían cocaína sin inyectarse, el 23 % tenía al menos una de estas infecciones.',
        works: ['openalex:W1829734159'],
      },
      {
        text: 'En 200 personas que se inyectaban drogas, el VIH apareció en el 29,1 % de quienes compartían jeringas o agujas. Entre quienes nunca compartían, fue el 7,6 %.',
        works: ['rmu:805'],
      },
      {
        text: 'En personas de Buenos Aires y Montevideo que consumían cocaína sin inyectarse, la hepatitis C se asoció con compartir canutos o tener ciertas parejas sexuales.',
        works: ['pubmed:20955486'],
      },
      {
        text: 'En un hospital de Uruguay, el consumo de cocaína o pasta base en el embarazo se asoció con infecciones como la sífilis.',
        works: ['openalex:W1591665809'],
      },
    ],
    limits: [
      'Ningún trabajo probó si ofrecer estos análisis, la vacuna o la información reduce las infecciones.',
      'Las cifras de VIH en quienes compartían jeringas o agujas son de 2003. Los datos del embarazo son de 2010 y 2011. La situación actual puede ser distinta.',
      'Preguntar sobre el consumo en el embarazo no alcanza: la mayoría de los casos quedó sin detectar en un hospital.',
    ],
  },
  {
    id: 'bebes-en-el-control',
    topic: 'ninez',
    title: 'Detectar el retraimiento del bebé en el control pediátrico y estimular su interacción',
    firm: 'comparado',
    steps: [
      'Formar a pediatras y equipos del primer nivel para reconocer el retraimiento con la escala ADBB, una guía de observación.',
      'En cada control, observar si el bebé responde poco al contacto con otros. Esa poca respuesta se llama retraimiento.',
      'Buscar contacto con el bebé, nombrar sus emociones y mostrar a los padres cómo responde.',
      'Observar también la relación entre madre e hijo, no sólo a cada uno por separado.',
    ],
    why: [
      {
        text: 'En un centro público de Montevideo, el 14 % de los bebés estimulados en el control mostró retraimiento entre los 8 y 11 meses.',
        works: ['openalex:W4412603604'],
      },
      {
        text: 'Con el control habitual, el retraimiento apareció en el 53 % de los bebés. El azar difícilmente explica solo esa diferencia.',
        works: ['openalex:W4412603604'],
      },
      {
        text: 'Un informe anterior, que parece del mismo estudio, comparó bebés atendidos antes y después de formar a profesionales. No tenía retraimiento el 46,5 % antes y el 88,2 % después.',
        works: ['openalex:W3084523257'],
      },
      {
        text: 'En 2003, el 92 % de 25 licenciados en Enfermería de centros públicos de Montevideo dijo no usar instrumentos para evaluar el vínculo madre-hijo.',
        works: ['openalex:W305776830'],
      },
    ],
    limits: [
      'El estudio de 2023 fue observacional, no un experimento. No permite asegurar que el nuevo abordaje causó la diferencia.',
      'Con el nuevo abordaje, el retraimiento pasó de 22 % a 14 %, un cambio que el azar puede explicar. Varios bebés no llegaron a la segunda evaluación.',
      'De 22 profesionales en formación, 7 siguieron hasta el final. Observar el vínculo madre-hijo en la consulta es una propuesta que no se probó.',
    ],
  },
  {
    id: 'animo-en-el-embarazo',
    topic: 'ninez',
    title: 'Preguntar por el ánimo en el embarazo y mantener el seguimiento tras el parto',
    firm: 'sugerido',
    steps: [
      'Preguntar al inicio del embarazo por el ánimo, los antecedentes psiquiátricos, el maltrato en la infancia, la soledad y el apoyo.',
      'Anotar los antecedentes psiquiátricos en la historia clínica.',
      'Derivar durante el embarazo, desde el primer nivel de atención, al equipo de salud mental perinatal (embarazo y posparto).',
      'Fijar reuniones regulares entre las profesiones y acordar con cada mujer el seguimiento después del parto.',
    ],
    why: [
      {
        text: 'En un hospital público del interior aumentaron las derivaciones durante el embarazo. Según las autoras, eso permitió atender situaciones a tiempo.',
        works: ['openalex:W7202147382'],
      },
      {
        text: 'Un estudio siguió a mujeres desde el tercer trimestre hasta un mes después del parto. Los síntomas emocionales del embarazo mostraron continuidad en el posparto.',
        works: ['pubmed:42989835'],
      },
      {
        text: 'De 141 embarazadas estudiadas en Uruguay, 23,5 % tenía síntomas de depresión. Los antecedentes psiquiátricos se asociaron con más riesgo de depresión.',
        works: ['pubmed:37338248'],
      },
      {
        text: 'Las 13 mujeres migrantes entrevistadas sintieron soledad en el embarazo. Ninguna tuvo una primera atención capaz de detectar un duelo migratorio complicado.',
        works: ['UY_d95a6b13d562e6971bfb358590ef9ac1'],
      },
    ],
    limits: [
      'No encontramos una prueba de todos estos pasos juntos. La derivación en el embarazo se describió en un solo hospital, sin grupo de comparación.',
      'En ese hospital faltó continuidad en las consultas de policlínica. También faltaron espacios regulares de encuentro entre las profesiones.',
      'Tener un antecedente o sentir soledad no significa que la mujer tenga o vaya a tener depresión.',
    ],
  },
  {
    id: 'escuchar-a-la-familia',
    topic: 'ninez',
    title: 'Escuchar y orientar a la familia desde la primera consulta del niño',
    firm: 'sugerido',
    steps: [
      'Preguntar en la primera entrevista si los padres decidieron consultar o si otra persona los envió.',
      'Escuchar a los padres sin juzgarlos ni culparlos. Darles tiempo antes de decidir cómo intervenir con el niño.',
      'Comunicar el diagnóstico de a poco y con palabras sencillas. Apoyar las emociones de los padres.',
      'Ofrecer apoyo a la familia después del diagnóstico. Si propone hospital de día, prever transporte, acompañantes y horarios.',
    ],
    why: [
      {
        text: 'En Canelones, los profesionales entrevistados dijeron que daban apoyo emocional. Los relatos de familiares de niños con un diagnóstico de salud mental indican incomprensión y soledad.',
        works: ['openalex:W7167171053'],
      },
      {
        text: 'En un equipo de ASSE, madres y padres que consultaron por un hijo se sentían agotados. No sabían cómo ayudarlo.',
        works: ['UY_f2bb59cc2884d2f53126d4fe4165618f'],
      },
      {
        text: 'En un centro de rehabilitación, las familias llegaban con culpa y pocos apoyos. El equipo las recibía con escucha, información y orientación.',
        works: ['UY_28b529468d2fa0a0ad5f0ebc3712ee92'],
      },
      {
        text: 'En un hospital de día para niños y adolescentes, el ingreso depende mucho de poder sostener la asistencia. Cuentan el transporte, los acompañantes y los horarios.',
        works: ['spu:2023-aportes-del-hospital-de-dia-para-la-atencion-de-ninos-as-y'],
      },
    ],
    limits: [
      'Nadie probó esta acción completa en los trabajos que leímos. No sabemos si mejora la salud del niño o la experiencia de la familia.',
      'Los trabajos con entrevistas estudiaron grupos o servicios concretos. Sus resultados no describen a todas las familias.',
      'Las primeras entrevistas no permiten anticipar cómo será el vínculo de los padres con el profesional durante el tratamiento.',
    ],
  },
  {
    id: 'autismo-sin-esperar',
    topic: 'ninez',
    title: 'Iniciar la evaluación de autismo apenas la familia plantea una preocupación',
    firm: 'sugerido',
    steps: [
      'Tomar en serio lo que la familia cuenta sobre el desarrollo. Iniciar la evaluación sin demora, aunque el niño hable.',
      'Comparar las pruebas de tamizaje (controles breves) según su capacidad de detectar problemas y la forma en que se validaron.',
      'Usar la telemedicina, o atención a distancia, como complemento si la familia vive lejos de los especialistas.',
      'Formar a pediatras y a personal de primera infancia para reconocer temprano las señales de autismo.',
    ],
    why: [
      {
        text: 'En 55 niños uruguayos con autismo, los padres notaron las primeras señales a los 19 meses en promedio. El diagnóstico llegó a los 39.',
        works: ['UY_e9c00e9befb447cf9f85aea772c9387b'],
      },
      {
        text: 'Doce madres entrevistadas en Uruguay contaron que muchas veces los profesionales no tomaban en serio sus preocupaciones.',
        works: ['pubmed:40528284'],
      },
      {
        text: 'Una encuesta a 2.520 cuidadores de seis países encontró que los niños con mejor lenguaje recibieron el diagnóstico más tarde.',
        works: ['pubmed:36602228'],
      },
      {
        text: 'Un estudio analizó 49 niños del interior, de 12 a 36 meses, con sospecha de alteraciones del desarrollo. La telemedicina resolvió el 83,3 % de las consultas.',
        works: ['UY_8d93070f7e975c9c5fa4371b4d23216c'],
      },
    ],
    limits: [
      'No encontramos un trabajo que pruebe si iniciar la evaluación ante la primera preocupación adelanta el diagnóstico.',
      'Las pruebas de tamizaje no detectan todos los casos. Si la preocupación sigue, un resultado sin alertas no alcanza para cerrar la consulta.',
      'La telemedicina no reemplaza toda la atención: el 12,5 % de las consultas del estudio requirió atención presencial.',
    ],
  },
  {
    id: 'violencia-de-pareja',
    topic: 'ninez',
    title: 'Preguntar a todas las mujeres por violencia de pareja y por los niños expuestos',
    firm: 'sugerido',
    steps: [
      'Preguntar a cada mujer por violencia de pareja al comienzo de la atención, aunque no haya sospechas.',
      'Si hay violencia, preguntar qué presencian los niños y si hubo violencia durante el embarazo.',
      'Controlar la talla y el lenguaje de los niños. Ofrecerles una consulta de salud mental.',
      'Revisar el riesgo de muerte o lesión grave si la violencia aumenta o cambia de forma.',
    ],
    why: [
      {
        text: 'Una revisión de 2010 señala que las mujeres consultan de forma explícita por violencia mucho menos de lo que el problema ocurre.',
        works: ['spu:2010-violencia-de-genero-en-la-pareja-aportes-para-su-evaluacion'],
      },
      {
        text: 'Una encuesta estudió a 205 mujeres que egresaron de un programa de Canelones. El retraso de talla alcanzó al 25 % de los niños con violencia en el hogar y al 4,4 % sin violencia.',
        works: ['openalex:W2996686540'],
      },
      {
        text: 'En un programa de Canelones, el 50 % de los niños de hogares con violencia tenía retraso del lenguaje. Sin violencia, lo tenía el 6,9 %.',
        works: ['openalex:W2996686540'],
      },
      {
        text: 'Un trabajo analizó datos de 326 niños uruguayos de contexto socioeconómico crítico. Sólo el 25 % de los niños con violencia familiar había consultado a salud mental en el último año.',
        works: ['spu:2010-repercusion-de-la-violencia-domestica-en-la-salud-mental'],
      },
    ],
    limits: [
      'Ninguno de estos trabajos probó si estas preguntas y controles mejoran la salud de las mujeres o de los niños.',
      'La violencia se asocia con estos problemas de los niños, pero eso no prueba que sea la causa. Los datos de los 326 niños son preliminares.',
      'Preguntar por violencia no reemplaza el tratamiento. Los cambios de medicación los decide el médico con cada mujer.',
    ],
  },
  {
    id: 'vida-sana-y-memoria',
    topic: 'vejez',
    title: 'Ofrecer a mayores con riesgo de demencia un programa de estilo de vida con apoyo',
    firm: 'comparado',
    steps: [
      'Identificar a las personas de 60 a 77 años con riesgo de demencia que atiende el servicio.',
      'Ofrecerles un programa estructurado de cambios en el estilo de vida, con apoyo y control. No dar sólo consejos.',
      'En personas con diabetes tipo 2, ensayar caminatas durante 20 semanas, con intensidad creciente y control de enfermería.',
      'Evaluar el funcionamiento mental al inicio y al final. Registrar los problemas de salud que aparezcan durante el programa.',
    ],
    why: [
      {
        text: 'Un ensayo sorteó a 1.065 personas mayores con riesgo de demencia, de 11 países, incluido Uruguay. El programa mejoró más el funcionamiento mental que los consejos.',
        works: ['pubmed:42442374'],
      },
      { text: 'La mayoría de los participantes de ese ensayo completó los 2 años de seguimiento.', works: ['pubmed:42442374'] },
      {
        text: 'En Uruguay, personas con diabetes tipo 2 hicieron 20 semanas de caminatas controladas. Mejoraron en pruebas cognitivas, que miden capacidades mentales. El grupo de comparación no cambió.',
        works: ['openalex:W2899750322'],
      },
      {
        text: 'En una encuesta a neurólogos de Uruguay, el 30 % dijo sugerir con frecuencia cambios en la alimentación. El 47,5 % conocía LatAm-FINGERS, una iniciativa latinoamericana basada en el estudio finlandés FINGER.',
        works: ['researchgate:387856001'],
      },
    ],
    limits: [
      'Hubo problemas de salud graves en el 9 % del grupo del programa y en el 5 % del grupo de consejos. Ninguno se relacionó con el programa.',
      'El estudio de caminatas es preliminar porque incluyó a pocas personas. Sus autores piden estudios con más participantes.',
      'En la ficha del ensayo de 11 países no encontramos resultados separados para Uruguay ni datos sobre si el programa evita la demencia. El programa no reemplaza el tratamiento que indica el médico.',
    ],
  },
  {
    id: 'decir-el-diagnostico',
    topic: 'vejez',
    title: 'Comunicar el diagnóstico de demencia a la propia persona, con orientación y tiempo',
    firm: 'sugerido',
    steps: [
      'Planificar en equipo cómo comunicar el diagnóstico. Incluir a la persona con demencia y no sólo a su familia.',
      'Explicar el diagnóstico a la persona con respeto. Orientarla sobre la enfermedad y darle tiempo para aceptarlo.',
      'Preguntar a la persona qué desea para sus cuidados futuros. Conversar con anticipación e incluir a su familia.',
      'Registrar la voluntad anticipada, es decir, lo que la persona desea para su atención futura. Identificar al cuidador responsable.',
    ],
    why: [
      {
        text: 'Un estudio entrevistó a 116 familiares cuidadores de 8 departamentos. El 67 % de las personas con demencia no recibió la información de su diagnóstico.',
        works: ['researchgate:269875483'],
      },
      {
        text: 'Un estudio publicado en 2025 entrevistó a 11 personas mayores de Montevideo con demencia. Quienes conocían su diagnóstico no habían recibido explicación ni asesoramiento.',
        works: ['UY_cf5b72d67955e48f23c2955de1663e4f'],
      },
      {
        text: 'Una revisión de 2019 sobre el sistema de salud uruguayo encontró que falta comunicar el diagnóstico a las personas atendidas.',
        works: ['openalex:W4232284595'],
      },
      {
        text: 'Una revisión con un caso de demencia avanzada señala que la voluntad anticipada y el cuidador responsable importan al decidir sobre la alimentación.',
        works: ['UY_1853188e3c4b956c3d98d73ae653a0ec'],
      },
    ],
    limits: [
      'Ninguno de estos trabajos probó esta forma de comunicar el diagnóstico. No se sabe qué efecto tiene en las personas.',
      'Las entrevistas a familiares son de 2013 y dependen de su memoria. La situación actual puede ser distinta.',
      'Las personas entrevistadas en Montevideo casi no hablaron de su futuro. A algunas les costaba nombrar el diagnóstico.',
    ],
  },
  {
    id: 'cuidar-a-quien-cuida',
    topic: 'vejez',
    title: 'Preguntar por su salud mental y su sobrecarga a quienes cuidan a un familiar',
    firm: 'sugerido',
    steps: [
      'Antes de empezar, definir qué apoyo psicológico, social o grupal puede dar el servicio, con qué recursos y qué logística.',
      'En los controles o al ingreso a rehabilitación, preguntar a quien cuida por estrés, ansiedad, depresión, salud propia y apoyo.',
      'Ofrecer información y apoyo a quien lo necesite, en grupo o en su casa. Incluir a jóvenes que cuidan.',
      'Medir la sobrecarga con el mismo cuestionario antes y después del apoyo. Sobrecarga es cuando cuidar afecta la propia vida.',
    ],
    why: [
      {
        text: 'Entre 106 cuidadores de personas autistas en Uruguay, el 68,9 % tenía un estrés alto. Más estrés se asoció con más síntomas de depresión.',
        works: ['openalex:W4389625159'],
      },
      {
        text: 'Al ingreso a rehabilitación de 126 niños y adolescentes con discapacidad, el 51,6 % de los cuidadores dio positivo en una prueba de posible ansiedad.',
        works: ['UY_39b2f7080ec5646a61e5652da94b6a88'],
      },
      {
        text: 'Un estudio siguió a jóvenes de Uruguay entre 2018 y 2022. Empezar a cuidar a un familiar mayor o enfermo se asoció con peor salud mental.',
        works: ['openalex:W7214917284'],
      },
      {
        text: 'Catorce personas con demencia y sus cuidadores recibieron sesiones semanales de psicomotricidad en casa. La sobrecarga promedio pasó de 44,43 a 33,79 puntos.',
        works: ['openalex:W4382796812'],
      },
    ],
    limits: [
      'No encontramos trabajos que prueben si preguntar en los controles mejora la salud de quienes cuidan.',
      'El programa en casa para demencia se midió en 14 parejas de persona y cuidador, sin grupo de comparación. No se sabe si el cambio se debe al programa.',
      'El programa grupal de la OMS para cuidadores de niños autistas tuvo barreras de recursos y logística en Argentina y Uruguay.',
    ],
  },
  {
    id: 'depresion-y-enfermedad',
    topic: 'atender',
    title: 'Hacer un cuestionario breve de depresión a pacientes crónicos o internados',
    firm: 'probado',
    steps: [
      'Elegir un cuestionario estudiado con pacientes parecidos: tres preguntas orales (EPD.3PO) en insuficiencia cardíaca, NDDI-E en epilepsia.',
      'Hacer las preguntas aunque la persona consulte por otro motivo, como diabetes, dolor o una cirugía programada.',
      'Usar el puntaje como orientación. No registrarlo como diagnóstico.',
      'Si el puntaje es alto, pedir una evaluación clínica de salud mental.',
    ],
    why: [
      {
        text: 'En 142 personas con diabetes de un hospital de Montevideo, el 36,7 % tenía síntomas de depresión. De ellas, sólo el 21 % tenía diagnóstico previo.',
        works: ['openalex:W4361290655'],
      },
      {
        text: 'En 143 adultos internados en el Hospital de Clínicas en 2024, el 23,8 % tuvo síntomas de depresión.',
        works: ['openalex:W7161994678'],
      },
      {
        text: 'En 155 personas con epilepsia de Argentina y Uruguay, el NDDI-E detectó al 80 % de quienes tenían depresión mayor.',
        works: ['pubmed:24520870'],
      },
      {
        text: 'En 142 pacientes con insuficiencia cardíaca, tres preguntas orales reconocieron muy bien la depresión. Las compararon con otro cuestionario, que aplicó un psiquiatra.',
        works: ['openalex:W2132526177'],
      },
    ],
    limits: [
      'Sólo los trabajos de epilepsia e insuficiencia cardíaca probaron si el cuestionario detecta la depresión. No encontramos una prueba de que preguntar mejore la salud de los pacientes.',
      'El cuestionario puede equivocarse: en epilepsia, 4 de cada 10 personas con resultado positivo no tenían depresión mayor.',
      'En diabetes, dolor, cirugía e internación, los trabajos midieron síntomas y sugieren preguntar. No probaron la detección como práctica habitual.',
    ],
  },
  {
    id: 'psicoterapia-medir',
    topic: 'atender',
    title: 'Medir la espera y el malestar desde la derivación hasta después de la psicoterapia',
    firm: 'sugerido',
    steps: [
      'Registrar la fecha de derivación y la fecha de la primera sesión. Usar esos datos para acortar la espera.',
      'Ofrecer una etapa previa a la terapia. Explicar por qué se propone la terapia y qué alternativas hay.',
      'Aplicar el CORE-OM, un cuestionario que mide el malestar psicológico, antes y después de la psicoterapia.',
      'Anotar en la historia clínica los resultados y el motivo de cada abandono.',
    ],
    why: [
      {
        text: 'En el Hospital de Clínicas, antes de la etapa previa, el 49 % de 445 casos derivados llegó a la psicoterapia.',
        works: ['UY_be6f250de8dfb199d12874f106742d8c'],
      },
      {
        text: 'En el Hospital de Clínicas, quienes llegaron a la psicoterapia habían esperado en promedio 6 meses. Quienes no llegaron habían esperado 11 meses.',
        works: ['UY_be6f250de8dfb199d12874f106742d8c'],
      },
      {
        text: 'Un estudio siguió a jóvenes de 16 a 24 años en cuatro servicios. El CORE-OM mostró menos malestar después, y hubo muchos abandonos.',
        works: ['openalex:W4296192922'],
      },
      {
        text: 'En una mutualista de Montevideo, las historias clínicas tenían poca información sobre cómo fue la psicoterapia y cómo se evaluó.',
        works: ['UY_94138a57b1cd4ed0a7b67a7e7fb4cf7c'],
      },
    ],
    limits: [
      'No encontramos trabajos que probaran todos estos pasos juntos. Los resultados de la etapa previa son preliminares y no prueban que acortar la espera evite abandonos.',
      'El CORE-OM se usó con jóvenes y sin grupo de comparación. No se sabe si la psicoterapia causó la baja del malestar.',
      'Un cuestionario solo puede no captar un cambio. En un caso de otro estudio, no coincidió con las demás herramientas.',
    ],
  },
  {
    id: 'grupos-y-talleres',
    topic: 'atender',
    title: 'Sumar un grupo o taller semanal a la internación, la rehabilitación y la comunidad',
    firm: 'probado',
    steps: [
      'Fijar un taller semanal de cerca de una hora. Elegir teatro, lectura de cuentos, fotografías o conversación en privado.',
      'Trabajar en grupos pequeños. Invitar a los participantes a planificar el taller y a decidir con el equipo.',
      'Asignar tiempo del equipo para acompañar siempre al grupo y a cada persona.',
      'Si no hay encuentro presencial, sostener el grupo por WhatsApp.',
    ],
    why: [
      {
        text: 'En talleres de teatro con adolescentes internados, 22 contestaron sobre su ánimo antes y después. De las respuestas que cambiaron, el 75,2 % lo hizo en la dirección esperada.',
        works: ['openalex:W7167720581'],
      },
      {
        text: 'Ocho personas con esquizofrenia en rehabilitación en Canelones valoraron su grupo terapéutico como un lugar privado para hablar de lo que les preocupa.',
        works: ['UY_b04c0267c3d1f48452fb06acd4415124'],
      },
      {
        text: 'Personas mayores participaron en talleres entre generaciones. Se involucraron mejor en grupos pequeños y mostraron interés en liderar la planificación.',
        works: ['researchgate:386378767'],
      },
      {
        text: 'El equipo de una casa comunitaria de Montevideo concluyó que la integración no surge sola. Requiere acompañar de forma permanente al grupo y a cada persona.',
        works: ['openalex:W4414220620'],
      },
    ],
    limits: [
      'Ninguno de estos trabajos comparó con un grupo similar sin taller. No se sabe si los talleres causaron los cambios.',
      'La continuidad es difícil en la internación. En el teatro, el 63,2 % de los adolescentes fue a un solo taller.',
      'El taller se suma a la atención y no reemplaza ningún tratamiento. Cada persona decide los cambios de medicación con su médico.',
    ],
  },
  {
    id: 'alta-desde-el-ingreso',
    topic: 'atender',
    title: 'Planificar el alta desde el ingreso y comprobar la llegada a la consulta',
    firm: 'sugerido',
    steps: [
      'Preguntar a la persona, desde el ingreso, con quién quiere vivir. Revisar vivienda, ingresos, redes de apoyo y consumo de sustancias.',
      'Acordar antes del alta dónde y cómo seguirá el tratamiento. En adolescentes que egresan de hogares, acordar también el seguimiento.',
      'Registrar diagnóstico, derivación, egreso y medicación al ingreso y al alta. Definir quién notifica la internación, en qué plazo y con qué formulario.',
      'Comprobar si la persona llegó a la consulta. Revisar las derivaciones sin llegada, las salidas sin alta médica y los reingresos.',
    ],
    why: [
      {
        text: 'La comisión que controla la atención en salud mental informó en 2023 que muchas veces cuesta concretar el tratamiento después de una internación psiquiátrica.',
        works: ['spu:2024-puntos-criticos-en-la-implementacion-de-la-ley-19529-la'],
      },
      {
        text: 'En 2018 encuestaron a 151 personas internadas en el Hospital Vilardebó. El 53,64 % deseaba vivir con su familia después del alta.',
        works: ['spu:2019-satisfaccion-de-los-usuarios-internados-en-hospital'],
      },
      {
        text: 'Un estudio miró a 63 personas con tres o más internaciones en un año en el Vilardebó. El 52 % consumía sustancias.',
        works: ['spu:2017-estudio-descriptivo-de-pacientes-con-reingreso-multiple'],
      },
      {
        text: 'En cuatro hospitales de la región, uno de Montevideo, la guardia derivó al 59 % de las personas a consultorio. No había registros de su llegada.',
        works: ['openalex:W2122084905'],
      },
    ],
    limits: [
      'No encontramos, entre estos trabajos, uno que probara esta acción completa. No se sabe si reduce los reingresos.',
      'Dos talleres con equipos de salud del norte no lograron revertir la falta de notificaciones. Capacitar puede no alcanzar.',
      'El plan depende de servicios que pueden faltar o demorar. El equipo tratante decide con la persona el alta y la medicación.',
    ],
  },
  {
    id: 'derechos-y-trato',
    topic: 'atender',
    title: 'Explicar el tratamiento a cada persona internada, escucharla y registrar su consentimiento',
    firm: 'sugerido',
    steps: [
      'Explicar a cada persona internada su tratamiento y sus derechos con palabras claras. Usar formatos accesibles con niños y adolescentes.',
      'Comprobar que la persona recibió la información. Registrar si consintió la medicación indicada.',
      'Reservar tiempo en sala y en residencias para escuchar su historia sin juzgar. Evitar la palabra «adicto».',
      'Capacitar a todo el equipo en la Ley de Salud Mental. Revisar juntos el trato y si exigen obediencia.',
    ],
    why: [
      {
        text: 'En 2018, una encuesta a 151 personas internadas en el Hospital Vilardebó encontró que al 46 % alguna vez le habían explicado su tratamiento.',
        works: ['spu:2019-satisfaccion-de-los-usuarios-internados-en-hospital'],
      },
      {
        text: 'En formularios de internaciones de 45 días o más, el 59 % de las indicaciones de medicación no tenía consentimiento registrado.',
        works: ['openalex:W7152991294'],
      },
      {
        text: 'En entrevistas a cuarenta personas internadas por problemas con el alcohol, dieciséis decían que necesitaban más escucha de los equipos de sala.',
        works: ['spu:2022-abordar-a-la-persona-entre-trayectorias-alcoholicas-y'],
      },
      {
        text: 'En 2019 respondieron 69 integrantes de equipos del Vilardebó. En las preguntas abiertas predominó el desconocimiento sobre el contenido de la ley.',
        works: ['spu:2022-informacion-narrativas-y-vivencias-de-los-equipos-de-salud'],
      },
    ],
    limits: [
      'Ningún trabajo de estas fichas probó esta acción. No sabemos si mejora la atención o la salud de las personas.',
      'Varios datos salen de un solo hospital de Montevideo y son de 2015 a 2019. Pueden no describir otros servicios.',
      'Los formularios de internación tenían datos faltantes. Que falte el registro no demuestra que nadie pidió el consentimiento.',
    ],
  },
  {
    id: 'mas-que-el-diagnostico',
    topic: 'atender',
    title: 'Evaluar vivienda, familia, trabajo, consumo y violencia, además del diagnóstico, en cada persona',
    firm: 'sugerido',
    steps: [
      'Preguntar en la entrevista por vivienda, familia, trabajo, consumo de sustancias, exposición a violencia e intentos de suicidio previos.',
      'Registrar los episodios previos de agitación y las internaciones anteriores. La agitación es una inquietud que puede llegar a la violencia.',
      'Anotar en el plan qué apoyo necesita la persona en cada área. Incluir la opinión de la persona.',
      'Describir las dificultades que observó. No suponerlas por el tipo de familia ni nombrar a la persona por su trastorno.',
    ],
    why: [
      {
        text: 'Un estudio miró a 63 personas con tres o más internaciones en un año en el Hospital Vilardebó. El 86 % no trabajaba y el 52 % consumía sustancias.',
        works: ['spu:2017-estudio-descriptivo-de-pacientes-con-reingreso-multiple'],
      },
      {
        text: 'Un estudio revisó historias de 91 menores de 15 años hospitalizados por agitación. El 82,4 % ya había tenido un episodio antes.',
        works: ['openalex:W7154065824'],
      },
      {
        text: 'En 37 usuarios de un centro de rehabilitación, el diagnóstico no se asoció de forma significativa con el efecto del padecimiento en la vida social.',
        works: ['openalex:W7218272630', 'openalex:W2937764539'],
      },
      {
        text: 'Una revisión de 14 artículos de América Latina asoció la violencia de las instituciones con pasar más tiempo en situación de calle.',
        works: ['UY_0e1cb633d0c5389de88ebe7b97e93bf2'],
      },
    ],
    limits: [
      'No encontramos, en estos trabajos, una prueba de que esta evaluación reduzca los reingresos o mejore la vida de las personas.',
      'Varios estudios miraron un solo centro y pocas personas. Sus resultados no se pueden generalizar a todos los servicios.',
      'Los datos muestran situaciones que aparecen juntas. No muestran que una cause la otra.',
    ],
  },
  {
    id: 'trabajar-juntos',
    topic: 'atender',
    title: 'Fijar reuniones semanales y consultas conjuntas entre salud mental y policlínicas',
    firm: 'sugerido',
    steps: [
      'Antes de empezar, reservar personal y horas estables para este trabajo.',
      'Acordar un horario semanal entre el equipo de salud mental y la policlínica para asesorarse y discutir casos.',
      'Hacer consultas conjuntas. Revisar en cada reunión si se concretaron las derivaciones, es decir, los pases a otro servicio.',
      'Hablar en el equipo de los conflictos y de las jerarquías entre profesiones. No evitarlos.',
    ],
    why: [
      {
        text: 'Una encuesta consultó a 125 médicos de familia de ASSE en la Región Sur. Sólo el 6 % mantenía contactos regulares con los Equipos de Salud Mental.',
        works: ['UY_e5d25be36d74dd0e4a9a6b350e3c2c83'],
      },
      {
        text: 'En un estudio de 2017 a 2019, los técnicos coincidieron, por lo general, en dos problemas: poco trabajo entre disciplinas y pocas derivaciones concretadas.',
        works: ['openalex:W3158541712'],
      },
      {
        text: 'Un equipo de salud mental trabajó junto con policlínicas. Contó que eso ayudó a crear un lenguaje común y a afianzar los vínculos.',
        works: ['spu:2018-nuevos-desafios-en-el-primer-nivel-de-atencion'],
      },
      {
        text: 'Profesionales con al menos diez años en salud mental revisaron su experiencia. Cuando un equipo evitaba un conflicto, había más sufrimiento y peor funcionamiento.',
        works: ['spu:2007-el-trabajo-en-equipo-una-mirada-desde-la-experiencia-en'],
      },
    ],
    limits: [
      'No encontramos una prueba de esta acción completa. Las reuniones semanales son una propuesta, y las consultas conjuntas se describieron sin grupo de comparación.',
      'Un equipo salió a las policlínicas y la demanda colapsó la atención en poco tiempo. Ese equipo no pudo evaluar el impacto de sus actividades.',
      'Estas actividades cuestan muchas horas y dependen de personas concretas. Por eso es difícil sostenerlas.',
    ],
  },
  {
    id: 'cuestionarios-probados',
    topic: 'atender',
    title: 'Usar cuestionarios estudiados en Uruguay como primer filtro de malestar, según la edad',
    firm: 'sugerido',
    steps: [
      'Elegir según la edad: CBCL (conducta y emociones) en niños, BIEPS-J (bienestar) en adolescentes, ADAL (síntomas y fortalezas) en adultos.',
      'Pedir a madres o padres que respondan el CBCL. Hay una versión para preescolares y otra para escolares.',
      'Usar el resultado sólo como primer filtro. Confirmar por otros medios cualquier posible diagnóstico.',
    ],
    why: [
      {
        text: 'El ADAL midió de forma confiable seis aspectos de la salud mental en 9.885 adultos de Uruguay, que respondieron por internet.',
        works: ['openalex:W4416430234'],
      },
      {
        text: 'La versión del CBCL para niños pequeños resultó confiable en una muestra representativa de 4.210 niños de Uruguay.',
        works: ['pubmed:32537665'],
      },
      {
        text: 'En 1.374 escolares uruguayos de 6 a 11 años, el CBCL funcionó de forma muy similar a lo informado en otros países.',
        works: ['pubmed:21424940'],
      },
      {
        text: 'El puntaje total de la BIEPS-J fue confiable en dos muestras de 473 y 188 estudiantes de secundaria de Montevideo.',
        works: ['openalex:W3164350818'],
      },
    ],
    limits: [
      'Los trabajos estudiaron los cuestionarios. No probaron si usarlos así en los servicios mejora la atención.',
      'Falta saber con qué precisión el ADAL detecta casos. Sus autores piden probarlo en personas que consultan o reciben atención.',
      'En la BIEPS-J, cada dimensión (parte del cuestionario) fue poco confiable por separado. Conviene mirar sólo el puntaje total.',
    ],
  },
  {
    id: 'despues-del-cancer',
    topic: 'atender',
    title: 'Ofrecer psicoterapia positiva grupal a mujeres sobrevivientes de cáncer con malestar emocional',
    firm: 'comparado',
    steps: [
      'Evaluar la ansiedad, la depresión y el estrés postraumático cuando termina el tratamiento principal del cáncer.',
      'Ofrecer el grupo de psicoterapia positiva, una terapia que busca favorecer cambios positivos, a las mujeres con malestar emocional.',
      'Repetir las mismas mediciones al terminar el grupo y a los tres meses.',
      'Comparar los resultados de cada síntoma por separado, porque no todos mejoraron igual en el estudio.',
    ],
    why: [
      {
        text: 'Un ensayo repartió al azar a veintinueve mujeres uruguayas sobrevivientes de cáncer, con mucho malestar emocional, entre la terapia grupal y un grupo sin terapia.',
        works: ['UY_d8b8323fea49b53aa904c018e5921bdb'],
      },
      {
        text: 'La ansiedad bajó más con la terapia. Ese grupo también tuvo más cambios positivos después de afrontar algo muy duro.',
        works: ['UY_d8b8323fea49b53aa904c018e5921bdb'],
      },
      {
        text: 'Antes de la terapia, el 45 % de las participantes tenía síntomas relevantes de estrés postraumático, según el umbral más bajo del estudio.',
        works: ['UY_d8b8323fea49b53aa904c018e5921bdb'],
      },
      {
        text: 'En 116 mujeres uruguayas operadas por cáncer de mama, más estrés y más síntomas de depresión se asociaron con peor calidad de vida.',
        works: ['openalex:W2025264745'],
      },
    ],
    limits: [
      'El ensayo comparó grupos, pero no encontró una diferencia clara en la depresión, el malestar emocional total ni el estrés postraumático.',
      'La muestra fue chica y sólo incluyó mujeres, muchas con cáncer de mama. No se sabe si el resultado vale para otras personas.',
      'Nadie probó si evaluar a todas las mujeres al final del tratamiento principal mejora su salud. El grupo no reemplaza el tratamiento que indica cada médico.',
    ],
  },
];
