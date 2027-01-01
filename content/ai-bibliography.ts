/*
 * What to read before a thesis about this, chosen by hand among the sources we read. `why` says what each one is good for
 * in a thesis, not what it found: that is in `ai-uses.ts`. The data to cite it (authors, journal, DOI) come from
 * `ai-references.json`, which a program takes from Crossref.
 */
export interface Reading {
  /** In `content/ai-references.json`. */
  id: string;
  why: string;
}
export interface Shelf {
  id: string;
  title: string;
  about: string;
  readings: Reading[];
}

export const SHELVES: Shelf[] = [
  {
    id: 'primero',
    title: 'Para leer primero',
    about: 'Seis lecturas para saber qué falla en el campo antes de elegir una pregunta.',
    readings: [
      {
        id: 'meehan-modelos-psiquiatria-2022',
        why: 'Cuenta los errores de 308 modelos de psiquiatría. Sirve de lista de lo que tu tesis no puede repetir.',
      },
      {
        id: 'chekroud-generalizacion-ilusoria-2024',
        why: 'Muestra modelos que aciertan en su ensayo y fallan en otro. Es la razón para probar con personas nuevas.',
      },
      { id: 'barrett-emotional-expressions-2019', why: 'Discute si una cara dice una emoción. Leelo antes de medir gestos.' },
      { id: 'guan-facial-critical-review-2026', why: 'Revisa el análisis de la cara en salud mental y sus tres límites más comunes.' },
      {
        id: 'grimaldos-ar-revision-2025',
        why: 'Reúne los ensayos de realidad aumentada en ansiedad. Muestra qué condiciones nadie probó.',
      },
      { id: 'mandal-datasets-clinicos-2025', why: 'Compara las bases de datos clínicas y muestra que América del Sur casi no está.' },
    ],
  },
  {
    id: 'infancia',
    title: 'IA que mira: autismo e infancia',
    about: 'Es el área con más estudios y con más trabajos retirados.',
    readings: [
      {
        id: 'perochon-2023',
        why: 'Un buen ejemplo de tablas por sexo, grupo étnico y frecuencia real. Compará su resumen con su tabla 2.',
      },
      { id: 'krishnappa-babu-2024', why: 'La misma app usada en casa. Sirve para pensar un estudio a distancia.' },
      { id: 'jones-2023', why: 'Un diseño con varios centros y especialistas que no ven el resultado del aparato.' },
      { id: 'franco-2023', why: 'Un equipo repite su propio estudio y el acierto cae. Modelo de honestidad para una tesis.' },
      { id: 'segado-2026', why: 'Plan registrado antes de empezar, código abierto y una prueba cerrada hasta el final. Copiá ese orden.' },
      {
        id: 'molchanova-2026',
        why: 'Tapa la cara, entrena otro programa con el resto y mide cuánto acierta. Es un control barato que podés repetir.',
      },
      { id: 'bekele-2027', why: 'Revisa 171 estudios con datos de la cara. Ayuda a no usar una base que ya se sabe mala.' },
      { id: 'hollis-2018', why: 'Un ensayo que mide si un informe ayuda a decidir antes. Muestra una medida útil distinta del acierto.' },
    ],
  },
  {
    id: 'animo',
    title: 'IA que mira: ánimo, psicosis y movimiento',
    about: 'Los estudios son chicos. Hay pocas pruebas con personas de otro lugar.',
    readings: [
      {
        id: 'wang-multimodal-screening-meta-2025',
        why: 'Junta los estudios de depresión con cara, voz y texto. Da una cifra para comparar la tuya.',
      },
      { id: 'nepal-moodcapture-2024', why: 'Fotos del teléfono en la vida diaria. Muestra cuánto baja el acierto fuera del laboratorio.' },
      { id: 'ambrosen-first-episode-2025', why: 'Mide la expresión durante el tratamiento de un primer episodio de psicosis.' },
      {
        id: 'trosch-tdtect-external-2026',
        why: 'Prueba un modelo ajeno con otros videos. Es el tipo de estudio que una tesis puede hacer.',
      },
      { id: 'jiang-unfairness-2024', why: 'Enseña a medir si un modelo acierta distinto según el grupo.' },
      { id: 'bondarenko-rppg-bias-2025', why: 'Explica por qué medir el pulso con una cámara falla más en pieles oscuras.' },
      { id: 'keller-fleni-voz-cara-2026', why: 'El único estudio que encontramos con caras del Río de la Plata.' },
    ],
  },
  {
    id: 'inmersivas',
    title: 'Realidad aumentada y realidad virtual',
    about: 'Hay ensayos con sorteo. Casi ninguno usa IA.',
    readings: [
      {
        id: 'botella-ar-vs-en-vivo-2016',
        why: 'Ensayo que compara realidad aumentada con exposición en vivo. Sirve de protocolo de base.',
      },
      { id: 'zimmer-phobys-telefono-2021', why: 'Una app de teléfono, sin visor. Es el diseño con menos costo de equipos.' },
      { id: 'voss-2019', why: 'Un ensayo que une una cámara que lee gestos, una imagen agregada y un sorteo.' },
      { id: 'freeman-gamechange-2022', why: 'Un ensayo grande en psicosis, con medidas al terminar y meses después.' },
      { id: 'garety-avatar2-2024', why: 'Terapia con avatar para las voces. Muestra por qué hay que medir el efecto más adelante.' },
      { id: 'zeka-metaanalisis-trastornos-2025', why: 'Junta los ensayos de realidad virtual por trastorno.' },
      { id: 'lundin-efectos-adversos-2023', why: 'Dice qué efectos adversos hay que preguntar y cuántos estudios no los informan.' },
      { id: 'bergsnev-ia-exposicion-vr-2026', why: 'Revisa la unión de IA y exposición virtual. Ahí está el hueco más claro.' },
      {
        id: 'rodriguez-rivas-vr-estigma-2023',
        why: 'Un ensayo de Chile contra el estigma, con 124 estudiantes. Es una escala posible para una tesis.',
      },
    ],
  },
  {
    id: 'lenguaje',
    title: 'Chatbots, voz y lenguaje',
    about: 'El español del Río de la Plata casi no aparece.',
    readings: [
      { id: 'xiao-genai-meta-2026', why: 'Junta los ensayos de IA que escribe y dice cuán seguros son sus resultados.' },
      { id: 'jaroszewski-genai-rct-review-2026', why: 'Muestra qué callan los ensayos sobre eventos adversos.' },
      { id: 'kelly-respuestas-crisis-2026', why: 'Revisa qué contestan los chatbots a una persona en crisis.' },
      { id: 'moore-estigma-2025', why: 'Un método para probar si un chatbot responde con prejuicio. Se puede repetir en español.' },
      {
        id: 'klos-tess-argentina-2021',
        why: 'Un ensayo piloto con estudiantes de Argentina y su abandono. Ayuda a calcular cuántas personas invitar.',
      },
      { id: 'maran-voz-depresion-2025', why: 'Junta 105 estudios de voz y depresión y separa la mejor de la peor cifra.' },
      {
        id: 'bonino-pensar-en-voz-alta-2026',
        why: 'Un estudio de la Universidad de la República con 67 personas. Es un antecedente local.',
      },
      { id: 'figueroa-psicosis-chile-2022', why: 'Analiza entrevistas en español de personas con psicosis.' },
      { id: 'he-panss-habla-2026', why: 'Junta diez centros y varias lenguas. Muestra cómo sumar un centro uruguayo a una red.' },
    ],
  },
  {
    id: 'riesgo',
    title: 'Calcular un riesgo o elegir un tratamiento',
    about: 'Acá la pregunta es si el cálculo cambia algo para la persona.',
    readings: [
      { id: 'spittal-suicidio-algoritmos-2025', why: 'Explica por qué un aviso de riesgo no alcanza para decidir a quién atender.' },
      { id: 'mccarthy-reach-vet-2021', why: 'Evalúa un programa de avisos ya en uso. Enseña a medir qué hizo el servicio con el aviso.' },
      { id: 'cipriani-petrushka-2026', why: 'Un ensayo en que el cálculo ayuda a elegir el antidepresivo.' },
      {
        id: 'delgadillo-atencion-estratificada-2022',
        why: 'Un ensayo que sortea profesionales y no pacientes. Útil si un mismo profesional no puede atender de las dos maneras.',
      },
      {
        id: 'rando-registro-intentos-uruguay-2025',
        why: 'Describe el registro nacional del Ministerio. Es la base pública más cercana a este tema.',
      },
    ],
  },
  {
    id: 'camaras',
    title: 'Cámaras en salas de internación',
    about: 'El tema pide escuchar a pacientes antes de medir un programa.',
    readings: [
      { id: 'griffiths-revision-vigilancia-2024', why: 'Revisa 32 estudios y anota los conflictos de interés de cada uno.' },
      { id: 'gooding-australia-2026', why: 'Un estudio con un taller. Muestra cómo sumar a usuarios al diseño.' },
      { id: 'bowers-safewards-2015', why: 'Un ensayo de una opción sin cámaras. Es la comparación que falta en casi todos los estudios.' },
      { id: 'inddhh-salas-asse-2024', why: 'Cuenta cómo se usan las cámaras en nueve salas de Uruguay.' },
    ],
  },
  {
    id: 'metodo',
    title: 'Método: los errores que inflan un resultado',
    about: 'Leelos antes de entrenar nada. Casi todos los errores se deciden al preparar los datos.',
    readings: [
      { id: 'varoquaux-validacion-cruzada-2018', why: 'Dice cuánto puede moverse un acierto por pura suerte con pocas personas.' },
      { id: 'vabalas-muestra-limitada-2019', why: 'Compara formas de validar y muestra cuál no infla el resultado.' },
      { id: 'flint-tamano-muestra-2021', why: 'Muestra cómo el acierto baja cuando la muestra crece.' },
      { id: 'belov-enigma-depresion-2024', why: 'Un modelo que reconocía el equipo y no la depresión.' },
      { id: 'yuen-eeg-formato-2026', why: 'Un archivo público donde el tamaño del archivo casi alcanza para acertar.' },
      {
        id: 'hattori-participant-leakage-2026',
        why: 'Dos bases de depresión muy usadas repiten a las mismas personas. Leelo si vas a usarlas.',
      },
      { id: 'danylenko-daic-pitfalls-2025', why: 'Revisa 66 trabajos hechos con la misma base. Pocos se pueden repetir.' },
      { id: 'burdisso-daic-prompts-2024', why: 'Muestra un atajo: el modelo lee al entrevistador y no al paciente.' },
    ],
  },
  {
    id: 'guias',
    title: 'Guías para planear y escribir el estudio',
    about: 'Elegí la de tu tipo de estudio antes de empezar. Dice qué hay que informar, y por eso también qué hay que hacer.',
    readings: [
      { id: 'collins-tripod-ai-2024', why: 'Si tu tesis crea o prueba un modelo.' },
      { id: 'riley-tamano-muestra-2024', why: 'Para calcular cuántas personas hacen falta para probar un modelo.' },
      { id: 'sounderajah-stard-ai-2025', why: 'Si mide el acierto de una prueba con IA.' },
      { id: 'bossuyt-stard-2015', why: 'La lista general para medir el acierto de cualquier prueba.' },
      { id: 'vasey-decide-ai-2022', why: 'Si prueba por primera vez una herramienta en la atención.' },
      { id: 'cruz-rivera-spirit-ai-es-2024', why: 'En español. Para escribir el protocolo de un ensayo.' },
      { id: 'liu-consort-ai-es-2024', why: 'En español. Para contar el resultado de un ensayo.' },
      { id: 'huo-chart-2025', why: 'Si evalúa un chatbot que da consejos de salud.' },
      { id: 'gallifant-tripod-llm-2025', why: 'Si usa un modelo de lenguaje.' },
      { id: 'moons-probast-ai-2025', why: 'Si revisa modelos publicados. También sirve para criticar el tuyo.' },
      { id: 'mcinnes-prisma-dta-2018', why: 'Si revisa estudios de acierto de una prueba.' },
      { id: 'kapoor-fuga-datos-2023', why: 'Explica la fuga de datos con ejemplos de 17 campos.' },
      { id: 'kapoor-reforms-2024', why: 'Una lista de control para cualquier trabajo con aprendizaje automático.' },
    ],
  },
  {
    id: 'etica',
    title: 'Ética y normas',
    about: 'Para el capítulo de ética y para preparar el comité.',
    readings: [
      { id: 'cioms-pautas-eticas-2016-es', why: 'En español. Las pautas internacionales para investigar con personas.' },
      { id: 'uy-decreto-158-2019', why: 'La norma uruguaya para todo estudio con personas.' },
      { id: 'uy-ley-18331-2008', why: 'La ley de datos personales. Define qué dato es sensible.' },
      { id: 'uy-urcdp-resolucion-24-2026', why: 'Lo que pide Uruguay a quien usa IA con datos personales.' },
      { id: 'oms-etica-ia-salud-2021', why: 'Los principios de la Organización Mundial de la Salud sobre IA.' },
      { id: 'oms-modelos-multimodales-2024', why: 'Lo que agrega la misma organización para los modelos que escriben y miran.' },
      { id: 'nosova-2026', why: 'Qué piensan adultos autistas de las intervenciones tempranas. Leelo antes de elegir qué medir.' },
    ],
  },
];
export const READING_IDS = SHELVES.flatMap(({ readings }) => readings.map(({ id }) => id));
