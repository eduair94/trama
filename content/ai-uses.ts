/*
 * What artificial intelligence and augmented reality are used for in mental health, use by use, and how each one was tried.
 * Written by an AI after reading the sources named in `from` (`content/ai-sources.json` holds the words of each one that
 * prove it), and no specialist has reviewed it. Each figure is in a source that its sentence cites (`tests/ai-evidence.test.ts`).
 * `tried` says how a use was tried, never that it works: what the trials found goes in `short`.
 */
export const AI_CHECKED_ON = '2027-01-01';

/** From the least to the most that a way of trying can prove. */
export const TRIED_HOW = {
  nada: { label: 'Sin base confiable', means: 'Los trabajos que lo apoyaban se retiraron o usaron datos que nadie comprobó.' },
  laboratorio: { label: 'Probado con datos ya reunidos', means: 'Nadie mostró todavía qué pasa al usarlo en la atención.' },
  atencion: {
    label: 'Probado con personas nuevas, sin sorteo',
    means: 'Se usó en otro lugar o en la atención. Falta comparar grupos sorteados.',
  },
  sorteo: { label: 'Probado con grupos sorteados', means: 'Un ensayo comparó usarlo con otra opción. Puede haber ayudado o no.' },
} as const;
export type TriedHow = keyof typeof TRIED_HOW;
export const triedKeys = Object.keys(TRIED_HOW) as TriedHow[];

export const USE_GROUPS = {
  mira: { title: 'La IA mira a la persona', about: 'Un programa mide la cara, la mirada o el movimiento en un video.' },
  muestra: { title: 'La persona mira una imagen', about: 'Un visor, unas gafas o un teléfono muestran una escena. Muchos no usan IA.' },
  conversa: { title: 'La IA conversa o escribe', about: 'Un programa responde mensajes o redacta una nota.' },
  predice: { title: 'La IA calcula un riesgo', about: 'Un programa estima qué puede pasar con una persona.' },
} as const;
export type UseGroup = keyof typeof USE_GROUPS;

export interface Said {
  text: string;
  /** Entries of `content/ai-sources.json`. */
  from: string[];
}
export interface Use {
  id: string;
  group: UseGroup;
  title: string;
  tried: TriedHow;
  /** What is known today, in one or two sentences. */
  short: string;
  shows: Said[];
  limits: string[];
  /** What follows for whoever works in mental health, and for whoever does not. */
  team: string;
  person: string;
}

