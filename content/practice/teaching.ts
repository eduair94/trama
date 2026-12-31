import type { Action } from './types';

export const TEACHING: Action[] = [
  {
    id: 'habilidades-ante-drogas',
    topic: 'estudiantes',
    title: 'Aplicar en clase el programa Mantente REAL en sexto año de escuela',
    firm: 'comparado',
    steps: [
      'Capacitar a los maestros de aula durante dos días antes de empezar el programa.',
      'Aplicar el programa en clase. No dejar la prevención sólo en un sitio web voluntario.',
      'Hacer una encuesta sobre consumo antes del programa y otra después. Comparar con grupos que no lo recibieron.',
      'Sumar a las familias y cuidar el vínculo entre docentes y estudiantes.',
    ],
    why: [
      {
        text: 'En 223 escolares de sexto año de seis escuelas públicas de Montevideo, el programa tuvo efectos favorables frente a escolares que no lo recibieron.',
        works: ['pubmed:41284177'],
      },
      {
        text: "Un ensayo probó keepin' it REAL en 316 estudiantes de 7.º grado de Montevideo. La frecuencia de consumo de alcohol y marihuana subió relativamente menos o bajó.",
        works: ['openalex:W2755608902'],
      },
      {
        text: 'Un sitio web voluntario en colegios privados de Montevideo no cambió la conducta de los adolescentes. Sólo entró el 21 % de los estudiantes.',
        works: ['openalex:W2020494035'],
      },
      {
        text: 'En 331 adolescentes de 12 a 15 años de liceos privados, la edad promedio del primer consumo de alcohol fue 12,8 años.',
        works: ['openalex:W2580897127'],
      },
    ],
    limits: [
      "Mantente REAL se probó en sexto año de pocas escuelas de Montevideo. Los autores limitan la conclusión a escuelas con características socioeconómicas similares. En primero de liceo se probó keepin' it REAL, en un ensayo de factibilidad, es decir, una primera prueba en pequeño.",
      'Sumar a las familias y cuidar el vínculo con docentes son propuestas de otros trabajos. En estas fichas no encontramos una prueba de esas medidas junto con el programa.',
      'Un registro de América Latina clasificó dos programas usados en Brasil como posiblemente dañinos. Evalúe toda adaptación local antes de extenderla.',
    ],
  },
  {
    id: 'talleres-de-emociones',
    topic: 'estudiantes',
    title: 'Ofrecer talleres de inteligencia emocional a adolescentes y medir sus resultados',
    firm: 'comparado',
    steps: [
      'Formar primero a los docentes que van a trabajar las emociones en el aula.',
      'Escribir la secuencia de los talleres y el objetivo de cada actividad.',
      'Medir inteligencia emocional (reconocer y manejar emociones), depresión, ansiedad y estrés antes y después de los talleres.',
      'Comparar, si puede, con un grupo que todavía no participó. Ofrecer después los talleres a ese grupo.',
    ],
    why: [
      {
        text: 'En estudiantes uruguayos de 16 a 18 años, participar en “Ni Silencio Ni Tabú” se asoció con menos estrés y ansiedad informados por ellos.',
        works: ['openalex:W7160135754'],
      },
      {
        text: 'Participar en “Ni Silencio Ni Tabú” también se asoció con más habilidades emocionales para vincularse y manejar el estrés.',
        works: ['openalex:W7160135754'],
      },
      {
        text: 'En Canelones, adolescentes probaron en clase actividades sobre emociones y atención plena (mindfulness). Las percibieron útiles, sobre todo para relacionarse con compañeros y amigos.',
        works: ['openalex:W4391894815'],
      },
      {
        text: 'Maestras de primaria de Uruguay dijeron que les falta formación para trabajar las emociones. Esa falta les genera incomodidad, miedo e incertidumbre.',
        works: ['UY_6a9e65de8e86c4aca8718cdac4c28165'],
      },
    ],
    limits: [
      'Los resultados de “Ni Silencio Ni Tabú” son preliminares y sus autores todavía hacen análisis. El programa de Canelones no tuvo grupo de comparación.',
      'La formación docente previa y la planificación con secuencia son propuestas. En estos trabajos no encontramos una prueba de su efecto.',
      'Un análisis de cinco guías de la enseñanza pública advierte que presentan a los estudiantes desde el riesgo. También critica que cada persona cargue con la responsabilidad por su control emocional.',
    ],
  },
  {
    id: 'detectar-malestar-liceal',
    topic: 'estudiantes',
    title: 'Detectar el malestar de liceales con cuestionarios breves y ofrecerles apoyo',
    firm: 'sugerido',
    steps: [
      'Acordar antes de preguntar quién acompaña a cada estudiante y a qué servicio de salud se deriva.',
      'Usar una escala estudiada en adolescentes de Montevideo, como la de bienestar PERMA de 20 preguntas o la BIEPS-J.',
      'Preguntar también por soledad, insomnio, estrés, violencia, ansiedad y depresión.',
      'Conversar con quien muestre malestar, mostrarle con quién puede contar y apoyarlo para que llegue a la consulta.',
    ],
    why: [
      {
        text: 'En 779 adolescentes de Montevideo, la escala PERMA de 20 preguntas midió mejor el bienestar que la versión original de 35.',
        works: ['openalex:W3112692243'],
      },
      {
        text: 'Un estudio con 547 liceales uruguayos encontró que un tercio tenía niveles significativos de síntomas. Los más frecuentes fueron depresión y ansiedad.',
        works: ['UY_9e3261e3f622f7441860c0447cdafc9e'],
      },
      {
        text: 'Una encuesta estudió a estudiantes de 13 a 17 años de Argentina, Bolivia y Uruguay. La soledad, el insomnio y la violencia se asociaron con más intentos de suicidio.',
        works: ['openalex:W4410420818', 'openalex:W7125668291'],
      },
      {
        text: 'En entrevistas, adolescentes de 15 a 18 años contaron que usaron la ayuda del entorno cuando percibieron apoyos. En algunos casos el liceo ayudó a derivar.',
        works: ['UY_f4fb6fd00af633642b438f0ab47e4872'],
      },
    ],
    limits: [
      'No encontramos trabajos que prueben si detectar con cuestionarios y ofrecer apoyo mejora la salud de los liceales.',
      'Un puntaje no es un diagnóstico. La BIEPS-J sirve más por su puntaje total, y un posible diagnóstico se confirma por otros medios.',
      'Las encuestas midieron en un solo momento. No permiten saber qué causa el malestar ni los intentos de suicidio.',
    ],
  },
  {
    id: 'acoso-escolar',
    topic: 'estudiantes',
    title: 'Acordar un protocolo contra el acoso que cuide a quien denuncia',
    firm: 'sugerido',
    steps: [
      'Medir el acoso con un cuestionario a los estudiantes. Registrar cuántos días lo sufre cada estudiante afectado.',
      'Escribir los pasos para responder a una denuncia, sin culpar al estudiante ni revelar su orientación sexual a la familia.',
      'Abordar juntos el acoso presencial y el digital, con testigos, familias y adultos del centro. Reforzar la presencia adulta en recreos, patio y cantina.',
      'Contactar a quien deja de asistir. Preguntar el motivo, averiguar si hubo acoso y ofrecer apoyo.',
    ],
    why: [
      { text: 'En dos liceos públicos de Montevideo, en promedio 10 % de los estudiantes sufría acoso.', works: ['openalex:W2294337075'] },
      {
        text: 'Una encuesta a 7.822 niños, niñas y adolescentes de Uruguay encontró que el acoso por internet se asocia fuertemente con el acoso cara a cara.',
        works: ['UY_9954931e118c3c6c9dc566b2be2c17da'],
      },
      {
        text: 'En adolescentes de cinco países, Uruguay entre ellos, más días de acoso se asociaron de forma más fuerte con pensamientos e intentos de suicidio.',
        works: ['pubmed:28076584'],
      },
      {
        text: 'Varones de Montevideo que sufrieron acoso homofóbico solían no pedir apoyo en el liceo. Desconfiaban de cómo se trataría el caso.',
        works: ['UY_d4ecab9c9ccf997157e3e4dbb87879f0', 'openalex:W3093609975'],
      },
    ],
    limits: [
      'No encontramos, entre estos trabajos, ninguno que haya probado este protocolo. No se sabe si reduce el acoso.',
      'Las entrevistas sobre acoso homofóbico son de 20 varones de Montevideo. Falta estudiar el interior, a adolescentes lesbianas y a personas trans.',
      'En un liceo de Montevideo, hablar del problema era la principal solución intentada. El autor la considera agotada.',
    ],
    read: [['/temas/bullying-que-hacer', 'Bullying: qué hacer']],
  },
  {
    id: 'violencia-en-el-barrio',
    topic: 'estudiantes',
    title: 'Formar a docentes para apoyar a adolescentes expuestos a violencia en su comunidad',
    firm: 'comparado',
    steps: [
      'Preparar a los docentes para aplicar un programa de 10 semanas con adolescentes expuestos a violencia en su comunidad.',
      'Trabajar en el programa los pensamientos, las emociones y las conductas ligados a la violencia.',
      'Considerar la exposición a la violencia cuando apoyen a estudiantes con bajo rendimiento en matemáticas.',
      'Prestar atención a posibles señales de maltrato en jóvenes que dejaron la educación formal y vuelven a un centro educativo.',
    ],
    why: [
      {
        text: 'En Montevideo, un estudio comparó a 16 participantes de un programa escolar con 58 personas sin el programa.',
        works: ['openalex:W4416015866'],
      },
      {
        text: 'Los participantes mostraron menos evitación, que es esquivar lo que recuerda la violencia. También bajó su exposición indirecta a la violencia, y esa baja seguía a los siete meses.',
        works: ['openalex:W4416015866'],
      },
      {
        text: 'En 110 adolescentes de primer año de liceo de Montevideo, la exposición a violencia en la comunidad se asoció con peor rendimiento en matemáticas.',
        works: ['UY_9a3fe28b7715695d09e80bafdcd7c5e0'],
      },
      {
        text: 'Una autora estudió a 10 jóvenes de un centro de educación no formal. Las entrevistas y los dibujos de muchos mostraron señales de posible abuso o maltrato.',
        works: ['UY_0b6863f95a943c8a5e81d016d1cfa90f'],
      },
    ],
    limits: [
      'El programa se probó con sólo 16 participantes. No se sabe si da el mismo resultado en otros centros.',
      'La comparación vale para el programa de 10 semanas. Nadie probó los pasos sobre matemáticas y sobre señales de maltrato.',
      'Una señal de posible maltrato no confirma que haya maltrato. El estudio que las describió fue reducido.',
    ],
  },
  {
    id: 'inclusion-en-el-aula',
    topic: 'estudiantes',
    title: 'Formar a todo el personal y reservar horas para coordinar la inclusión',
    firm: 'sugerido',
    steps: [
      'Organizar formación sobre autismo y discapacidad para todo el personal. Incluir a los docentes de educación física.',
      'Reservar horas de coordinación para planificar adecuaciones, que son cambios al programa de estudios para un estudiante.',
      'Escribir qué tareas corresponden al asistente personal y cuáles no. Compartir ese acuerdo con todo el equipo.',
      'Revisar con cada familia qué apoyos faltan y quién los coordina. Pedir a las autoridades los apoyos que falten.',
    ],
    why: [
      {
        text: 'En una escuela del interior, un estudio de 2026 encontró formación insuficiente sobre autismo y falta de protocolos, que son pautas escritas de actuación.',
        works: ['UY_ee73eb1f10e86b358d7fe02edadf9d33'],
      },
      {
        text: 'En una escuela de Montevideo, dos maestras especializadas atendían dieciséis situaciones y no alcanzaba. El equipo no tenía claro el rol del asistente personal.',
        works: ['UY_97ff9fd2b0df0a483cfe0d597073cd4d'],
      },
      {
        text: 'Cuatro maestras de estudiantes autistas de Montevideo pidieron equipos estables, tiempo para planificar, formación continua y grupos más chicos.',
        works: ['UY_d78803dc31e719d72e4aa5c906853a01'],
      },
      {
        text: 'En entrevistas a 12 padres y madres y a cuatro informantes clave, se señalaron servicios mal coordinados y falta de recursos para niños con autismo.',
        works: ['pubmed:42936085'],
      },
    ],
    limits: [
      'No encontramos, entre estos trabajos, uno que haya probado estas medidas juntas. No se sabe cuánto mejoran la inclusión.',
      'Varios estudios son de una sola escuela o de pocas personas. Sus resultados no representan a todos los centros del país.',
      'La formación sola puede no alcanzar. Los docentes también reclamaron más personal y materiales.',
    ],
  },
  {
    id: 'apoyo-en-la-universidad',
    topic: 'universidad',
    title: 'Detectar el consumo riesgoso de alcohol en universitarios y ofrecer apoyo psicológico',
    firm: 'sugerido',
    steps: [
      'Invitar a los estudiantes que toman alcohol a responder el B-YAACQ, un cuestionario de 24 preguntas de sí o no.',
      'Ofrecer una conversación a quienes tengan 5 puntos o más. Ese puntaje es una señal, no un diagnóstico.',
      'Preguntar si la persona consume para sobrellevar el malestar. Preguntar también por la soledad y por el rendimiento académico.',
      'Informar dónde pedir apoyo psicológico. Incluir la línea *1020, que orienta ante un consumo que causa daño.',
    ],
    why: [
      {
        text: 'En Uruguay, el corte de 5 puntos clasificó bien al 83,8 % de los universitarios que habían tomado alcohol en el último mes.',
        works: ['pubmed:37518059'],
      },
      {
        text: 'En universitarios de siete países que consumían alcohol y marihuana, tener menos autocontrol se asoció con más problemas. Consumir para lidiar con el malestar explicó parte de ese vínculo.',
        works: ['pubmed:38975594'],
      },
      {
        text: 'En estudiantes de Medicina de la Udelar, la disconformidad con el rendimiento fue lo que más se asoció con síntomas de depresión.',
        works: ['spu:2024-prevalencia-de-depresion-en-estudiantes-de-facultad-de'],
      },
      {
        text: 'En 2020, la soledad se asoció con más ansiedad y depresión en 7.539 universitarios de seis países, incluido Uruguay.',
        works: ['openalex:W4391185720'],
      },
    ],
    limits: [
      'No encontramos una prueba de estos pasos juntos. No se sabe si reducen el consumo o el malestar.',
      'La muestra uruguaya del B-YAACQ fue pequeña y de más edad que las otras. El corte de 5 puntos se debe usar con cautela.',
      'Un sitio web voluntario de prevención no cambió la conducta de adolescentes en colegios privados de Montevideo. Sólo entró el 21 % de los invitados.',
    ],
  },
  {
    id: 'practicas-con-pacientes',
    topic: 'universidad',
    title: 'Incluir en las carreras de salud prácticas supervisadas con pacientes y con la comunidad',
    firm: 'probado',
    steps: [
      'Incluir en Medicina una pasantía en psiquiatría con taller y contacto con pacientes.',
      'Sumar estudiantes a actividades comunitarias o talleres de lectura con personas internadas, junto con docentes.',
      'Trabajar en la práctica la comunicación, el estigma (prejuicios) y la atención en policlínicas.',
      'Antes de cada taller, discutir en el equipo cómo no presentar a las personas internadas como “lo otro”.',
    ],
    why: [
      {
        text: 'En Montevideo, estudiantes de Medicina mostraron menos estigma al final de una pasantía en psiquiatría. El cambio apareció en seis de diez frases.',
        works: ['UY_1ee8d1588a288823f66be83686bdc974'],
      },
      {
        text: 'En una pasantía en psiquiatría, los estudiantes de Medicina que consultarían con un psiquiatra si lo necesitaran pasaron de 81 % a 94,4 %.',
        works: ['UY_1ee8d1588a288823f66be83686bdc974'],
      },
      {
        text: 'En una encuesta a 125 médicos de familia de ASSE, el 74 % dijo sentir incomodidad o inseguridad al atender problemas de salud mental.',
        works: ['UY_e5d25be36d74dd0e4a9a6b350e3c2c83'],
      },
      {
        text: 'En una campaña sobre duelo por suicidio, los estudiantes dieron información y apoyo. Según los autores, eso favoreció su aprendizaje con la comunidad.',
        works: ['openalex:W7248866015'],
      },
    ],
    limits: [
      'La pasantía no tuvo grupo de comparación ni usó un cuestionario ya probado. Al final respondieron menos estudiantes, quizás los más interesados.',
      'No encontramos una prueba del conjunto de estos pasos. La discusión previa en el equipo es una propuesta de un autor.',
      'Un taller con personas internadas puede reforzar la idea de que son “lo otro”. El autor lo señala como un reto.',
    ],
  },
  {
    id: 'cuidar-a-docentes',
    topic: 'docentes',
    title: 'Ofrecer a docentes un programa de bienestar y un espacio grupal estable',
    firm: 'probado',
    steps: [
      'Preguntar a los docentes qué los desgasta: carga horaria, tareas administrativas, supervisión, reconocimiento y apoyo de la dirección.',
      'Ofrecer un programa voluntario de nueve semanas de mindfulness (atención al presente sin juzgar) y autocompasión (tratarse con amabilidad).',
      'Abrir un espacio grupal estable para hablar del trabajo y pensar propuestas. Adaptarlo a cada centro.',
      'Usar esas respuestas y propuestas para reducir tareas administrativas y reforzar el apoyo de dirección e inspección.',
    ],
    why: [
      {
        text: 'Un estudio sorteó a maestras voluntarias entre autocompasión y yoga. Con autocompasión, el corazón se recuperó más rápido tras una prueba de estrés.',
        works: ['UY_9e8245e31828485a194c39474090cd73'],
      },
      {
        text: 'Unas maestras practicaron autocompasión y otras, yoga. Las de los dos grupos informaron menos estrés y más bienestar al terminar.',
        works: ['UY_9e8245e31828485a194c39474090cd73'],
      },
      {
        text: 'En educación inicial de Montevideo, los docentes valoraron los espacios de autocuidado porque les permitían ir más allá del desahogo y pensar propuestas.',
        works: ['openalex:W1914964840'],
      },
      {
        text: 'Un estudio encuestó a 504 docentes de primaria y media e hizo 8 grupos de conversación. La sobrecarga se asoció con tareas sociales, tareas administrativas y falta de formación.',
        works: ['UY_c97bf81bf408452787aa49168aecb21d'],
      },
    ],
    limits: [
      'El programa no superó al yoga en todas las medidas. Los grupos eran chicos y muchas maestras abandonaron.',
      'No encontramos una prueba de los cuatro pasos juntos. Tampoco se probó reducir tareas administrativas ni reforzar el apoyo de dirección e inspección.',
      'Un estudio con maestras de primaria concluye que regular mejor las emociones no alcanza frente al desgaste. También hay que atender las condiciones de trabajo.',
    ],
  },
];
