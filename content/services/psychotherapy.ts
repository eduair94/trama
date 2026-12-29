import type { Service } from '@/lib/services';

export const PSICOTERAPIA: Service[] = [
  {
    slug: 'agu-servicio-social',
    name: 'Asociación Gestáltica del Uruguay, Servicio Social',
    kind: 'psicoterapia',
    runBy: 'sociedad-civil',
    people: ['familias'],
    summary: 'Psicoterapia con arancel especial para quien no puede pagar el que fija la Coordinadora de Psicólogos.',
    about: [
      'Atienden a personas de distintas edades, parejas y familias, en la sede o en línea.',
      'Según su página, el servicio lo integran trece profesionales universitarios que se reúnen todos los meses para supervisar el trabajo.',
    ],
    offers: ['Psicoterapia individual', 'Psicoterapia de pareja', 'Psicoterapia de familia'],
    access: [
      'Comunicate con la secretaría y completá el formulario.',
      'Después te contacta el profesional asignado para una entrevista, donde se define si corresponde el arancel social. Esa entrevista se paga por adelantado.',
    ],
    cost: 'Arancel especial según ingresos. El monto no está publicado.',
    places: [
      {
        name: 'Sede de la AGU',
        address: 'Ana Monterroso de Lavalleja 2060',
        department: 'Montevideo',
      },
    ],
    phones: [
      {
        number: '2402 5446',
      },
      {
        number: '098 225 990',
        note: 'WhatsApp',
      },
    ],
    mail: 'asociaciongestalticadeluruguay@gmail.com',
    site: 'https://www.asociaciongestalticadeluruguay.org/departamentos/atencion-psicologica-y-servicio-social/',
    online: true,
    unknowns: ['Cuánto cuesta la entrevista y cada sesión', 'Qué papeles piden para el arancel especial', 'Horario de la secretaría'],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'AGU, Atención psicológica y Servicio Social',
        url: 'https://www.asociaciongestalticadeluruguay.org/departamentos/atencion-psicologica-y-servicio-social/',
      },
    ],
  },
  {
    slug: 'apu-centro-de-intercambio',
    name: 'Asociación Psicoanalítica del Uruguay, Centro de Intercambio',
    kind: 'psicoterapia',
    runBy: 'sociedad-civil',
    people: [],
    summary: 'Recibe pedidos de tratamiento psicoanalítico con honorarios reducidos.',
    about: [
      'Un comité recibe las solicitudes y deriva a psicoanalistas o a analistas en formación.',
      'La asociación anunció también un espacio de terapia en grupo para pacientes del Centro.',
    ],
    offers: ['Tratamiento psicoanalítico con honorarios reducidos', 'Terapia en grupo'],
    access: ['Llamá o escribí a la recepción de la asociación.'],
    cost: 'Honorarios reducidos, dentro de las posibilidades de la institución. El monto no está publicado.',
    places: [
      {
        name: 'Sede de la APU',
        address: 'Canelones 1571',
        department: 'Montevideo',
      },
    ],
    phones: [
      {
        number: '2410 7418',
        note: 'recepción',
      },
    ],
    mail: 'recepcion@apuruguay.org',
    site: 'https://apuruguay.org/centro-de-intercambio/',
    hours: 'De 9 a 15 (recepción)',
    unknowns: ['Cuánto se paga', 'Qué edades atienden', 'Si hay lista de espera', 'Si atienden en línea', 'Los nombres de los terapeutas'],
    caveat: 'Las páginas no coinciden del todo en el horario de recepción: una dice de 9 a 15 y otra, de lunes a jueves de 9 a 15.30.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'APU, Centro de Intercambio',
        url: 'https://apuruguay.org/centro-de-intercambio/',
      },
      {
        name: 'APU, Preguntas frecuentes',
        url: 'https://apuruguay.org/preguntas-frecuentes/',
      },
      {
        name: 'APU, Asistencia',
        url: 'https://www.apuruguay.org/extension/asistencia',
      },
    ],
  },
  {
    slug: 'facultad-de-psicologia-udelar',
    name: 'Atención psicológica gratuita de la Facultad de Psicología',
    kind: 'psicoterapia',
    runBy: 'universidad',
    people: ['ninos', 'adolescentes', 'adultos', 'mayores', 'familias'],
    summary: 'Servicios psicológicos gratuitos de la Universidad de la República, atendidos por estudiantes avanzados con docentes.',
    about: [
      'Atienden estudiantes avanzados de la licenciatura, con apoyo de docentes.',
      'Hay servicios distintos según la edad y el motivo. En la secretaría del Anexo te dicen cuál corresponde y te dan hora.',
      'El servicio para crisis suicidas es desde los 15 años, con lugares limitados y por agenda. En una urgencia no esperes esa hora: llamá al 0800 0767 o *0767, a cualquier hora.',
    ],
    offers: [
      'Clínica de infancias y adolescencias',
      'Psicoterapia para niños, adolescentes, adultos, parejas y familias',
      'Atención individual y en grupo para adultos de 21 a 60 años',
      'Atención de crisis suicidas, desde los 15 años',
      'Trauma y trastornos de ansiedad',
      'Grupo para mujeres con bebés de hasta 6 meses',
      'Diagnóstico para niños de 5 a 11 años',
    ],
    access: ['Pedir hora en la secretaría del Anexo, por teléfono, por correo o en persona.'],
    cost: 'Gratis.',
    free: true,
    professionals: ['Son prácticas de formación con supervisión docente.'],
    places: [
      {
        name: 'Anexo de la Facultad de Psicología',
        address: 'Mercedes 1737 esquina Gaboto',
        department: 'Montevideo',
      },
    ],
    phones: [
      {
        number: '2409 2227',
        note: 'Secretaría del Anexo',
      },
    ],
    mail: 'anexo@psico.edu.uy',
    site: 'https://psico.edu.uy/servicios-a-la-comunidad/atencion-psicologica',
    hours: 'Secretaría: lunes a viernes de 10 a 16.',
    unknowns: ['Cuánto se espera', 'Si atienden en enero y febrero', 'Cuánto dura cada tratamiento'],
    caveat:
      'La página de la Facultad no abría desde acá: se leyó la copia de Internet Archive del 16 de mayo de 2026. Confirmá cupos y horarios antes de ir.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Facultad de Psicología, Udelar (copia de Internet Archive)',
        url: 'https://web.archive.org/web/20260516021901/https://psico.edu.uy/servicios-a-la-comunidad/atencion-psicologica',
      },
      {
        name: 'Intendencia de Montevideo: Espacio Contás',
        url: 'https://montevideo.gub.uy/area-tematica/inclusion-social/infancia-adolescencia-y-juventud/acciones-para-la-ninez-y-adolescencias/espacio-contas',
      },
      {
        name: 'MSP: prestaciones en salud mental',
        url: 'https://www.gub.uy/ministerio-salud-publica/salud-mental',
      },
    ],
  },
  {
    slug: 'audepp',
    name: 'AUDEPP, Comisión de Derivaciones',
    kind: 'psicoterapia',
    runBy: 'sociedad-civil',
    people: ['ninos', 'adolescentes', 'adultos', 'mayores', 'familias'],
    summary: 'La asociación de psicoterapia psicoanalítica recibe consultas y deriva a terapeutas, con una propuesta de arancel reducido.',
    about: [
      'Una comisión recibe a quien quiere empezar una psicoterapia y lo deriva a un terapeuta que tiene el aval ético y profesional de la institución.',
      'También toma consultas de parejas y familias.',
    ],
    offers: ['Entrevista de recepción', 'Derivación a psicoterapeutas', 'Arancel reducido'],
    access: ['Llamá a la secretaría: te ponen en contacto con un integrante de la comisión para coordinar día y hora.'],
    cost: 'Tiene una propuesta de arancel reducido. El monto no está publicado.',
    places: [
      {
        name: 'AUDEPP',
        address: 'Canelones 2208',
        department: 'Montevideo',
      },
    ],
    phones: [
      {
        number: '2402 2066',
        note: 'secretaría',
      },
      {
        number: '2408 4985',
        note: 'secretaría',
      },
      {
        number: '092 357 117',
      },
    ],
    mail: 'secretariageneral@audepp.org',
    site: 'https://audepp.org/portal/comision-de-derivaciones/',
    unknowns: [
      'Cuánto se paga y quién accede al arancel reducido',
      'Horario de la secretaría',
      'Si atienden en línea',
      'En qué zonas están los terapeutas',
      'Los nombres y títulos de los terapeutas',
    ],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'AUDEPP, Comisión de Derivaciones',
        url: 'https://audepp.org/portal/comision-de-derivaciones/',
      },
    ],
  },
  {
    slug: 'centro-paulina-luisi-salto',
    name: 'Centro Paulina Luisi (Udelar, Salto)',
    kind: 'psicoterapia',
    runBy: 'universidad',
    people: [],
    summary: 'Atención psicológica gratuita para personas que ejercen el trabajo sexual, desde la sede Salto de la Udelar.',
    about: [
      'Trabaja con un enfoque de derechos, sin prejuicios. Es parte de la Facultad de Psicología y tiene convenio con organizaciones de trabajadoras sexuales.',
      'Ofrece atención individual, grupos y talleres, y contacto con otros servicios si necesitás ayuda jurídica, de salud o social.',
    ],
    offers: ['Atención psicológica individual', 'Grupos y talleres', 'Contacto con otros servicios'],
    access: ['Escribí un correo o completá el formulario web que figura en la página de la Facultad.'],
    cost: 'Gratis.',
    free: true,
    places: [
      {
        name: 'CENUR Litoral Norte, sede Salto',
        address: 'Gral. Rivera 1350',
        department: 'Salto',
      },
    ],
    phones: [],
    mail: 'centropaulinaluisi@litoralnorte.udelar.edu.uy',
    site: 'https://www.psico.edu.uy/servicios-a-la-comunidad',
    unknowns: [
      'Si atiende en línea a personas de otros departamentos',
      'Días y horarios',
      'Un teléfono',
      'En qué lugar de la sede atiende',
    ],
    caveat:
      'El sitio de la Facultad no respondió desde nuestra conexión: los datos salen de copias de archivo de sus páginas, de mayo a setiembre de 2026. La dirección es la de la sede universitaria de Salto.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Facultad de Psicología, Servicios a la comunidad (copia de archivo)',
        url: 'https://web.archive.org/web/20260918223331/https://www.psico.edu.uy/servicios-a-la-comunidad',
      },
      {
        name: 'Facultad de Psicología, sedes (copia de archivo)',
        url: 'https://web.archive.org/web/20260717055728/https://www.psico.edu.uy/institucional/anexo',
      },
    ],
  },
  {
    slug: 'clinica-psicoanalitica-de-la-union',
    name: 'Clínica Psicoanalítica de la Unión (Udelar)',
    kind: 'psicoterapia',
    runBy: 'universidad',
    people: ['ninos', 'adolescentes', 'adultos', 'mayores'],
    summary: 'Clínica de la Facultad de Psicología pensada sobre todo para gente del barrio La Unión.',
    about: [
      'La ofrece la Facultad de Psicología de la Udelar.',
      'Prioriza a personas del barrio, pero no pide constancia de domicilio. Los cupos son limitados.',
    ],
    offers: ['Atención psicológica'],
    access: ['Pedí agenda por teléfono.', 'Llevá una constancia de ingresos: el aporte se calcula con eso.'],
    cost: 'Bono de colaboración escalonado según los ingresos. El monto no está publicado.',
    places: [],
    phones: [
      {
        number: '098 787 676',
        note: 'para pedir agenda',
      },
    ],
    site: 'https://www.psico.edu.uy/servicios-a-la-comunidad/atencion-psicologica',
    unknowns: [
      'La dirección',
      'El monto del bono',
      'Qué edades atienden',
      'Días y horarios',
      'Si atienden estudiantes o profesionales recibidos',
    ],
    caveat:
      'El sitio de la Facultad no respondió desde nuestra conexión: los datos salen de copias de archivo de sus páginas, de mayo a setiembre de 2026. La lista donde figura habla de servicios gratuitos, pero este pide un bono.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Facultad de Psicología, Servicios a la comunidad (copia de archivo)',
        url: 'https://web.archive.org/web/20260918223331/https://www.psico.edu.uy/servicios-a-la-comunidad',
      },
      {
        name: 'Facultad de Psicología, Atención psicológica (copia de archivo)',
        url: 'https://web.archive.org/web/20260516021901/https://psico.edu.uy/servicios-a-la-comunidad/atencion-psicologica',
      },
    ],
  },
  {
    slug: 'clinica-psicoterapeutica-prado',
    name: 'Clínica Psicoterapéutica Prado',
    kind: 'psicoterapia',
    runBy: 'privado',
    people: ['ninos', 'adolescentes', 'adultos', 'mayores'],
    summary: 'Clínica de terapia cognitivo conductual en el Prado, con equipo de varias disciplinas.',
    about: [
      'Según su página son 19 profesionales de psicología, psicopedagogía, fonoaudiología y psicomotricidad. Los presenta con nombre y título.',
      'La primera entrevista dura unos 50 minutos y las sesiones, entre 45 y 50.',
    ],
    offers: ['Psicoterapia presencial y en línea', 'Psicopedagogía', 'Fonoaudiología', 'Psicomotricidad'],
    access: ['Escribí por WhatsApp, llamá o mandá un correo.', 'Tiene convenios con ANTEL, CUTI, SIPOLNA y SOMIL.'],
    cost: 'No publica precios. Con el convenio de ANTEL hay 20% de bonificación en consultas.',
    places: [
      {
        name: 'Clínica Psicoterapéutica Prado',
        address: 'Adolfo Berro 1221 bis',
        department: 'Montevideo',
      },
    ],
    phones: [
      {
        number: '092 622 622',
        note: 'teléfono y WhatsApp',
      },
    ],
    mail: 'agenda@cpp.com.uy',
    site: 'https://www.cpp.com.uy/',
    hours: 'Lunes a viernes de 8 a 22, sábados de 9 a 13.',
    online: true,
    unknowns: [
      'Precio de la consulta',
      'Si los profesionales están registrados en el MSP',
      'Beneficio de cada convenio aparte del de ANTEL',
    ],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Clínica Psicoterapéutica Prado, inicio',
        url: 'https://www.cpp.com.uy/',
      },
      {
        name: 'Clínica Psicoterapéutica Prado, Contacto',
        url: 'https://www.cpp.com.uy/contacto.html',
      },
      {
        name: 'Clínica Psicoterapéutica Prado, Convenios',
        url: 'https://www.cpp.com.uy/convenios.html',
      },
      {
        name: 'Clínica Psicoterapéutica Prado, Institucional',
        url: 'https://www.cpp.com.uy/nuestraInstitucion.html',
      },
      {
        name: 'Clínica Psicoterapéutica Prado, Equipo',
        url: 'https://www.cpp.com.uy/equipo.html',
      },
    ],
  },
  {
    slug: 'clinica-universitaria-ucu-psicologia',
    name: 'Clínica Universitaria de la Salud (UCU), atención psicológica',
    searchTitle: 'Clínica de psicología de la UCU: precio y dirección',
    kind: 'psicoterapia',
    runBy: 'universidad',
    people: ['ninos', 'adolescentes', 'adultos', 'mayores', 'familias'],
    summary: 'Consulta psicológica de la Universidad Católica, con precio publicado y cupos limitados.',
    about: [
      'Atienden licenciados en Psicología que cursan un posgrado en psicoterapia. En los servicios de niños y adolescentes, la página aclara que los supervisan docentes.',
      'Primero hacen una evaluación previa y después avisan si pueden atender la consulta.',
      'El servicio de niños toma de 3 a 12 años y el de niños y adolescentes, de 3 a 18. Los dos figuran con cupos completos.',
      'La Clínica del Estrés, para mayores de 18 años, ofrece 9 sesiones y empieza en 2027.',
    ],
    offers: [
      'Psicoterapia individual para adultos',
      'Atención a parejas y familias, crianza',
      'Psicoterapia para niños',
      'Evaluación e intervención breve para niños y adolescentes',
      'Apoyo para el manejo del estrés',
      'Evaluación del neurodesarrollo',
    ],
    access: [
      'Las solicitudes de adultos y de familias se reciben a partir de febrero de 2027.',
      'Podés pedir la consulta vos, o llegar derivado por un profesional o una institución educativa en el caso de familias.',
      'Los servicios de psicología para niños no toman trastornos del neurodesarrollo: para eso hay una evaluación aparte, con inscripción para 2027.',
    ],
    cost: '$ 315 por consulta a partir del 1 de febrero de 2027. La universidad dice que ofrece facilidades.',
    places: [
      {
        name: 'Edificio Apolonia, Campus Montevideo',
        address: 'Avenida 8 de octubre 2733',
        department: 'Montevideo',
      },
    ],
    phones: [
      {
        number: '2487 2717',
        note: 'interno 6025, teléfono general de la universidad que figura al pie de la página',
      },
    ],
    site: 'https://www.ucu.edu.uy/Institucionales/Psicologia-uc697',
    hours: 'Lunes a viernes de tarde, a coordinar con el terapeuta asignado.',
    unknowns: [
      'Si hay un teléfono propio de la consulta psicológica',
      'Cuánto se espera después de anotarse',
      'En qué consisten las facilidades de pago',
    ],
    caveat:
      'Al leer la página (diciembre de 2026) no había cupos para niños ni adolescentes, y los adultos recién pueden pedir lugar desde febrero de 2027.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'UCU, Psicología',
        url: 'https://www.ucu.edu.uy/Institucionales/Psicologia-uc697',
      },
      {
        name: 'UCU, Nuestros servicios',
        url: 'https://www.ucu.edu.uy/Institucionales/Nuestros-servicios-uc1041',
      },
      {
        name: 'UCU, Solicitá tu consulta',
        url: 'https://www.ucu.edu.uy/Institucionales/Solicita-tu-consulta-uc704',
      },
      {
        name: 'UCU, Clínica del Estrés',
        url: 'https://www.ucu.edu.uy/Institucionales/Clinica-del-estres-uc1837',
      },
    ],
  },
  {
    slug: 'dbt-uruguay',
    name: 'DBT Uruguay',
    kind: 'psicoterapia',
    runBy: 'privado',
    people: ['familias'],
    summary: 'Programa de terapia dialéctico comportamental (DBT) para trastorno límite de la personalidad y desregulación emocional.',
    about: [
      'El tratamiento dura un año. Puede ser en grupo, o en grupo y también individual.',
      'El grupo se reúne una vez por semana, dos horas, con dos terapeutas.',
      'El equipo son psiquiatras y una psicóloga, con nombre y universidad donde se recibieron.',
    ],
    offers: ['Grupo de habilidades', 'Psicoterapia individual', 'Información para familiares y allegados'],
    access: ['Se empieza por una entrevista, donde evalúan si el programa es para vos y si podés comprometerte con el año de tratamiento.'],
    places: [
      {
        name: 'DBT Uruguay',
        address: 'Dr. Enrique Pouey 2413, esquina P. Campbell',
        department: 'Montevideo',
      },
    ],
    phones: [
      {
        number: '092 418 595',
      },
    ],
    mail: 'dbturuguay@gmail.com',
    site: 'https://dbturuguay.com.uy/',
    unknowns: ['Precio', 'Qué edades atienden', 'Horarios', 'Convenios'],
    caveat: 'La última nota del sitio que vimos es de mayo de 2023: confirmá por teléfono que siguen atendiendo.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'DBT Uruguay, Cómo trabajamos',
        url: 'https://dbturuguay.com.uy/como-trabajamos-en-dbturuguay/',
      },
      {
        name: 'DBT Uruguay, Contacto',
        url: 'https://dbturuguay.com.uy/contactenos/',
      },
      {
        name: 'DBT Uruguay, Quiénes somos',
        url: 'https://dbturuguay.com.uy/quienes-somos/',
      },
      {
        name: 'DBT Uruguay, inicio',
        url: 'https://dbturuguay.com.uy/',
      },
    ],
  },
  {
    slug: 'equipo-dbt-montevideo',
    name: 'Equipo DBT Montevideo',
    kind: 'psicoterapia',
    runBy: 'privado',
    people: ['familias'],
    summary: 'Equipo de terapia dialéctico comportamental (DBT) para personas con dificultad para regular las emociones.',
    about: [
      'Trabaja desde 2016 con terapia individual, grupos de habilidades y consulta con psiquiatra. El equipo figura con nombre y títulos.',
      'El grupo se reúne una vez por semana, dos horas. Recorrer los cuatro módulos lleva de seis a siete meses.',
      'Para estar en el grupo tenés que hacer también terapia individual, que puede ser con un terapeuta de afuera.',
      'Piden un compromiso de al menos seis meses.',
    ],
    offers: [
      'Psicoterapia individual',
      'Grupos de habilidades',
      'Talleres mensuales para familiares y allegados',
      'Consulta con psiquiatra',
    ],
    access: [
      'Pedí una entrevista inicial: ahí evalúan qué propuesta te sirve.',
      'Según su página, tienen convenios con instituciones de salud. No dice con cuáles.',
    ],
    professionals: ['Supervisión clínica.'],
    places: [],
    phones: [
      {
        number: '094 555 181',
      },
      {
        number: '099 135 661',
      },
    ],
    mail: 'dbtmontevideo@gmail.com',
    site: 'https://dbtmontevideo.com/',
    unknowns: ['Precio', 'Dirección', 'Con qué instituciones hay convenio', 'Qué edades atienden', 'Si atienden en línea'],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Equipo DBT Montevideo, inicio',
        url: 'https://dbtmontevideo.com/',
      },
      {
        name: 'Equipo DBT Montevideo, Preguntas frecuentes',
        url: 'https://dbtmontevideo.com/preguntas-frecuentes/',
      },
      {
        name: 'Equipo DBT Montevideo, Propuesta terapéutica',
        url: 'https://dbtmontevideo.com/propuesta-terapeutica/',
      },
      {
        name: 'Equipo DBT Montevideo, Talleres',
        url: 'https://dbtmontevideo.com/talleres-para-familiares-y-allegados/',
      },
      {
        name: 'Equipo DBT Montevideo, Quiénes somos',
        url: 'https://dbtmontevideo.com/quienes-somos/',
      },
      {
        name: 'Equipo DBT Montevideo, Contacto',
        url: 'https://dbtmontevideo.com/contacto/',
      },
    ],
  },
  {
    slug: 'iulam-psicologia-perinatal',
    name: 'IULAM, Policlínica de Psicología Perinatal',
    kind: 'psicoterapia',
    runBy: 'privado',
    people: ['familias'],
    summary: 'Deriva a psicólogas formadas en psicología perinatal que atienden con un honorario social.',
    about: [
      'Es un servicio de derivación para el embarazo, el nacimiento y la crianza: te ponen en contacto con una psicóloga y las condiciones las acordás con ella.',
      'Las psicólogas tienen el diploma en psicología perinatal que dicta el instituto y un espacio de supervisión todos los meses.',
      'El instituto dice que no cobra nada por la derivación.',
    ],
    offers: ['Derivación a psicólogas perinatales', 'Consulta presencial o por videollamada'],
    access: [
      'Completá el formulario de su página. Pide documento, localidad, centro de salud donde te atendés y motivo de consulta.',
      'También podés llamar a la recepción de la policlínica.',
    ],
    cost: 'Honorario social. El monto no está publicado.',
    places: [
      {
        name: 'IULAM',
        address: 'Solano García 2541 PA',
        department: 'Montevideo',
      },
    ],
    phones: [
      {
        number: '099 606 539',
        note: 'recepción de la policlínica de psicología',
      },
      {
        number: '2714 0149',
        note: 'instituto',
      },
      {
        number: '099 669 078',
        note: 'instituto, WhatsApp',
      },
    ],
    mail: 'info@iulam.org.uy',
    site: 'https://www.iulam.org.uy/policlinica-psicologia-perinatal',
    online: true,
    unknowns: ['Cuánto es el honorario social', 'Cuánto demoran en responder', 'Los nombres y títulos de las psicólogas'],
    caveat: 'El instituto deriva, pero no se hace cargo del tratamiento: así lo dice la aceptación del formulario.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'IULAM, Policlínica de psicología perinatal',
        url: 'https://www.iulam.org.uy/policlinica-psicologia-perinatal',
      },
    ],
  },
  {
    slug: 'red-de-psicologos',
    name: 'Red de Psicólogos',
    kind: 'psicoterapia',
    runBy: 'sociedad-civil',
    people: ['ninos', 'adolescentes', 'adultos', 'mayores', 'familias'],
    summary: 'Asociación civil que conecta con psicólogos en seis zonas de Montevideo o en línea.',
    about: [
      'Según su página, reúne psicólogos asociados a la Coordinadora de Psicólogos del Uruguay. Publica los nombres de su comisión directiva, no el listado de quienes atienden.',
      'Un operador recibe el pedido y te pone en contacto con un profesional de la zona que elijas.',
      'Tiene convenios con sindicatos, cajas, empresas y organismos.',
    ],
    offers: [
      'Psicoterapia individual, de pareja y familiar',
      'Psicodiagnóstico',
      'Evaluación psicopedagógica',
      'Orientación vocacional',
      'Orientación en crianza',
      'Charlas y talleres',
    ],
    access: ['Llamá, escribí por WhatsApp o usá el formulario.', 'Fijate si tu trabajo o sindicato está en su lista de convenios.'],
    cost: 'El servicio es pago. El monto no está publicado.',
    places: [],
    phones: [
      {
        number: '2410 6737',
        note: 'central, reciben pedidos las 24 horas',
      },
      {
        number: '098 161 161',
        note: 'WhatsApp',
      },
    ],
    mail: 'info@redpsicologos.org',
    site: 'https://redpsicologos.org/',
    hours: 'Pedidos por teléfono: las 24 horas, todos los días.',
    online: true,
    unknowns: ['Cuánto cuesta con y sin convenio', 'Los nombres de quienes atienden', 'Direcciones de los consultorios'],
    caveat: 'La línea de 24 horas es para pedir consulta. La página no dice que sea un servicio para crisis.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Red de Psicólogos, inicio',
        url: 'https://redpsicologos.org/',
      },
      {
        name: 'Red de Psicólogos, Contacto',
        url: 'https://redpsicologos.org/contacto/',
      },
      {
        name: 'Red de Psicólogos, Servicios',
        url: 'https://redpsicologos.org/servicios/',
      },
      {
        name: 'Red de Psicólogos, Convenios',
        url: 'https://redpsicologos.org/convenios/',
      },
      {
        name: 'Red de Psicólogos, Quiénes somos',
        url: 'https://redpsicologos.org/quienes_somos/',
      },
    ],
  },
  {
    slug: 'atencion-psicologica-lgbt-udelar-mides',
    name: 'Servicio de Atención Psicológica para población LGBT+ (Facultad de Psicología y MIDES)',
    searchTitle: 'Atención psicológica gratuita para personas LGBT+',
    kind: 'psicoterapia',
    runBy: 'universidad',
    people: ['ninos', 'adolescentes', 'adultos', 'mayores', 'familias'],
    summary: 'Atención psicológica gratuita para personas LGBT+ que viven en Uruguay, en persona o en línea.',
    about: [
      'Hay consultas de apoyo, de una o dos entrevistas de 60 a 90 minutos, para orientar o derivar.',
      'También hay tratamientos individuales, solo para personas LGBT+: una sesión por semana de 45 a 60 minutos, por un año como máximo.',
      'Los familiares directos pueden consultar por temas relacionados.',
    ],
    offers: ['Consulta de apoyo y orientación', 'Psicoterapia individual por tiempo limitado'],
    access: [
      'Escribí un correo con tu nombre legal o social, edad, celular, correo, qué servicio pedís, horario que te sirve y un motivo breve.',
      'No importa tu nivel de ingresos ni tu prestador de salud.',
    ],
    cost: 'Gratis.',
    free: true,
    places: [
      {
        name: 'Edificio Anexo de la Facultad de Psicología',
        address: 'Mercedes 1737',
        department: 'Montevideo',
      },
    ],
    phones: [],
    mail: 'cram@psico.edu.uy',
    site: 'https://www.gub.uy/ministerio-desarrollo-social/tramites-y-servicios/servicios/servicio-atencion-psicologica-para-poblacion-lgtb-facultad',
    hours: 'A coordinar.',
    online: true,
    unknowns: ['Cuánto demoran en responder', 'Un teléfono del servicio', 'Si atienden profesionales recibidos o estudiantes'],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'MIDES, Servicio de atención psicológica para población LGTB',
        url: 'https://www.gub.uy/ministerio-desarrollo-social/tramites-y-servicios/servicios/servicio-atencion-psicologica-para-poblacion-lgtb-facultad',
      },
    ],
  },
  {
    slug: 'suamoc',
    name: 'SUAMOC, asistencia psicoterapéutica',
    kind: 'psicoterapia',
    runBy: 'sociedad-civil',
    people: ['ninos', 'adolescentes', 'adultos', 'mayores'],
    summary: 'Psicoterapia cognitivo conductual gratuita para personas de bajos recursos, y lista de terapeutas con precio diferencial.',
    about: [
      'En el servicio gratuito atienden psicólogos y psiquiatras ya recibidos que están terminando su formación en la institución. Los supervisan sus docentes, que figuran con nombre.',
      'Para personas de medianos recursos, SUAMOC solo entrega una lista de terapeutas que aceptan cobrar un arancel diferencial. No supervisa esos tratamientos ni se hace responsable de ellos.',
    ],
    offers: ['Psicoterapia individual gratuita', 'Lista de terapeutas con arancel diferencial'],
    access: [
      'Llamá o escribí a SUAMOC para pedir cualquiera de las dos modalidades.',
      'Con el arancel diferencial, elegís un terapeuta de la lista y arreglás con esa persona días y horarios.',
    ],
    cost: 'Gratis para personas de bajos recursos. El monto del arancel diferencial no está publicado.',
    places: [
      {
        name: 'SUAMOC',
        address: 'Río Negro 1337, apto. 1102',
        department: 'Montevideo',
      },
    ],
    phones: [
      {
        number: '2902 8520',
        note: 'para pedir asistencia, de lunes a jueves de 14 a 18',
      },
      {
        number: '092 829 180',
        note: 'secretaría',
      },
    ],
    mail: 'asistencia@suamoc.edu.uy',
    site: 'https://suamoc.edu.uy/',
    hours: 'Lunes a jueves de 14:00 a 18:00 (atención telefónica)',
    unknowns: [
      'Cómo se acredita el nivel de ingresos',
      'Cuánto cuesta el arancel diferencial',
      'Si hay lista de espera',
      'Si atienden en línea',
    ],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'SUAMOC, documento sobre asistencia psicoterapéutica',
        url: 'https://suamoc.edu.uy/wp-content/uploads/2026/09/CONVENIO-ASISTENCIA-PSICOTERAPEUTICA-INDIVIDAL-DIFERENCIAL.pdf',
      },
      {
        name: 'SUAMOC, Contacto',
        url: 'https://suamoc.edu.uy/contacto/',
      },
    ],
  },
  {
    slug: 'tu-terapia',
    name: 'Tu Terapia',
    kind: 'psicoterapia',
    runBy: 'privado',
    people: ['ninos', 'adolescentes', 'adultos', 'mayores'],
    summary: 'Plataforma para elegir psicólogo y hacer terapia en línea o en persona, con precio publicado.',
    about: [
      'Es un intermediario: conecta con psicólogos que figuran con nombre, y ellos responden por la terapia. La plataforma dice que no garantiza resultados.',
      'Según sus condiciones, pide a cada profesional el documento y el título de licenciado, y verifica que sean válidos. El título puede estar reconocido en otro país, el de residencia del profesional.',
      'Cada consulta dura entre 30 minutos y una hora.',
    ],
    offers: ['Terapia en línea', 'Terapia presencial'],
    access: [
      'Elegís al psicólogo en el sitio y arreglás día, hora y frecuencia.',
      'Un menor de edad solo puede usarla en presencia y bajo responsabilidad de su representante legal.',
      'Si cancelás con menos de 48 horas, la consulta se cobra igual.',
    ],
    cost: 'En línea $ 1.600, presencial $ 1.850. Se paga por la plataforma.',
    places: [],
    phones: [],
    mail: 'info@tuterapia.com.uy',
    site: 'https://www.tuterapia.com.uy/',
    online: true,
    unknowns: [
      'Si los profesionales están registrados en el MSP',
      'En qué país se recibió cada profesional',
      'Un teléfono',
      'Qué hacer en una crisis',
    ],
    caveat:
      'El buscador mezcla psicoterapias con prácticas como la biodescodificación. Preguntá título, país y registro en el MSP antes de empezar.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Tu Terapia, inicio',
        url: 'https://www.tuterapia.com.uy/',
      },
      {
        name: 'Tu Terapia, Términos y condiciones',
        url: 'https://www.tuterapia.com.uy/uploads/configuracion/terms_and_conditions-2026-09-25-125437.pdf',
      },
      {
        name: 'Tu Terapia, Psicólogos',
        url: 'https://www.tuterapia.com.uy/psicologos/',
      },
    ],
  },
  {
    slug: 'uruguay-dbt',
    name: 'Uruguay DBT',
    kind: 'psicoterapia',
    runBy: 'privado',
    people: ['ninos', 'adolescentes', 'adultos', 'mayores'],
    summary: 'Equipo de terapia dialéctico comportamental (DBT), con versiones para adultos, adolescentes y niños de 7 a 12 años.',
    about: [
      'Lo forman psicólogos, psicopedagogas y acompañantes terapéuticos, con psiquiatras que se suman cuando hace falta medicación. Los nombres figuran en su página.',
      'En el programa para niños, los padres o cuidadores participan todo el tratamiento, con consultas semanales.',
    ],
    offers: [
      'Psicoterapia DBT para adultos',
      'DBT para adolescentes, con consultas para padres',
      'DBT para niños de 7 a 12 años',
      'Trabajo con escuelas y colegios',
    ],
    access: ['Escribí por WhatsApp al número para pacientes.'],
    professionals: ['Formaciones en DBT.'],
    places: [],
    phones: [
      {
        number: '093 833 978',
        note: 'WhatsApp para pacientes',
      },
    ],
    mail: 'uruguaydbt@gmail.com',
    site: 'https://www.uruguaydbt.com.uy/',
    unknowns: ['Precio', 'Dirección', 'Horarios', 'Si atienden en línea', 'Si los profesionales están registrados en el MSP'],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Uruguay DBT, inicio',
        url: 'https://uruguaydbt.com.uy/',
      },
      {
        name: 'Uruguay DBT, Terapia',
        url: 'https://www.uruguaydbt.com.uy/terapia',
      },
      {
        name: 'Uruguay DBT, Equipo',
        url: 'https://www.uruguaydbt.com.uy/equipo',
      },
      {
        name: 'Uruguay DBT, Sobre nosotros',
        url: 'https://www.uruguaydbt.com.uy/sobre-nosotros',
      },
    ],
  },
];