export const USES: Use[] = [
  {
    id: 'autismo-pantalla',
    group: 'mira',
    title: 'Buscar señales de autismo con una pantalla',
    tried: 'atencion',
    short: 'Puede ayudar a decidir quién necesita una evaluación. No reemplaza la evaluación.',
    shows: [
      {
        text: 'Una app de tableta mira la cara y los movimientos de niños de 17 a 36 meses. En 475 niños detectó 81,6 de cada 100 casos de autismo.',
        from: ['perochon-2023'],
      },
      {
        text: 'La misma app acertó menos con niños negros de desarrollo típico: 53,6 %, contra 82,7 % en niños blancos. Eran sólo 28 niños negros.',
        from: ['perochon-2023'],
      },
      {
        text: 'Un aparato que sigue la mirada tuvo una sensibilidad de 71,0 % y una especificidad de 80,7 % en 475 niños derivados a clínicas de autismo.',
        from: ['jones-2023'],
      },
      {
        text: 'Otro producto une cuestionarios y videos que puntúan personas. En su ensayo, con 425 niños, dio una respuesta en 31,8 %.',
        from: ['megerian-2022'],
      },
    ],
    limits: [
      'Los estudios más grandes son de Estados Unidos. No encontramos una prueba en Uruguay.',
      'Varios autores tienen acciones o cobran de las empresas que venden estas pruebas.',
      'Un aviso positivo en la población general casi siempre necesita otra evaluación.',
    ],
    team: 'Pedí el porcentaje de niños que quedó sin respuesta. Pedí también el acierto en niños que ya tenían otro retraso.',
    person: 'Si una app da un aviso, llevá el resultado al pediatra. Si te preocupa el desarrollo y la app no avisa, consultá igual.',
  },
  {
    id: 'autismo-foto',
    group: 'mira',
    title: 'Detectar autismo con una foto de la cara',
    tried: 'nada',
    short: 'No tiene una base confiable. Muchos trabajos usaron fotos de internet sin diagnóstico comprobado.',
    shows: [
      {
        text: 'Una editorial decidió retirar 38 trabajos que usaron más de 2.900 fotos de niños bajadas de internet.',
        from: ['transmitter-2025'],
      },
      {
        text: 'Una revista retiró un trabajo porque el diagnóstico no parecía validado y no estaba claro el permiso de las familias.',
        from: ['plos-retraction-2025'],
      },
      {
        text: 'Un equipo entrenó otro programa con la cara tapada en esas fotos. Acertó 0,776 con sólo el entorno, contra 0,869 con la foto entera.',
        from: ['molchanova-2026'],
      },
    ],
    limits: [
      'La prueba de la cara tapada es de un taller y nadie la repitió.',
      'Un buen estudio futuro, con diagnóstico hecho por especialistas, podría dar otro resultado.',
    ],
    team: 'No uses estas herramientas ni sus cifras. Revisá si una síntesis que citás incluye estos trabajos.',
    person: 'No subas la foto de un niño a una página que promete decir si tiene autismo.',
  },
  {
    id: 'depresion-cara',
    group: 'mira',
    title: 'Detectar depresión con un video de la cara',
    tried: 'laboratorio',
    short: 'Funciona en grupos de estudio. Baja mucho en la vida diaria.',
    shows: [
      {
        text: 'Seis estudios de video, juntos, dieron una sensibilidad de 0,83 y una especificidad de 0,75.',
        from: ['wang-multimodal-screening-meta-2025'],
      },
      {
        text: 'Con fotos del teléfono en la vida diaria, el acierto equilibrado fue 0,60. Tirar una moneda acierta la mitad de las veces.',
        from: ['nepal-moodcapture-2024'],
      },
      {
        text: 'Cuando datos de una misma persona pasan del entrenamiento a la prueba, el puntaje sube entre 27 y 33 puntos.',
        from: ['hamza-cherif-leakage-free-2026'],
      },
      {
        text: 'Una revisión concluye que la cara no alcanza para saber con seguridad qué siente alguien.',
        from: ['barrett-emotional-expressions-2019'],
      },
    ],
    limits: [
      'Muchos estudios repiten las mismas bases públicas de videos.',
      'No encontramos un producto autorizado que diagnostique depresión por la cara.',
    ],
    team: 'No lo uses para diagnosticar ni para descartar. Si participás de un estudio, pedí una prueba con personas de otro centro.',
    person: 'Una app que dice leer tu ánimo en una selfie puede equivocarse mucho. Lo que sentís vale más que ese número.',
  },
  {
    id: 'movimientos',
    group: 'mira',
    title: 'Medir movimientos que puede causar la medicación',
    tried: 'atencion',
    short: 'Es el uso de la cámara más cercano a la consulta. Las pruebas son de quienes venden el sistema.',
    shows: [
      {
        text: 'La discinesia tardía son movimientos involuntarios que pueden aparecer con antipsicóticos. En 69 videos de otra base, un programa tuvo un AUC de 0,854.',
        from: ['trosch-tdtect-external-2026'],
      },
      {
        text: 'Evaluadores entrenados coincidieron poco entre sí al mirar los mismos videos: kappa de 0,37.',
        from: ['sterns-tdtect-2025'],
      },
    ],
    limits: [
      'Los autores de los dos estudios tienen cargos o acciones en las empresas del sistema.',
      'Cerca de 8 de cada 10 personas de la prueba externa tenían el problema. En una consulta común son menos.',
    ],
    team: 'Puede servir para recordar el examen de movimientos. La escala y el examen clínico siguen siendo la referencia.',
    person:
      'Si tomás antipsicóticos y notás movimientos que no controlás, avisá a quien te los indicó. No dejes la medicación por tu cuenta.',
  },
  {
    id: 'psicosis-cara',
    group: 'mira',
    title: 'Medir la expresión en la psicosis',
    tried: 'laboratorio',
    short: 'Muestra diferencias entre grupos en una tarea. No sirve todavía para evaluar a una persona.',
    shows: [
      {
        text: 'Ante un video de humor, 48 personas con psicosis movieron menos la sonrisa que 40 personas sin ella.',
        from: ['jeganathan-facial-affect-2025'],
      },
      {
        text: 'En la vida diaria, 33 personas con esquizofrenia mostraron tanta emoción en la cara como 31 personas sin ella.',
        from: ['cowan-blunted-affect-2022'],
      },
      {
        text: 'En 46 pacientes sin antipsicóticos previos, los patrones de la cara se asociaron con la mejora después de 6 semanas.',
        from: ['ambrosen-first-episode-2025'],
      },
    ],
    limits: ['Son muestras chicas.', 'La medicación también puede cambiar la expresión.'],
    team: 'Puede ser una medida útil en un ensayo, siempre con la misma tarea y con el registro de la medicación.',
    person: 'Mostrar poca emoción en la cara no dice cuánto siente una persona.',
  },
  {
    id: 'camaras-en-salas',
    group: 'mira',
    title: 'Vigilar con cámaras en una sala de internación',
    tried: 'atencion',
    short: 'La evidencia es débil. La de cámaras con un programa que mide a la persona es toda de un producto.',
    shows: [
      {
        text: 'Una revisión reunió 32 estudios de vigilancia. Nueve trataban de cámaras con un programa que mide a la persona. Los nueve evaluaban el mismo producto y ocho declararon un conflicto de interés.',
        from: ['griffiths-revision-vigilancia-2024'],
      },
      {
        text: 'Una revista retiró en 2026 el estudio que calculaba un ahorro. La empresa había analizado los datos.',
        from: ['buckley-retractacion-2026'],
      },
      {
        text: 'En dos salas de personas con demencia, las caídas de noche en el dormitorio bajaron 48 %. No había grupo de comparación.',
        from: ['wright-caidas-demencia-2022'],
      },
      {
        text: 'Cuando un hospital inglés pidió permiso, aceptaron 16 de 38 pacientes.',
        from: ['leicestershire-piloto-2025'],
      },
      {
        text: 'En Uruguay, nueve salas de ASSE visitadas entre 2021 y 2023 tenían cámaras en los dormitorios. Ninguna pedía consentimiento. El informe no dice que usen IA.',
        from: ['inddhh-salas-asse-2024'],
      },
      {
        text: 'Existe una opción sin cámara. El programa Safewards cambia el trato en la sala: en un ensayo con 31 salas bajó 23,2 % las medidas de contención.',
        from: ['bowers-safewards-2015'],
      },
    ],
    limits: [
      'No encontramos un ensayo con sorteo de cámaras en salas de salud mental.',
      'La situación de las salas uruguayas pudo cambiar después de las visitas.',
    ],
    team: 'Compará primero con opciones sin cámara. Si igual la usás, pedí permiso escrito y una evaluación independiente.',
    person: 'Si estás internado o acompañás a alguien, preguntá si hay cámaras, quién ve las imágenes y cuándo se borran.',
  },
  {
    id: 'virtual-ansiedad',
    group: 'muestra',
    title: 'Tratar fobias y ansiedad con realidad virtual',
    tried: 'sorteo',
    short: 'Ayuda frente a no hacer nada. No mostró ser mejor que una buena terapia sin visor.',
    shows: [
      {
        text: 'Frente a no recibir tratamiento, el efecto fue grande en ansiedad social: g de 0,83.',
        from: ['zeka-metaanalisis-trastornos-2025'],
      },
      {
        text: 'En trastornos de ansiedad, sin contar las fobias a algo concreto, no hubo diferencia con la terapia sin visor. El g fue 0,083, con un intervalo de -0,13 a 0,30.',
        from: ['van-loenen-vr-tcc-2022'],
      },
      {
        text: 'En fobia social, enfrentar la situación real dio mejor resultado que el visor: g de -0,50.',
        from: ['wechsler-vr-vs-en-vivo-2019'],
      },
      {
        text: 'De 73 estudios, 45 no dicen nada de los efectos adversos, como el mareo.',
        from: ['lundin-efectos-adversos-2023'],
      },
    ],
    limits: [
      'Más de la mitad de los estudios tiene riesgo alto de sesgo, según la revisión más grande.',
      'La mayoría de estos programas sigue un guion y no usa IA.',
    ],
    team: 'Es una opción cuando la exposición real es difícil de organizar o la persona no la acepta. Preguntá por mareo y anotalo.',
    person: 'El visor no cura solo. Sirve dentro de un tratamiento, con ejercicios que aumentan de a poco.',
  },
  {
    id: 'aumentada-fobias',
    group: 'muestra',
    title: 'Tratar fobias con realidad aumentada',
    tried: 'sorteo',
    short: 'Promete en miedo a animales pequeños. Faltan estudios grandes y de otros problemas.',
    shows: [
      {
        text: 'La realidad aumentada agrega una imagen a lo que la persona ve. Una revisión encontró 13 estudios, 6 con sorteo, y 12 eran de fobias.',
        from: ['grimaldos-ar-revision-2025'],
      },
      {
        text: 'Una app de teléfono bajó el miedo ante una araña real más que no hacer nada: d de 0,57 en 66 personas.',
        from: ['zimmer-phobys-telefono-2021'],
      },
      {
        text: 'Al terminar el tratamiento, 71,0 % ya no tenía la fobia con la exposición real y 56,3 % con realidad aumentada. A los 6 meses eran 64,5 % y 62,5 %.',
        from: ['botella-ar-vs-en-vivo-2016'],
      },
      {
        text: 'En 36 pacientes con miedo a contaminarse, la realidad mixta no fue mejor que ejercicios guiados por ellos mismos. La mejora fue chica en los dos grupos.',
        from: ['miegel-realidad-mixta-toc-2025'],
      },
    ],
    limits: ['Una diferencia que no se ve en un estudio chico no prueba que las dos opciones sean iguales.'],
    team: 'Las personas la aceptan mejor que la exposición real. Puede ser un primer paso antes de ella.',
    person: 'Si el miedo a un animal te limita, existe tratamiento. Preguntá por la exposición gradual, con o sin pantalla.',
  },
  {
    id: 'virtual-psicosis',
    group: 'muestra',
    title: 'Tratar voces y miedo en la psicosis con un avatar o un visor',
    tried: 'sorteo',
    short: 'Baja un poco el malestar al terminar. En promedio, el efecto se achica en los seguimientos.',
    shows: [
      {
        text: 'En la terapia con avatar, la persona habla con una figura que representa la voz. Ocho ensayos dieron un efecto de g de -0,40 al terminar y de -0,25 después.',
        from: ['opper-avatar-metaanalisis-2026'],
      },
      {
        text: 'En un ensayo con 346 pacientes, un visor bajó la evitación a las 6 semanas. A las 26 semanas ya no había diferencia. Quienes evitaban más mantuvieron la mejora.',
        from: ['freeman-gamechange-2022'],
      },
      {
        text: 'Otro ensayo comparó el visor con una buena terapia para la paranoia. La diferencia fue de 2 %.',
        from: ['jeppesen-faceyourfears-2025'],
      },
      {
        text: 'Un ensayo informó seis eventos adversos graves que pudieron tener relación. Cinco fueron internaciones porque las voces empeoraron.',
        from: ['smith-challenge-2025'],
      },
    ],
    limits: [
      'El grupo de comparación casi siempre recibió la atención habitual: no se sabe cuánto ayuda el tiempo extra con un profesional.',
      'El fundador de la empresa que vende uno de los visores firma el ensayo de ese visor.',
    ],
    team: 'Ofrecelo sólo con un terapeuta formado y con un plan para el empeoramiento de las voces. Planeá sesiones de refuerzo.',
    person: 'No lo hagas solo en casa si escuchás voces. Hablá de esta opción con tu equipo.',
  },
  {
    id: 'gafas-autismo',
    group: 'muestra',
    title: 'Gafas que reconocen gestos para niños con autismo',
    tried: 'sorteo',
    short: 'Un ensayo chico mostró una mejora en una de cuatro medidas. Nadie la confirmó todavía.',
    shows: [
      {
        text: 'Las gafas dicen al niño qué emoción muestra la cara de otra persona. En 71 niños, la socialización subió 4,58 puntos más que con la terapia habitual.',
        from: ['voss-2019'],
      },
      {
        text: 'Una revisión de 19 estudios encontró que los adultos autistas prefieren metas de bienestar y seguridad. Ven mal entrenar el contacto visual.',
        from: ['nosova-2026'],
      },
    ],
    limits: [
      'Las familias sabían si tenían las gafas. Eso puede cambiar sus respuestas.',
      'Un autor fundó una empresa que vende productos de autismo.',
    ],
    team: 'Preguntá al niño y a la familia qué meta les importa antes de elegir una tecnología.',
    person: 'Aprender a leer caras no es la única meta posible. Importa que el niño esté bien y sea aceptado como es.',
  },
  {
    id: 'chatbots',
    group: 'conversa',
    title: 'Conversar con un chatbot sobre lo que te pasa',
    tried: 'sorteo',
    short: 'Algunos pueden bajar un poco los síntomas leves. No son seguros para una crisis.',
    shows: [
      {
        text: 'Una revisión reunió 20 ensayos de IA que escribe. En los seis que midieron depresión con el mismo cuestionario, bajó poco: g de -0,21. Con otro método de cálculo, el efecto puede ser cero. En ansiedad no hubo una diferencia clara.',
        from: ['xiao-genai-meta-2026'],
      },
      {
        text: 'La mayoría de esos ensayos, 70 %, tiene riesgo alto de sesgo.',
        from: ['xiao-genai-meta-2026'],
      },
      {
        text: 'De 212 ensayos de terapia digital, 76,9 % dejó afuera a personas con pensamientos o conductas suicidas.',
        from: ['jaroszewski-exclusion-riesgo-2026'],
      },
      {
        text: 'Una revisión de 29 estudios vio que los chatbots rara vez evalúan el riesgo y responden peor ante mensajes ambiguos.',
        from: ['kelly-respuestas-crisis-2026'],
      },
      {
        text: 'En un ensayo con 181 estudiantes de Argentina no se vio una diferencia. A la octava semana quedaba 39 % de quienes usaban el chatbot y 41 % del otro grupo.',
        from: ['klos-tess-argentina-2021'],
      },
    ],
    limits: ['No encontramos un ensayo hecho en Uruguay.', 'Casi ningún ensayo siguió a las personas más de tres meses.'],
    team: 'Preguntá si la persona usa un chatbot y para qué. Hablá de sus límites sin juzgar.',
    person: 'Si pensás en hacerte daño, llamá a una persona. No esperes la respuesta de un chatbot.',
  },
  {
    id: 'escribir-notas',
    group: 'conversa',
    title: 'Redactar la nota de la consulta',
    tried: 'atencion',
    short: 'Puede ahorrar tiempo. Hay que leer cada nota, porque omite e inventa datos.',
    shows: [
      {
        text: 'En un ensayo con 238 médicos de varias especialidades, un sistema bajó 9,5 % el tiempo de escribir. El otro no mostró un cambio claro.',
        from: ['lukac-escribas-2025'],
      },
      {
        text: 'Una auditoría pública de Ontario probó 20 sistemas. En 17 faltaron datos clave de salud mental y 9 inventaron información.',
        from: ['auditoria-ontario-escribas-2026'],
      },
    ],
    limits: ['El ensayo no era de psiquiatría.', 'La auditoría usó dos consultas simuladas por sistema.'],
    team: 'Pedí permiso antes de grabar. Revisá dosis, antecedentes y riesgo línea por línea antes de firmar.',
    person: 'Podés preguntar si una IA escucha la consulta. Podés pedir que no lo haga.',
  },
  {
    id: 'riesgo-suicidio',
    group: 'predice',
    title: 'Calcular el riesgo de suicidio',
    tried: 'atencion',
    short: 'No alcanza para decidir a quién atender. La mayoría de los avisos no son correctos.',
    shows: [
      {
        text: 'Una revisión de 53 estudios encontró que sólo entre 6 % y 17 % de los avisos son correctos. Concluye que no sirven para decidir a quién atender primero.',
        from: ['spittal-suicidio-algoritmos-2025'],
      },
      {
        text: 'Un programa de Estados Unidos se asoció con más planes de seguridad, menos internaciones y menos intentos registrados. No se vio una diferencia en las muertes. No hubo sorteo.',
        from: ['mccarthy-reach-vet-2021'],
      },
      {
        text: 'El comité de la guía inglesa pide no usar escalas de riesgo para decidir a quién se atiende. Propone mirar las necesidades de cada persona.',
        from: ['mughal-guia-nice-2023'],
      },
      {
        text: 'Uruguay financia un prototipo con el registro nacional de intentos. Su ficha no informa resultados.',
        from: ['anii-proyecto-ia-suicidio-2025'],
      },
      {
        text: 'Otros autores critican la base de la guía inglesa. Igual piden no usar estos modelos sin evaluarlos antes.',
        from: ['seyedsalehi-critica-nice-2026'],
      },
    ],
    limits: ['Un puntaje bajo no quiere decir que una persona esté a salvo.'],
    team: 'Evaluá necesidades y armá un plan de seguridad con cada persona. No uses un puntaje para negar una atención.',
    person: 'El suicidio se puede prevenir y no tiene una sola causa. Si te preocupa alguien, preguntale y acompañalo.',
  },
  {
    id: 'elegir-tratamiento',
    group: 'predice',
    title: 'Ayudar a elegir un tratamiento',
    tried: 'sorteo',
    short: 'Es el uso que calcula con mejor resultado en ensayos. Los resultados no son todos iguales.',
    shows: [
      {
        text: 'Con una herramienta que une datos y preferencias, dejó el antidepresivo 17 % de las personas. Con la atención habitual lo dejó 27 %. El ensayo tuvo 540 participantes.',
        from: ['cipriani-petrushka-2026'],
      },
      {
        text: 'Otro ensayo, con 951 pacientes, usó un cálculo para decidir el tipo de terapia. Mejoró 52,3 %, contra 45,1 % con el sistema por escalones.',
        from: ['delgadillo-atencion-estratificada-2022'],
      },
      {
        text: 'Un tercer ensayo no encontró diferencia en su medida principal: respondió 55,9 % con el programa y 51,8 % sin él.',
        from: ['browning-predict-2021'],
      },
    ],
    limits: [
      'En el ensayo de 540 personas faltan muchos datos y no hubo doble ciego. Sus autores dicen que eso limita el resultado.',
      'No encontramos una prueba con pacientes de Uruguay.',
    ],
    team: 'Es la línea que más conviene estudiar acá. Necesita datos locales y una decisión compartida con la persona.',
    person: 'Un cálculo puede ayudar a elegir. La decisión la tomás vos con quien te atiende.',
  },
  {
    id: 'recaidas',
    group: 'predice',
    title: 'Avisar de una recaída con el teléfono o el reloj',
    tried: 'laboratorio',
    short: 'Los estudios no dicen cuántas alarmas son falsas. Un ensayo no bajó las internaciones.',
    shows: [
      {
        text: 'De 52 estudios de recaídas, sólo 10 se probaron en otro grupo. Sólo 4 dijeron cuántas alarmas eran ciertas.',
        from: ['fang-recaida-sensores-2026'],
      },
      {
        text: 'Un ensayo con 98 personas con trastorno bipolar siguió sus datos con el teléfono. No bajó las reinternaciones.',
        from: ['faurholt-radmis-2021'],
      },
    ],
    limits: ['Una alarma falsa repetida cansa a la persona y al equipo.'],
    team: 'Antes de usarlo, definí quién responde a la alarma y en cuánto tiempo.',
    person: 'Anotar tu sueño y tu ánimo puede servirte para hablar en la consulta. Vos decidís con quién lo compartís.',
  },
];
export const usesIn = (group: UseGroup) => USES.filter((use) => use.group === group);

