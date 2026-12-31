import type { Action } from './types';

export const HOME: Action[] = [
  {
    id: 'avisos-suicidio',
    topic: 'suicidio',
    title: 'Tomar en serio todo aviso de suicidio y buscar ayuda profesional enseguida',
    firm: 'sugerido',
    steps: [
      'Escuchá a la persona que avisa. Tomá en serio el aviso, tenga la edad que tenga.',
      'Preguntale si tuvo antes un intento de suicidio.',
      'Preguntale por su salud, por la soledad y por hechos difíciles recientes, como una separación o violencia en la familia.',
      'Llamá enseguida a un servicio de salud y pedí ayuda profesional. Contá el aviso y los intentos anteriores.',
    ],
    why: [
      {
        text: 'Un estudio en Uruguay revisó registros policiales de personas mayores que murieron por suicidio. El 20,1 % había comunicado su intención.',
        works: ['researchgate:346057495'],
      },
      {
        text: 'Un estudio reconstruyó las 38 muertes por suicidio de personas de hasta 19 años en Uruguay en 2002. En 18 casos hubo avisos.',
        works: ['openalex:W1948952269'],
      },
      {
        text: 'De las 38 personas de hasta 19 años que murieron por suicidio en Uruguay en 2002, 30 no recibían tratamiento psiquiátrico ni psicológico.',
        works: ['openalex:W1948952269'],
      },
      {
        text: 'En Montevideo se estudiaron jóvenes con consumo problemático de drogas que murieron por suicidio. Había avisado el 22,6 % de los hombres.',
        works: ['UY_604299672cd226bc270a8ca74e07cbc0'],
      },
    ],
    limits: [
      'Ninguno de estos trabajos probó si responder así a un aviso evita muertes.',
      'Los trabajos estudiaron a personas que murieron. No dicen cuántas personas avisan y siguen con vida.',
      'Muchas muertes no tuvieron un aviso registrado. La falta de aviso no significa que no haya riesgo.',
    ],
    read: [['/que-hacer/ideas-de-morir', 'Ideas de morir: qué hacer, paso a paso']],
  },
  {
    id: 'vinculo-adolescentes',
    topic: 'crianza',
    title: 'Conversar con tus hijos adolescentes y mostrarles con quién pueden contar',
    firm: 'sugerido',
    steps: [
      'Conversá con tu hijo o hija. Escuchá, mostrale afecto y decile que es una persona valiosa.',
      'Apoyá las actividades recreativas que ya hace o que quiere hacer.',
      'Prestá atención si pasa por un conflicto, una pérdida, soledad, acoso entre pares o preocupaciones que le quitan el sueño.',
      'Decile con qué adultos puede contar. Si necesita consultar, acompañalo a la consulta y durante el tratamiento.',
    ],
    why: [
      {
        text: 'Una encuesta estudió a estudiantes de 13 a 17 años de Argentina, Bolivia y Uruguay. La buena relación con sus padres o cuidadores se asoció con menos intentos de suicidio.',
        works: ['openalex:W4410420818', 'openalex:W7125668291'],
      },
      {
        text: 'Una encuesta estudió a 107 adolescentes de un centro de salud público de Uruguay. Sentirse valioso y hacer actividades recreativas se asociaron con menor riesgo de intento de suicidio.',
        works: ['openalex:W7115935083'],
      },
      {
        text: 'En entrevistas, adolescentes de 15 a 18 años contaron cómo llegaron a la consulta psicológica. Usaron la ayuda de su entorno cuando percibieron que había apoyos.',
        works: ['UY_f4fb6fd00af633642b438f0ab47e4872'],
      },
      {
        text: 'Un trabajo entrevistó a 16 adolescentes mujeres que terminaron su psicoterapia tras un intento de suicidio. Todas tenían un adulto de referencia que las apoyaba.',
        works: ['openalex:W3169756580'],
      },
    ],
    limits: [
      'Ninguno de estos trabajos probó si estos pasos reducen los intentos de suicidio. Las encuestas muestran cosas que aparecen juntas, no causas.',
      'El suicidio tiene muchas causas. Un buen vínculo no descarta el riesgo, y un intento de suicidio no indica que la familia tenga la culpa.',
      'Algunas adolescentes callaron ideas de suicidio por miedo a otra internación. Si tu hijo o hija habla de suicidio o tuvo un intento, consultá enseguida a un servicio de salud.',
    ],
    read: [['/trastornos/infancia-y-adolescencia', 'Salud mental en la niñez y la adolescencia']],
  },
  {
    id: 'hablar-de-drogas',
    topic: 'crianza',
    title: 'Hablar de drogas con tus hijos adolescentes temprano y sin condenar',
    firm: 'sugerido',
    steps: [
      'Conversá con tus hijos adolescentes sobre alcohol, tabaco, marihuana y cigarrillo electrónico antes de que empiecen a consumir.',
      'Revisá con los otros adultos de la casa qué consumen ustedes. Incluí ese tema en la charla.',
      'Hablá del consumo como un tema de salud. No lo trates como un vicio.',
      'Llamá a la línea *1020 para orientarte si un consumo ya causa daño.',
    ],
    why: [
      {
        text: 'Una encuesta de 2021 reunió 1.517 respuestas sobre jóvenes de 15 a 21 años de Uruguay. El 66 % dijo que la marihuana perjudica la salud.',
        works: ['researchgate:385884283'],
      },
      {
        text: 'Una encuesta de 2021 sobre jóvenes de 15 a 21 años miró también el consumo de los adultos a cargo. El consumo del joven se asoció con que un adulto consuma o haya consumido lo mismo.',
        works: ['researchgate:385884283'],
      },
      {
        text: 'Una revisión de publicaciones sobre adolescencia sostiene que un inicio más tardío del consumo va junto con menos daño y menos riesgo de dependencia.',
        works: ['openalex:W7252764762'],
      },
      {
        text: 'Un texto de reflexión sobre adicciones plantea que la condena social provoca vergüenza y lleva a ocultar el problema.',
        works: ['openalex:W1518111789'],
      },
    ],
    limits: [
      'Ninguno de estos trabajos probó si estas charlas en familia retrasan o reducen el consumo.',
      'La encuesta muestra que el consumo de adultos y jóvenes aparece junto. No muestra que uno cause el otro.',
      'La idea sobre la vergüenza es la opinión de un texto de 2013. Ese texto no describe un estudio propio.',
    ],
    read: [['/adicciones/familiares', 'Si alguien de tu familia consume']],
  },
  {
    id: 'repartir-el-cuidado',
    topic: 'cuidar',
    title: 'Repartir en familia las tareas de cuidado y preguntar cómo está quien cuida',
    firm: 'sugerido',
    steps: [
      'Conversá en tu casa quién hace cada tarea de cuidado y de crianza. Incluí a los varones en el reparto.',
      'Preguntale a quien cuida cómo está de ánimo, de salud y de cansancio. Ofrecele escucha y compañía.',
      'Preguntales también a los adolescentes y jóvenes si empezaron a cuidar a un familiar mayor o enfermo.',
      'Si crían a un niño con autismo, acérquense a una asociación de padres para compartir experiencias.',
    ],
    why: [
      {
        text: 'Un estudio siguió a jóvenes de Uruguay entre 2018 y 2022. Cuidar sin pago a otras personas se asoció con peor salud mental.',
        works: ['openalex:W7214917284'],
      },
      {
        text: 'En entrevistas de Montevideo y Córdoba, mujeres jóvenes con personas a cargo describieron sobrecarga. Les costaba repartir las tareas de cuidado.',
        works: ['UY_5a01aedc525bdbc07e58d2e450069125'],
      },
      {
        text: 'Una encuesta a 16.059 madres y padres de 36 países midió el agotamiento en la crianza. Compartir poco las tareas se relacionó con más agotamiento.',
        works: ['pubmed:37195293'],
      },
      {
        text: 'En Uruguay, siete madres de niños con autismo eran las principales cuidadoras. Postergaban su propia salud y encontraban apoyo en una asociación de padres.',
        works: ['UY_462e179ee0c895138f75bc4553b3ce23'],
      },
    ],
    limits: [
      'Ninguno de estos trabajos probó si repartir las tareas o preguntar cómo está quien cuida mejora la salud mental.',
      'Los estudios con entrevistas incluyeron a pocas personas. Dos de ellos no recogieron cómo viven el cuidado los varones o los padres.',
      'En el estudio de 36 países, todo lo analizado explicó sólo el 7 % de las diferencias en agotamiento. Hay otros factores.',
    ],
    read: [['/trastornos/cuidar-a-alguien', 'Cuidar a alguien: ayuda para quien cuida']],
  },
  {
    id: 'apoyar-sin-sobreproteger',
    topic: 'cuidar',
    title: 'Preguntarle a tu familiar enfermo qué ayuda quiere, sin hacer todo por él',
    firm: 'sugerido',
    steps: [
      'Ofrecele compañía y escuchalo con comprensión. Preguntale qué ayuda quiere y qué prefiere hacer solo.',
      'Conversen en familia cómo apoyarlo sin sobreprotegerlo, es decir, sin hacer por él lo que quiere y puede hacer.',
      'Prestá atención a la tristeza y al insomnio, aunque diga que está bien. Si aparecen, proponele consultar al equipo de salud.',
      'Preguntale si quiere estudiar, trabajar o retomar otra actividad. Apoyá el proyecto que él elija.',
    ],
    why: [
      {
        text: 'Siete mujeres de Montevideo contaron su vida un año después de un tratamiento del corazón. Sintieron apoyo familiar, pero también sobreprotección y dependencia.',
        works: ['UY_d6a7f9c87430017fb87ace3b7c3a3588'],
      },
      {
        text: 'En entrevistas a 10 personas con dolor crónico de Montevideo, el apoyo y la comprensión del entorno aparecieron como ayudas.',
        works: ['UY_3e2f0961eceaf2ed58619ea802a252b1'],
      },
      {
        text: 'Un estudio de 2010 encuestó a 36 personas con ostomía, una abertura quirúrgica para eliminar heces u orina. Doce tenían depresión, y el 42 % de ellas no lo sabía.',
        works: ['openalex:W3013559717'],
      },
      {
        text: 'Doce personas internadas por un intento de suicidio destacaron, para reponerse, la atención de calidad, el apoyo familiar y los proyectos, como estudiar o trabajar.',
        works: ['UY_ea0ca8c3121e7815485b7f0f0abbc639'],
      },
    ],
    limits: [
      'Nadie probó esta acción completa en estos trabajos. La sugieren entrevistas y encuestas a grupos chicos o de un solo lugar.',
      'Los trabajos no dicen cuánta ayuda es demasiada. Eso puede cambiar con cada persona y cada momento.',
      'El apoyo de la familia no reemplaza la atención de salud. Los cambios en el tratamiento los decide la persona junto con su médico. Si habla de suicidio, no lo dejes solo y pedí ayuda urgente.',
    ],
    read: [['/familias', 'Guía para familias']],
  },
  {
    id: 'acompanar-el-duelo',
    topic: 'cuidar',
    title: 'Escuchar sin juzgar a quien está en duelo y nombrar a quien murió',
    firm: 'sugerido',
    steps: [
      'Acercate desde el comienzo del duelo y ofrecé tu compañía, también si sos amigo y no familiar.',
      'Preguntale si quiere hablar de quien murió. Escuchá sin juzgar y sin buscar culpables.',
      'Nombrá a quien murió sin vergüenza, también si fue una muerte por suicidio.',
      'Respetá los objetos y los rituales que la persona usa para seguir unida a quien murió.',
    ],
    why: [
      {
        text: 'Un estudio entrevistó en Uruguay a diecinueve personas que perdieron a alguien por suicidio. La vergüenza se relacionó con el temor al juicio ajeno, sobre todo al comienzo.',
        works: ['openalex:W7252802039'],
      },
      {
        text: 'Quienes perdieron a alguien por suicidio con frecuencia callaban o suavizaban lo que pasó ante el juicio de otros.',
        works: ['openalex:W7252802039'],
      },
      {
        text: 'Un estudio entrevistó en Uruguay a treinta personas en duelo. Encontraban refugio en la compañía de otros, por lo general amigos que no son familiares.',
        works: ['UY_63edbbc1a82a2c6c3ed7ccffcf6ce6a2'],
      },
      {
        text: 'Las personas en duelo entrevistadas necesitaban hablar de la muerte y valoraban los rituales. El lazo con quien murió podría seguir sin ser un obstáculo para la vida.',
        works: ['UY_63edbbc1a82a2c6c3ed7ccffcf6ce6a2'],
      },
    ],
    limits: [
      'Nadie probó estos pasos en los trabajos que leímos. No sabemos cuánto alivian el duelo.',
      'Los dos estudios se basan en entrevistas a pocas personas. La idea de nombrar sin vergüenza a quien murió por suicidio es opinión del autor de un ensayo.',
      'El duelo puede venir con dolores, falta de sueño o problemas para alimentarse. Tu compañía no reemplaza la consulta con un profesional de la salud.',
    ],
    read: [['/trastornos/duelo', 'Duelo: por dónde empezar']],
  },
  {
    id: 'memoria-consultar',
    topic: 'vejez',
    title: 'Consultar al médico ante los primeros cambios de memoria, conducta o lenguaje',
    firm: 'sugerido',
    steps: [
      'Prestá atención a cambios nuevos en la memoria, el ánimo, la conducta, el lenguaje o los vínculos de tu familiar.',
      'No des por hecho que las fallas de memoria son parte de envejecer.',
      'Pedí una consulta médica pronto, ante los primeros cambios.',
      'Contale al médico qué cambios viste y cuándo empezaron.',
    ],
    why: [
      {
        text: 'En Uruguay, un estudio entrevistó a 116 familiares que cuidaban a personas con demencia. Pasaron en promedio 35 meses entre los primeros síntomas y el diagnóstico.',
        works: ['researchgate:269875483'],
      },
      {
        text: 'Una de las principales demoras en el diagnóstico de demencia ocurrió al reconocer los primeros síntomas y actuar.',
        works: ['researchgate:269875483'],
      },
      {
        text: 'Una revisión de 322 artículos trató la demencia frontotemporal en América Latina, que cambia la conducta o el lenguaje. Sugiere que familias y médicos generales de la región no la reconocen.',
        works: ['pubmed:34552552'],
      },
      {
        text: 'Un trabajo de 2000 sobre América Latina describió que muchos médicos generales asociaban las fallas de memoria con envejecer. Las personas llegaban tarde al especialista.',
        works: ['openalex:W3044180454'],
      },
    ],
    limits: [
      'Ninguno de estos trabajos probó si consultar antes acorta la demora o mejora la vida de la persona.',
      'Las fechas del estudio uruguayo dependen de la memoria de los familiares y pueden ser imprecisas.',
      'Un cambio de memoria, conducta o lenguaje no alcanza para saber si hay demencia. Eso lo evalúa el médico.',
    ],
    read: [['/trastornos/demencias-y-alzheimer', 'Demencias: señales y dónde consultar']],
  },
  {
    id: 'ver-gente-y-moverse',
    topic: 'vejez',
    title: 'Mantener el movimiento y el contacto con familiares y amigos, también en períodos de aislamiento',
    firm: 'sugerido',
    steps: [
      'Caminá o hacé ejercicio, y seguí en contacto con otras personas, en persona o por internet.',
      'Preguntales a tus familiares y amigos mayores qué actividades disfrutan, e invitalos a hacerlas.',
      'Incluí a la persona con demencia en las actividades de la casa. Con una persona con autismo, mantené los paseos.',
      'Prestá atención a señales de depresión en personas mayores sin pareja que viven solas.',
    ],
    why: [
      {
        text: 'En Uruguay, una encuesta a 511 personas relacionó dejar la actividad física durante el distanciamiento por covid-19 con un peor bienestar mental.',
        works: ['researchgate:370197604'],
      },
      {
        text: 'En una encuesta a 440 adultos de Uruguay, las personas con más participación social tendieron a tener menos síntomas de depresión.',
        works: ['openalex:W4283794548'],
      },
      {
        text: 'En Montevideo, 11 personas mayores con demencia fueron entrevistadas. Reclamaron seguir en las actividades de la casa o sociales.',
        works: ['UY_cf5b72d67955e48f23c2955de1663e4f'],
      },
      {
        text: 'En siete ciudades, entre ellas Montevideo, las personas mayores sin pareja tenían más síntomas de depresión que las personas en pareja.',
        works: ['openalex:W2887873608'],
      },
    ],
    limits: [
      'Ninguno de estos trabajos probó si estas acciones mejoran la salud mental. Las encuestas muestran relaciones, no causas.',
      'Los datos sobre personas mayores sin pareja son del año 2000. Pueden no reflejar la situación actual.',
      'En la encuesta a 440 adultos, el uso de tecnologías no mostró relación con los síntomas de estrés postraumático. Ese estrés es un malestar que puede aparecer ante situaciones muy estresantes.',
    ],
    read: [['/trastornos/personas-mayores-y-soledad', 'Personas mayores y soledad']],
  },
  {
    id: 'voluntad-anticipada',
    topic: 'vejez',
    title: 'Preguntar temprano a la persona mayor qué quiere y dejarlo dicho',
    firm: 'sugerido',
    steps: [
      'Preguntale qué quiere para sus cuidados, su tratamiento, su alimentación y el final de su vida. Escuchá su respuesta.',
      'Consultá con un escribano cómo dejar dicho quién le dará apoyo y cómo administrar sus bienes.',
      'Hacela participar en la decisión antes de un ingreso a una residencia.',
      'Contale al equipo de salud lo que la persona expresó y quién es el cuidador responsable.',
    ],
    why: [
      {
        text: 'Una investigadora entrevistó a 11 personas mayores con demencia en Montevideo. Pidieron que las tomaran en cuenta y casi no hablaron de su futuro.',
        works: ['UY_cf5b72d67955e48f23c2955de1663e4f'],
      },
      {
        text: 'Quienes conocían su diagnóstico no habían recibido una explicación ni asesoramiento sobre la enfermedad.',
        works: ['UY_cf5b72d67955e48f23c2955de1663e4f'],
      },
      {
        text: 'Un escribano analizó las normas uruguayas. Sostiene que los apoyos que la persona decide por anticipado deben tener prioridad sobre los que se establecen después.',
        works: ['openalex:W7220534234'],
      },
      {
        text: 'Una revisión con un caso de demencia avanzada plantea considerar la voluntad anticipada, oral o escrita. La voluntad anticipada es lo que la persona expresó antes.',
        works: ['UY_1853188e3c4b956c3d98d73ae653a0ec'],
      },
    ],
    limits: [
      'Ninguno de estos trabajos probó si esta conversación anticipada mejora los cuidados o las decisiones.',
      'La propuesta de participar antes del ingreso sale de una sola residencia, en General Pueyrredón. Allí las personas con demencia no contaron directamente su experiencia.',
      'Esta conversación no reemplaza la consulta médica. No cambies la alimentación ni el tratamiento sin hablar con el equipo de salud.',
    ],
  },
  {
    id: 'antes-de-una-terapia',
    topic: 'cuidar',
    title: 'Preguntar por la formación, las técnicas y los plazos antes de empezar una terapia',
    firm: 'sugerido',
    steps: [
      'Antes de empezar, preguntale al profesional en qué corrientes se formó y qué técnicas usa.',
      'Preguntale qué cambios espera, en qué plazo y qué estudios respaldan la propuesta.',
      'Pedile que te explique con palabras claras lo que no entiendas. La ley reconoce tu derecho a recibir información comprensible.',
      'Compará lo que leas en internet con lo que dicen especialistas, organizaciones u otras familias.',
    ],
    why: [
      {
        text: 'Un estudio entrevistó a 24 licenciados en Psicología de Uruguay. Todos se habían formado en más de una corriente psicológica y en varias técnicas.',
        works: ['openalex:W7112865355'],
      },
      {
        text: 'Un trabajo revisó 50 páginas web y 23 perfiles de redes de profesionales de la psicología. Encontró propuestas que van desde trauma hasta astrología.',
        works: ['openalex:W7136061146'],
      },
      {
        text: 'En equinoterapia (terapia con caballos) para niños con autismo, la mayoría de 16 centros uruguayos espera efectos entre los 6 y 12 meses.',
        works: ['openalex:W4410084476'],
      },
      {
        text: 'Un estudio entrevistó a 12 madres y padres de personas con autismo. Internet les resolvía dudas, pero la información sin control puede ser peligrosa.',
        works: ['openalex:W3093511679'],
      },
    ],
    limits: [
      'Nadie probó si hacer estas preguntas ayuda a elegir mejor una terapia.',
      'Los estudios sobre las propuestas de psicólogos no dicen cuáles funcionan. Un relato o un puntaje de estrellas en una red social no alcanza para saberlo.',
      'Los estudios sobre equinoterapia en niños con autismo son limitados. Si ya hacés un tratamiento, hablá con tu médico antes de cambiarlo o dejarlo.',
    ],
    read: [['/consulta', 'Cómo preparar la consulta']],
  },
];