/** What we found of this in Uruguay. */
export const IN_URUGUAY: Said[] = [
  {
    text: 'El Estado financia un prototipo que busca predecir el riesgo de suicidio con el registro de intentos. Empezó en julio de 2025. Su ficha no informa resultados.',
    from: ['anii-proyecto-ia-suicidio-2025'],
  },
  {
    text: 'Estudiantes de UTEC presentaron tres prototipos para autismo: una historia clínica, un banco de pictogramas y un asistente con respuestas ya escritas. Usan datos inventados. El seguimiento de la mirada está por comenzar.',
    from: ['utec-autismo-prototipos-2026'],
  },
  {
    text: 'Un grupo probó realidad virtual para entender lo que otra persona piensa. Participaron seis personas autistas y tres usaron la aplicación.',
    from: ['franco-vr-autismo-2025'],
  },
  {
    text: 'Una persona de la Universidad Católica firma el estudio de una app de autismo probada en Estados Unidos con 620 niños. No encontramos una prueba de la app en Uruguay.',
    from: ['krishnappa-sensetoknow-hogar-2024'],
  },
  {
    text: 'En 55 familias uruguayas pasaron en promedio 20 meses entre la primera preocupación y el diagnóstico de autismo.',
    from: ['lamberti-2026'],
  },
];
