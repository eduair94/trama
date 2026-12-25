import type { Concern } from '@/lib/concerns';

export const ADDICTIONS: Concern[] = [
  {
    slug: 'juego-y-apuestas',
    section: 'adicciones',
    shelf: 'conductas',
    name: 'Juego y apuestas',
    title: 'Ludopatía: ayuda gratis para dejar de apostar en Uruguay',
    summary: 'Apostar por dinero se vuelve un problema cuando la persona pierde el control y sigue aunque le haga daño.',
    notice:
      'La OMS reconoce el trastorno por juego de apuestas y existe tratamiento gratuito en Uruguay. El juego también puede hacer daño antes de llegar a ser un trastorno.',
    start: [
      'Llamá al 0800 8631, la línea gratuita del programa de Juego Patológico. Atiende de lunes a domingo, salvo feriados, de 10 a 14 y de 17 a 19. Fuera de hora, responden dentro de las 24 horas.',
      'Si querés hablar con alguien que pasó por lo mismo, llamá a Jugadores Anónimos: 098 111 533.',
      'Si apostás en Supermatch, entrá a tu cuenta y pedí la autoexclusión. Empieza apenas la confirmás. Podés hacerla por un tiempo o indefinida; si es indefinida, recién a los 2 años podés pedir que te habiliten de nuevo. También podés poner un tope de dinero o de tiempo.',
      'Si jugás en casinos o salas del Estado, pedí la autoexclusión en cualquiera de ellos, en persona. Llevá fotocopia de la cédula, una foto y otras dos de perfil, de 7 por 5 cm. No tiene costo.',
      'Bloqueá los sitios de apuestas en tu celular y tu computadora. BetBlocker es gratis y no pide crear una cuenta.',
      'Pedile a alguien de confianza que te ayude a manejar la plata y las tarjetas por un tiempo.',
      'Pedí en la administración de tu prestador, sea ASSE o una mutualista, una entrevista con el comité de recepción en salud mental. No necesitás que te derive un médico. El plazo para recibirte es de 15 días.',
    ],
    urgent: [
      'Si pensás en morir o en hacerte daño, llamá ahora al 0800 0767, o al *0767 desde un celular. Es gratis y atiende las 24 horas.',
    ],
    signs: [
      'Pierde el control sobre cuánto o cuándo juega.',
      'El juego pasa antes que otros intereses y que las cosas de todos los días.',
      'Sigue jugando aunque le traiga consecuencias malas.',
      'Usa para jugar la plata de los gastos esenciales de la casa.',
      'Juega cada vez más seguido y con montos más altos.',
      'Intenta dejar y no puede, o la pasa mal cuando no juega.',
      'Tiene la cabeza ocupada en las apuestas, las que hizo o las que va a hacer.',
      'Juega cuando siente ansiedad, culpa o tristeza.',
    ],
    helps: [
      'Según la OMS, lo que más ayuda es la terapia cognitivo conductual sostenida y la entrevista motivacional.',
      'Los grupos de ayuda mutua son de lo más usado. La OMS dice que parecen menos eficaces que esas terapias, así que no hace falta elegir uno solo.',
      'El programa gratuito de Juego Patológico atiende en grupos, en persona o por Zoom, a gente de todo el país.',
      'Las medidas con la plata también se usan al empezar un tratamiento, si la persona las acepta: llevar lo justo, no tener tarjetas encima, compartir el control de las cuentas.',
      'Un profesional decide con cada persona qué le sirve.',
    ],
    near: [
      'No pagues las deudas de juego. Los terapeutas del programa explican que eso alivia el momento pero empeora el problema. La excepción es el riesgo de perder una propiedad: consultalo con ellos.',
      'Llamá vos al 0800 8631. El programa también orienta a familiares.',
      'Jug-Anon tiene grupos para familiares de personas con un problema de juego.',
      'Si un familiar directo tiene un problema de juego, las condiciones de Supermatch permiten que pidas suspender su cuenta. Tenés que explicar bien el motivo.',
      'Si es menor de edad, no puede apostar por internet: está prohibido. Hablá del tema sin retarlo y contale que las apuestas también aparecen en juegos, en redes y en transmisiones en vivo.',
    ],
    law: [
      'Las apuestas deportivas autorizadas por el Estado son legales en internet. Los casinos en línea, con ruleta, póker o tragamonedas, están prohibidos.',
      'Los bancos y las tarjetas no pueden autorizar pagos a sitios de juego que no están permitidos.',
      'Los sitios autorizados tienen que mostrar un acceso a Juego Responsable, con autoexclusión, un test y una línea de ayuda.',
      'Los menores de edad no pueden entrar a las plataformas de apuestas deportivas ni a ningún juego de azar por internet, y no se les puede dirigir publicidad.',
      'Cualquiera puede denunciar un sitio de apuestas ilegal ante la Dirección Nacional de Loterías y Quinielas: Cerrito 220, teléfono 2916 0376, de 9:15 a 15:30.',
    ],
    services: ['juego-patologico-casinos', 'jugadores-anonimos', 'jug-anon', 'fundacion-manantiales'],
    resources: [
      {
        title: 'Autoexclusión de casinos y salas del Estado',
        detail: 'El trámite oficial, con lo que hay que llevar.',
        url: 'https://www.gub.uy/tramites/solicitud-autoexclusion-ludopatas-casinos-salas-esparcimiento',
        from: 'Gub.uy',
      },
      {
        title: 'Juego Responsable de La Banca',
        detail: 'Límites, autoexclusión y test de la empresa que tiene Supermatch. La hace la propia empresa de apuestas.',
        url: 'https://www.labanca.com.uy/juego-responsable',
        from: 'La Banca',
      },
      {
        title: 'BetBlocker',
        detail:
          'Programa gratuito para bloquear sitios de apuestas en celulares y computadoras, también para el celular de un hijo. Lo hace una organización sin fines de lucro de Estados Unidos.',
        url: 'https://betblocker.org/es/',
        from: 'BetBlocker',
      },
      {
        title: 'Juegos de azar y de apuestas',
        detail: 'Qué se sabe del daño que causan las apuestas y qué tratamientos funcionan.',
        url: 'https://www.who.int/es/news-room/fact-sheets/detail/gambling',
        from: 'Organización Mundial de la Salud',
      },
      {
        title: 'Juego responsable',
        detail:
          'La página del organismo que controla el juego en Uruguay. Ahí están el teléfono y la dirección para denunciar un sitio ilegal.',
        url: 'https://www.loteria.gub.uy/juego_responsable.php',
        from: 'Dirección Nacional de Loterías y Quinielas',
      },
    ],
    unknowns: [
      'No encontramos un banco de Uruguay que explique cómo bloquear solo los pagos a sitios de apuestas. Preguntale al tuyo.',
      'No encontramos una autoexclusión única para todos los casinos y sitios. Hay que pedirla en cada uno.',
      'No encontramos cómo se pide la autoexclusión en los casinos privados. Preguntá en el que vas.',
      'El horario del 0800 8631 sale de una copia de la página del programa de junio de 2025. No pudimos abrir la página actual.',
      'La cobertura de psicoterapia que publica el MSP no nombra el juego. Preguntá en tu prestador qué te corresponde.',
      'Hay proyectos de ley sobre apuestas en línea. No encontramos ninguno aprobado.',
    ],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'OMS: juegos de azar y de apuestas',
        url: 'https://www.who.int/es/news-room/fact-sheets/detail/gambling',
      },
      {
        name: 'Universidad de la República: ludopatía, una problemática que crece',
        url: 'https://udelar.edu.uy/noticias/ludopatia-una-problematica-que-crece',
      },
      {
        name: 'Programa de Juego Patológico del Hospital de Clínicas (copia de junio de 2025)',
        url: 'https://web.archive.org/web/20250612221344/https://www.psicologiamedica.hc.edu.uy/index.php/extension/programa-de-prevencion-y-tratamiento-del-juego-patologico',
      },
      {
        name: 'Telenoche: informe sobre la ludopatía (prensa, 2026)',
        url: 'https://www.telenoche.com.uy/informes-especiales/la-ludopatia-un-infierno-que-viven-miles-uruguayos-pero-del-que-hay-salida-n5404891',
      },
      {
        name: 'Ministerio de Salud Pública: modalidad y plazos en salud mental',
        url: 'https://www.gub.uy/ministerio-salud-publica/politicas-y-gestion/modalidad-plazos',
      },
      {
        name: 'Gub.uy: autoexclusión de casinos y salas del Estado',
        url: 'https://www.gub.uy/tramites/solicitud-autoexclusion-ludopatas-casinos-salas-esparcimiento',
      },
      {
        name: 'Supermatch: condiciones y opciones de autocontrol',
        url: 'https://www.supermatch.com.uy/',
      },
      {
        name: 'Dirección Nacional de Loterías y Quinielas: juego responsable',
        url: 'https://www.loteria.gub.uy/juego_responsable.php',
      },
      {
        name: 'Loterías y Quinielas: resolución 15/2026',
        url: 'https://www.loteria.gub.uy/Resoluciones/Resolucion_015_2026.pdf',
      },
      {
        name: 'Ley 19.535, artículo 244',
        url: 'https://www.impo.com.uy/bases/leyes/19535-2017/244',
      },
      {
        name: 'Decreto 366/017, sobre apuestas por internet',
        url: 'https://www.impo.com.uy/bases/decretos/366-2017',
      },
      {
        name: 'BetBlocker',
        url: 'https://betblocker.org/es/',
      },
      {
        name: 'Socidrogalcohol: guía clínica de adicciones comportamentales (España, 2024)',
        url: 'https://socidrogalcohol.org/wp-content/uploads/2024/02/Guia_Adicciones_Comportamentales_completa-1.pdf',
      },
      {
        name: 'UNICEF Uruguay: Pantallas en casa',
        url: 'https://www.unicef.org/uruguay/media/10141/file/Pantallas%20en%20casa.pdf',
      },
      {
        name: 'Ministerio de Salud Pública: salud mental',
        url: 'https://www.gub.uy/ministerio-salud-publica/salud-mental',
      },
      {
        name: 'Jugadores Anónimos Uruguay',
        url: 'https://www.jugadoresanonimos.com.uy/',
      },
    ],
  },
  {
    slug: 'videojuegos',
    section: 'adicciones',
    shelf: 'conductas',
    name: 'Videojuegos',
    title: 'Adicción a los videojuegos: señales y ayuda en Uruguay',
    summary: 'Para la mayoría jugar es un pasatiempo sano. Es un problema cuando desplaza todo lo demás y no se puede parar.',
    notice:
      'Jugar muchas horas no alcanza para hablar de un trastorno. La OMS habla de trastorno cuando se pierde el control, el juego pasa antes que todo lo demás y sigue pese al daño. El daño tiene que ser importante y, en general, notarse durante al menos 12 meses.',
    start: [
      'Mirá primero el conjunto: sueño, estudio o trabajo, amigos y ánimo. Si eso anda bien, empezá por hacer acuerdos en casa.',
      'Pedí en la administración de tu prestador, sea ASSE o una mutualista, una entrevista con el comité de recepción en salud mental. No necesitás que te derive un médico. El plazo para recibirte es de 15 días. Si es para un niño o adolescente, también podés empezar por su pediatra.',
      'Contá qué señales ves y desde cuándo. El comité decide si corresponde psicoterapia y cuál. Entre los 15 y los 30 años, el MSP prevé hasta 48 sesiones individuales por año, con copago.',
      'Usá el control parental de la consola o del celular para el tiempo, las compras y los mensajes de desconocidos. Explicale a tu hijo por qué lo hacés.',
      'Si además apuesta plata, llamá al 0800 8631, que es gratis.',
    ],
    signs: [
      'No logra controlar cuánto juega.',
      'El juego pasa antes que otros intereses y que las cosas de todos los días.',
      'Sigue jugando, o juega más, aunque le traiga consecuencias malas.',
      'Bajan las notas, o deja actividades y obligaciones.',
      'Duerme mal porque juega de noche o de madrugada.',
      'Se irrita de una forma muy desproporcionada cuando tiene que cortar.',
      'Miente sobre cuánto tiempo juega.',
      'Prefiere la pantalla antes que estar con otras personas.',
    ],
    helps: [
      'La guía del Estado uruguayo propone ir de a poco: primero información, después trabajo con un profesional si eso no alcanza. Nombra la psicoeducación y la terapia conductual.',
      'La misma guía pide mirar los hábitos digitales de toda la familia, no solo los del hijo.',
      'Dice también que los casos graves pueden necesitar un centro especializado.',
      'Los grupos de ayuda mutua por internet son gratuitos. Son entre pares, no son un tratamiento.',
      'Un profesional evalúa qué pasa además del juego. UNICEF explica que el vínculo poco sano con los juegos aparece cuando otras partes de la vida van mal, por ejemplo la escuela o los amigos.',
    ],
    near: [
      'Interesate de verdad por lo que juega. Jugá con él o pedile que te muestre.',
      'Acuerden juntos las reglas y cúmplanlas todos en casa, también los adultos.',
      'Avisá antes de que se termine el tiempo, por ejemplo con un temporizador.',
      'De noche, dejen celulares y consolas fuera del dormitorio, y corten las pantallas dos horas antes de dormir.',
      'No uses la pantalla como premio ni como castigo.',
      'Evitá sacarle los juegos por completo. UNICEF dice que la solución no es esa, sino sumar otras actividades que disfrute.',
      'Hablá de las compras dentro del juego. En las cajas de azar se paga sin saber qué va a tocar, con una lógica parecida a la de las apuestas.',
    ],
    services: [
      'psiquiatria-pediatrica-pereira-rossell',
      'facultad-de-psicologia-udelar',
      'fundacion-manantiales',
      'clinica-universitaria-ucu-psicologia',
      'juego-patologico-casinos',
    ],
    resources: [
      {
        title: 'Videojuegos en la infancia y la adolescencia',
        detail: 'Beneficios, riesgos y qué hacer en casa.',
        url: 'https://www.unicef.org/uruguay/crianza/digital/videojuegos-en-la-infancia-y-adolescencia',
        from: 'UNICEF Uruguay',
      },
      {
        title: 'Los videojuegos también importan',
        detail: 'Hoja corta sobre recompensas, compras dentro del juego y contacto con desconocidos.',
        url: 'https://www.unicef.org/uruguay/media/14556/file/Los%20videojuegos%20tambi%C3%A9n%20importan.pdf',
        from: 'UNICEF Uruguay',
      },
      {
        title: 'Pantallas en casa',
        detail: 'Guía para familias, con ideas para hacer acuerdos y una parte sobre cajas de azar y apuestas.',
        url: 'https://www.unicef.org/uruguay/media/10141/file/Pantallas%20en%20casa.pdf',
        from: 'UNICEF Uruguay',
      },
      {
        title: 'Control parental de PlayStation',
        detail: 'App gratuita para poner tiempo de juego por día, un tope de gasto por mes y permisos para hablar con otros.',
        url: 'https://www.playstation.com/es-uy/ps-family-app/',
        from: 'PlayStation',
      },
      {
        title: 'Control parental de Xbox',
        detail: 'Tiempo de pantalla, gastos, contenidos y privacidad.',
        url: 'https://www.xbox.com/es-ES/family-hub',
        from: 'Xbox',
      },
      {
        title: 'Family Link',
        detail: 'Para celulares y tabletas Android: límites de tiempo por día y por aplicación.',
        url: 'https://families.google/intl/es-419/familylink/',
        from: 'Google',
      },
      {
        title: 'Gaming Addicts Anonymous en español',
        detail:
          'Grupos de ayuda mutua gratuitos para quien quiere dejar de jugar. Son por internet, de otros países y en su mayoría en inglés. Los menores pueden ir; piden que los acompañe un adulto.',
        url: 'https://www.gamingaddictsanonymous.org/es/gaa-espanol/',
        from: 'Gaming Addicts Anonymous',
      },
      {
        title: 'Grupo para familiares de Gaming Addicts Anonymous',
        detail: 'Reunión semanal por internet para padres, parejas y otros familiares. En inglés.',
        url: 'https://www.gamingaddictsanonymous.org/family-and-friends/',
        from: 'Gaming Addicts Anonymous',
      },
      {
        title: 'Adictos a Internet y la Tecnología Anónimos',
        detail: 'Reuniones gratuitas por internet en español, también para videojuegos. Es una organización de otros países.',
        url: 'https://internetaddictsanonymous.org/es/espanol/',
        from: 'ITAA',
      },
      {
        title: 'Campaña sobre las cajas botín',
        detail: 'Explica cómo funcionan estas compras al azar. Es de España.',
        url: 'https://www.dsca.gob.es/es/comunicacion/notas-prensa/consumo-lanza-campana-advertir-peligros-cajas-botin-videojuegos',
        from: 'Ministerio de Consumo de España',
      },
    ],
    unknowns: [
      'No encontramos en Uruguay un servicio público pensado solo para problemas con videojuegos.',
      'El *1020 y Portal Amarillo no dicen en sus páginas si atienden por videojuegos.',
      'Fundación Manantiales, que es privada, habla de videojuegos en su página, pero no explica qué tratamiento da para eso. Preguntá antes de ir.',
      'Las clínicas de universidades no dicen si trabajan este tema. Preguntá al pedir hora.',
      'No encontramos un grupo de ayuda mutua en Uruguay para jugadores o sus familias.',
      'La cobertura de psicoterapia que publica el MSP no nombra los videojuegos. Si la persona tiene más de 30 años, preguntá en su prestador qué le corresponde.',
      'No encontramos en Uruguay una norma sobre las cajas de azar de los videojuegos.',
    ],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'OMS: preguntas sobre el trastorno por videojuegos (en inglés)',
        url: 'https://www.who.int/standards/classifications/frequently-asked-questions/gaming-disorder',
      },
      {
        name: 'OMS: conductas adictivas (en inglés)',
        url: 'https://www.who.int/health-topics/addictive-behaviour',
      },
      {
        name: 'Estado uruguayo: guía Crianzas conectadas (2026)',
        url: 'https://www.gub.uy/sites/gubuy/files/documentos/publicaciones/Documento%20salud%20VF%20%202026%20para%20publicar%20V.1.pdf',
      },
      {
        name: 'UNICEF Uruguay: videojuegos en la infancia y la adolescencia',
        url: 'https://www.unicef.org/uruguay/crianza/digital/videojuegos-en-la-infancia-y-adolescencia',
      },
      {
        name: 'UNICEF Uruguay: Los videojuegos también importan',
        url: 'https://www.unicef.org/uruguay/media/14556/file/Los%20videojuegos%20tambi%C3%A9n%20importan.pdf',
      },
      {
        name: 'UNICEF Uruguay: Pantallas en casa',
        url: 'https://www.unicef.org/uruguay/media/10141/file/Pantallas%20en%20casa.pdf',
      },
      {
        name: 'Ministerio de Salud Pública: modalidad y plazos en salud mental',
        url: 'https://www.gub.uy/ministerio-salud-publica/politicas-y-gestion/modalidad-plazos',
      },
      {
        name: 'Ministerio de Salud Pública: salud mental',
        url: 'https://www.gub.uy/ministerio-salud-publica/salud-mental',
      },
      {
        name: 'Programa de Juego Patológico del Hospital de Clínicas (copia de junio de 2025)',
        url: 'https://web.archive.org/web/20250612221344/https://www.psicologiamedica.hc.edu.uy/index.php/extension/programa-de-prevencion-y-tratamiento-del-juego-patologico',
      },
      {
        name: 'Gaming Addicts Anonymous en español',
        url: 'https://www.gamingaddictsanonymous.org/es/gaa-espanol/',
      },
      {
        name: 'Gaming Addicts Anonymous: reuniones en línea (en inglés)',
        url: 'https://www.gamingaddictsanonymous.org/online-meetings/',
      },
      {
        name: 'Gaming Addicts Anonymous: familia y amigos (en inglés)',
        url: 'https://www.gamingaddictsanonymous.org/family-and-friends/',
      },
      {
        name: 'Adictos a Internet y la Tecnología Anónimos en español',
        url: 'https://internetaddictsanonymous.org/es/espanol/',
      },
      {
        name: 'PlayStation: app para familias',
        url: 'https://www.playstation.com/es-uy/ps-family-app/',
      },
      {
        name: 'Xbox: configuración familiar',
        url: 'https://www.xbox.com/es-ES/family-hub',
      },
      {
        name: 'Google Family Link',
        url: 'https://families.google/intl/es-419/familylink/',
      },
      {
        name: 'Fundación Manantiales: tecnoadicción',
        url: 'https://manantiales.org/tecnoadiccion/',
      },
      {
        name: 'Ministerio de Consumo de España: cajas botín en videojuegos',
        url: 'https://www.dsca.gob.es/es/comunicacion/notas-prensa/consumo-lanza-campana-advertir-peligros-cajas-botin-videojuegos',
      },
    ],
  },
  {
    slug: 'celular-redes-e-internet',
    section: 'adicciones',
    shelf: 'conductas',
    name: 'Celular, redes sociales e internet',
    title: 'Adicción al celular y las redes: qué hacer en Uruguay',
    summary: 'El uso se vuelve problemático cuando la pantalla ocupa el lugar del sueño, los vínculos y las obligaciones.',
    notice:
      'No es un diagnóstico de la OMS. Los especialistas hablan de uso problemático de internet. Muchas aplicaciones están hechas para que te quedes más tiempo: no es solo falta de voluntad.',
    start: [
      'Sacá las notificaciones, borrá las aplicaciones que más te atrapan y usá el medidor de tiempo del celular.',
      'Dejá el celular fuera del dormitorio y cortá las pantallas dos horas antes de dormir.',
      'Pedí en la administración de tu prestador, sea ASSE o una mutualista, una entrevista con el comité de recepción en salud mental. No necesitás que te derive un médico. El plazo para recibirte es de 15 días.',
    ],
    signs: [
      'Bajan las notas o el rendimiento, o deja actividades y obligaciones.',
      'Duerme peor porque usa el celular de noche.',
      'Se irrita de una forma muy desproporcionada cuando se lo sacan.',
      'Miente sobre cuánto tiempo lo usa.',
      'Prefiere la pantalla antes que estar con otras personas.',
      'Le da miedo perderse algo si no está conectado.',
      'Sigue aunque reconoce que le hace mal.',
    ],
    helps: [
      'Empezar por cambios de todos los días: sacar notificaciones, tener menos aplicaciones, medir el tiempo.',
      'Trabajar los hábitos de toda la familia, no solo los de un hijo.',
      'Si no alcanza, la guía del Estado uruguayo propone ayuda profesional, con psicoeducación y terapia conductual.',
      'Un profesional puede ver si detrás hay ansiedad, tristeza, acoso u otra cosa.',
    ],
    near: [
      'Escuchá sin juzgar y sin quitarle importancia.',
      'Armen las reglas juntos: momentos, lugares y horarios sin pantallas. Valen también para los adultos.',
      'No uses la pantalla como premio, como castigo ni para calmar un berrinche.',
      'No te quedes solo en prohibir. UNICEF dice que las prohibiciones por sí solas no garantizan más protección.',
      'Usá el control parental como apoyo. No reemplaza conversar.',
    ],
    services: [
      'facultad-de-psicologia-udelar',
      'psiquiatria-pediatrica-pereira-rossell',
      'centros-ni-silencio-ni-tabu',
      'fundacion-manantiales',
      'clinica-universitaria-ucu-psicologia',
    ],
    resources: [
      {
        title: 'Crianzas conectadas',
        detail: 'Guía para profesionales de la salud y la educación, con tiempos de pantalla por edad y señales de alerta.',
        url: 'https://www.gub.uy/sites/gubuy/files/documentos/publicaciones/Documento%20salud%20VF%20%202026%20para%20publicar%20V.1.pdf',
        from: 'Estado uruguayo',
      },
      {
        title: 'Pantallas en casa',
        detail: 'Guía para familias, con ideas para hacer acuerdos y para cortar sin pelear.',
        url: 'https://www.unicef.org/uruguay/media/10141/file/Pantallas%20en%20casa.pdf',
        from: 'UNICEF Uruguay',
      },
      {
        title: '¿Es buena idea prohibir las redes sociales?',
        detail: 'Qué se gana y qué no con las prohibiciones, y qué puede hacer la familia.',
        url: 'https://www.unicef.org/uruguay/crianza/digital/restricciones',
        from: 'UNICEF Uruguay',
      },
      {
        title: 'Family Link',
        detail: 'Para celulares y tabletas Android de los hijos: límites de tiempo por día y por aplicación.',
        url: 'https://families.google/intl/es-419/familylink/',
        from: 'Google',
      },
      {
        title: 'Adictos a Internet y la Tecnología Anónimos',
        detail:
          'Reuniones gratuitas por internet en español. Es una organización de otros países; las reuniones en persona son en Argentina y España.',
        url: 'https://internetaddictsanonymous.org/es/espanol/',
        from: 'ITAA',
      },
    ],
    unknowns: [
      'No encontramos en Uruguay un servicio público pensado solo para problemas con el celular o las redes.',
      'Fundación Manantiales, que es privada, habla del tema en su página, pero no explica qué tratamiento da. Preguntá antes de ir.',
      'No encontramos un grupo de ayuda mutua que se reúna en persona en Uruguay.',
    ],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Estado uruguayo: guía Crianzas conectadas (2026)',
        url: 'https://www.gub.uy/sites/gubuy/files/documentos/publicaciones/Documento%20salud%20VF%20%202026%20para%20publicar%20V.1.pdf',
      },
      {
        name: 'UNICEF Uruguay: Pantallas en casa',
        url: 'https://www.unicef.org/uruguay/media/10141/file/Pantallas%20en%20casa.pdf',
      },
      {
        name: 'UNICEF Uruguay: ¿es buena idea prohibir las redes sociales?',
        url: 'https://www.unicef.org/uruguay/crianza/digital/restricciones',
      },
      {
        name: 'OMS: conductas adictivas (en inglés)',
        url: 'https://www.who.int/health-topics/addictive-behaviour',
      },
      {
        name: 'Socidrogalcohol: guía clínica de adicciones comportamentales (España, 2024)',
        url: 'https://socidrogalcohol.org/wp-content/uploads/2024/02/Guia_Adicciones_Comportamentales_completa-1.pdf',
      },
      {
        name: 'Ministerio de Salud Pública: modalidad y plazos en salud mental',
        url: 'https://www.gub.uy/ministerio-salud-publica/politicas-y-gestion/modalidad-plazos',
      },
      {
        name: 'Adictos a Internet y la Tecnología Anónimos en español',
        url: 'https://internetaddictsanonymous.org/es/espanol/',
      },
      {
        name: 'Google Family Link',
        url: 'https://families.google/intl/es-419/familylink/',
      },
      {
        name: 'Fundación Manantiales: tecnoadicción',
        url: 'https://manantiales.org/tecnoadiccion/',
      },
    ],
  },
  {
    slug: 'compras-compulsivas',
    section: 'adicciones',
    shelf: 'conductas',
    name: 'Compras compulsivas',
    title: 'Compras compulsivas: señales y ayuda en Uruguay',
    summary: 'Comprar de más, sin poder frenar y con vergüenza o deudas después, es algo que se puede tratar.',
    notice: 'Los manuales de diagnóstico no la reconocen como un trastorno propio. Eso no quita que haga daño ni que puedas pedir ayuda.',
    start: [
      'Pedí en la administración de tu prestador, sea ASSE o una mutualista, una entrevista con el comité de recepción en salud mental. No necesitás que te derive un médico. El plazo para recibirte es de 15 días.',
      'Dejá las tarjetas en casa y llevá solo la plata para lo que vas a comprar.',
      'Pedile a alguien de confianza que te ayude con las tarjetas y las cuentas por un tiempo.',
      'También hay clínicas de universidades y asociaciones que hacen psicoterapia. Preguntá si trabajan este tema.',
    ],
    signs: [
      'Tiene un deseo de comprar que le cuesta frenar.',
      'Lo que alivia es el acto de comprar, más que la cosa comprada.',
      'Guarda lo que compró sin usarlo.',
      'Compra a solas porque le da vergüenza.',
      'Se inquieta o siente ansiedad cuando está cerca de un lugar de compras.',
      'Compra cuando está triste, o cuando siente euforia.',
    ],
    helps: [
      'La psicoterapia, para entender qué dispara las compras y aprender otra respuesta. Un profesional decide de qué tipo.',
      'Al empezar se suelen usar medidas con la plata, si la persona las acepta: llevar lo justo, no tener tarjetas, compartir el control de las cuentas.',
      'Conviene que un profesional mire también el ánimo y la ansiedad, porque las compras pueden ser parte de otra cosa.',
    ],
    services: [
      'facultad-de-psicologia-udelar',
      'clinica-universitaria-ucu-psicologia',
      'red-de-psicologos',
      'audepp',
      'fundacion-manantiales',
    ],
    resources: [
      {
        title: 'Guía clínica de adicciones comportamentales',
        detail: 'Libro para profesionales, con un capítulo sobre las compras. Es de España.',
        url: 'https://socidrogalcohol.org/wp-content/uploads/2024/02/Guia_Adicciones_Comportamentales_completa-1.pdf',
        from: 'Socidrogalcohol',
      },
    ],
    unknowns: [
      'No encontramos en Uruguay un servicio público ni un grupo de ayuda mutua para este problema.',
      'No encontramos un grupo de Deudores Anónimos en Uruguay.',
      'Fundación Manantiales, que es privada, dice que trata las compras compulsivas. No publica precios.',
      'No encontramos consejos de una fuente oficial para la familia.',
    ],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Socidrogalcohol: guía clínica de adicciones comportamentales (España, 2024)',
        url: 'https://socidrogalcohol.org/wp-content/uploads/2024/02/Guia_Adicciones_Comportamentales_completa-1.pdf',
      },
      {
        name: 'Ministerio de Salud Pública: modalidad y plazos en salud mental',
        url: 'https://www.gub.uy/ministerio-salud-publica/politicas-y-gestion/modalidad-plazos',
      },
      {
        name: 'Fundación Manantiales: compras compulsivas',
        url: 'https://manantiales.org/compras-compulsivas/',
      },
    ],
  },
  {
    slug: 'sexo-y-pornografia',
    section: 'adicciones',
    shelf: 'conductas',
    name: 'Sexo y pornografía',
    title: 'Adicción al sexo o la pornografía: ayuda en Uruguay',
    summary: 'Es un problema cuando la persona no logra controlar sus impulsos sexuales y eso daña su vida, no por la cantidad de deseo.',
    notice:
      'La OMS lo llama trastorno por comportamiento sexual compulsivo y lo ubica entre los del control de los impulsos, no entre las adicciones. Tener mucho deseo no es un trastorno. Sentir culpa por motivos morales, por sí mismo, tampoco.',
    start: [
      'Pedí en la administración de tu prestador, sea ASSE o una mutualista, una entrevista con el comité de recepción en salud mental. No necesitás que te derive un médico. El plazo para recibirte es de 15 días.',
      'Si preferís empezar por un grupo, DASA tiene reuniones en Montevideo los martes y los viernes de 19:00 a 20:30.',
      'También hay clínicas de universidades y asociaciones que hacen psicoterapia. Preguntá si trabajan este tema.',
    ],
    signs: [
      'El sexo o la pornografía ocupan el centro de su vida y descuida la salud, los intereses o las obligaciones.',
      'Intentó muchas veces controlarlo o reducirlo y no pudo.',
      'Sigue aunque le traiga problemas, por ejemplo en la pareja, el trabajo o la salud.',
      'Sigue aunque ya no lo disfrute, o lo disfrute muy poco.',
      'Lleva mucho tiempo así, por ejemplo seis meses o más.',
      'Le causa un malestar grande o le complica la vida diaria.',
    ],
    helps: [
      'La consulta con un profesional de la salud mental, que evalúa si hay un trastorno y descarta otras causas.',
      'La psicoterapia, individual o de pareja. El profesional decide con vos.',
      'Los grupos de ayuda mutua, que son entre pares y no son un tratamiento.',
    ],
    services: ['dasa-uruguay', 'facultad-de-psicologia-udelar', 'red-de-psicologos', 'audepp'],
    resources: [
      {
        title: 'El comportamiento sexual compulsivo en la clasificación de la OMS',
        detail: 'Artículo de los especialistas que trabajaron en la definición. En inglés y para profesionales.',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5775124/',
        from: 'World Psychiatry',
      },
      {
        title: 'Adictos a Internet y la Tecnología Anónimos',
        detail:
          'Reuniones gratuitas por internet en español. Su página nombra también la pornografía. Es una organización de otros países.',
        url: 'https://internetaddictsanonymous.org/es/espanol/',
        from: 'ITAA',
      },
    ],
    unknowns: [
      'No encontramos en Uruguay un servicio público que nombre este problema.',
      'El artículo que citamos es de 2018, antes de que la clasificación de la OMS entrara en uso. No pudimos leer el texto final en la página de la OMS.',
      'La página de DASA no tiene fecha. Escribiles antes de ir.',
      'No encontramos consejos de una fuente oficial para la familia o la pareja.',
    ],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'World Psychiatry: comportamiento sexual compulsivo en la CIE-11 (en inglés)',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5775124/',
      },
      {
        name: 'Socidrogalcohol: manual sobre adicciones (España, 2026)',
        url: 'https://socidrogalcohol.org/wp-content/uploads/2026/08/HN-SAB_ESP-doi-1.pdf',
      },
      {
        name: 'Ministerio de Salud Pública: modalidad y plazos en salud mental',
        url: 'https://www.gub.uy/ministerio-salud-publica/politicas-y-gestion/modalidad-plazos',
      },
      {
        name: 'DASA Uruguay: reuniones',
        url: 'https://www.dasa.org.uy/p/reuniones.html',
      },
      {
        name: 'Adictos a Internet y la Tecnología Anónimos en español',
        url: 'https://internetaddictsanonymous.org/es/espanol/',
      },
    ],
  },
  {
    slug: 'alcohol',
    section: 'adicciones',
    shelf: 'sustancias',
    name: 'Alcohol',
    title: 'Alcoholismo: ayuda y grupos gratis en Uruguay',
    summary: 'Cuando cuesta parar o tomar trae problemas y se sigue igual, hay tratamiento y grupos gratuitos.',
    notice:
      'Si tomás mucho y todos los días, no dejes de golpe por tu cuenta. La abstinencia puede ser muy grave y dejar tiene que ser con control médico.',
    start: [
      'Llamá al *1020 desde un celular, que es gratis, o al 2309 1020 desde un teléfono fijo. Atiende las 24 horas y también orienta a la familia.',
      'Hablá con tu médico antes de dejar de golpe, sobre todo si tomás todos los días.',
      'Pedí en la administración de tu prestador, sea ASSE o una mutualista, una entrevista con el comité de recepción en salud mental. No necesitás que te derive un médico. El plazo para recibirte es de 15 días, o de 7 si es por consumo problemático de drogas.',
      'Si tenés 15 años o más y tomar te trae problemas, la unidad de alcohol del Hospital de Clínicas (UNITRA) atiende en forma ambulatoria.',
      'Alcohólicos Anónimos tiene grupos gratuitos: 2400 3501.',
    ],
    urgent: [
      'Después de dejar o bajar el alcohol: convulsiones, fiebre, confusión fuerte, ver o sentir cosas que no están o latidos irregulares.',
      'Una persona que tomó mucho y no responde o está perdiendo la conciencia.',
      'Mientras esperás, si está perdiendo la conciencia: acostala sobre el lado izquierdo y abrigala, aunque haga calor.',
      'Si es una intoxicación, el CIAT orienta por teléfono con médicos toxicólogos: 1722.',
    ],
    signs: [
      'Toma más, o durante más tiempo, de lo que pensaba.',
      'Quiso tomar menos o dejar y no pudo.',
      'Dedica mucho tiempo a conseguir alcohol, tomar o recuperarse.',
      'Falta o rinde menos en el trabajo o el estudio por tomar.',
      'Sigue aunque dañe sus vínculos o su salud.',
      'Dejó actividades que antes le gustaban.',
      'Necesita cada vez más para sentir lo mismo.',
      'Se siente mal cuando se le pasa el efecto.',
    ],
    helps: [
      'El primer paso es una consulta médica para ver cómo dejar o reducir sin riesgo.',
      'La psicoterapia y los programas con grupos, controles y trabajo social.',
      'Hay medicamentos aprobados para algunas personas. Los indica un médico.',
      'Los grupos de ayuda mutua, como Alcohólicos Anónimos, son gratuitos.',
      'El apoyo de la familia y de gente cercana ayuda a dejar.',
    ],
    near: [
      'Buscá un momento tranquilo para hablar, no en medio de una discusión.',
      'Decile que te importa y escuchá sin juzgar ni hacerle sentir culpa.',
      'No respondas con violencia, censura ni reproches.',
      'Pedí ayuda también para vos. La situación puede superarte.',
      'Si estuvo tomando mucho, no lo empujes a dejar de un día para el otro sin un médico.',
      'Al-Anon tiene grupos para familiares y amigos de personas que toman.',
    ],
    services: [
      'linea-1020',
      'unitra-hospital-de-clinicas',
      'alcoholicos-anonimos',
      'ciudadela',
      'portal-amarillo',
      'al-anon-uruguay',
      'asesoramiento-drogas-trabajo',
    ],
    resources: [
      {
        title: 'Guía sobre los usos de drogas',
        detail: 'Qué efectos y riesgos tiene cada sustancia, qué hacer en una urgencia y dónde pedir ayuda en Uruguay.',
        url: 'https://www.gub.uy/junta-nacional-drogas/sites/junta-nacional-drogas/files/documentos/publicaciones/INFO_RIESGOS_GUIA_digital_2026.pdf',
        from: 'Junta Nacional de Drogas',
      },
      {
        title: 'Trastorno por consumo de alcohol',
        detail: 'Señales, tratamiento y riesgos de dejar de golpe. Es de Estados Unidos, en español.',
        url: 'https://medlineplus.gov/spanish/ency/article/000944.htm',
        from: 'MedlinePlus',
      },
      {
        title: 'Alcohol',
        detail: 'Datos sobre el daño que causa el alcohol.',
        url: 'https://www.who.int/es/news-room/fact-sheets/detail/alcohol',
        from: 'Organización Mundial de la Salud',
      },
    ],
    unknowns: [
      'La cobertura de psicoterapia que publica el MSP nombra la cocaína y la pasta base. No nombra el alcohol. Preguntá en tu prestador qué te corresponde.',
    ],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Junta Nacional de Drogas: guía sobre los usos de drogas (2026)',
        url: 'https://www.gub.uy/junta-nacional-drogas/sites/junta-nacional-drogas/files/documentos/publicaciones/INFO_RIESGOS_GUIA_digital_2026.pdf',
      },
      {
        name: 'MedlinePlus: trastorno por consumo de alcohol',
        url: 'https://medlineplus.gov/spanish/ency/article/000944.htm',
      },
      {
        name: 'MedlinePlus: abstinencia alcohólica',
        url: 'https://medlineplus.gov/spanish/ency/article/000764.htm',
      },
      {
        name: 'MedlinePlus: delirium tremens',
        url: 'https://medlineplus.gov/spanish/ency/article/000766.htm',
      },
      {
        name: 'MedlinePlus: trastorno por consumo de sustancias',
        url: 'https://medlineplus.gov/spanish/ency/article/001522.htm',
      },
      {
        name: 'OMS: alcohol',
        url: 'https://www.who.int/es/news-room/fact-sheets/detail/alcohol',
      },
      {
        name: 'Junta Nacional de Drogas: línea gratuita *1020',
        url: 'https://www.gub.uy/junta-nacional-drogas/tramites-y-servicios/servicios/linea-gratuita-1020',
      },
      {
        name: 'Ministerio de Salud Pública: modalidad y plazos en salud mental',
        url: 'https://www.gub.uy/ministerio-salud-publica/politicas-y-gestion/modalidad-plazos',
      },
      {
        name: 'Ministerio de Salud Pública: salud mental',
        url: 'https://www.gub.uy/ministerio-salud-publica/salud-mental',
      },
      {
        name: 'Junta Nacional de Drogas: centros de atención',
        url: 'https://www.gub.uy/junta-nacional-drogas/tramites-y-servicios/servicios/centros-atencion',
      },
      {
        name: 'Alcohólicos Anónimos Uruguay',
        url: 'https://aa.org.uy/',
      },
      {
        name: 'Guía de recursos en drogas de Montevideo (2022)',
        url: 'https://montevideo.gub.uy/sites/default/files/documentos/jddguiaderecursosmontevideo.pdf',
      },
    ],
  },
  {
    slug: 'tabaco-y-vapeo',
    section: 'adicciones',
    shelf: 'sustancias',
    name: 'Tabaco y vapeo',
    title: 'Dejar de fumar o vapear: ayuda gratis en Uruguay',
    summary: 'La nicotina crea dependencia. En Uruguay el tratamiento para dejar es gratuito.',
    notice: 'Haber intentado dejar y volver a fumar es muy común. La mayoría de quienes dejaron lo intentó antes sin lograrlo.',
    start: [
      'Buscá una unidad para dejar de fumar en tu prestador o en el programa del Fondo Nacional de Recursos: 2624 4091, interno 133, de lunes a viernes de 9 a 17.',
      'Escribí por WhatsApp al 091 365 724 y elegí la opción 2, el asistente del Ministerio de Salud para dejar de fumar. Funciona las 24 horas y no reemplaza la consulta médica.',
      'Bajá el manual gratuito del Ministerio, que sirve para tabaco y para vapeo.',
      'Contale a alguien cercano que vas a dejar, para que te acompañe.',
    ],
    urgent: [
      'Si un niño comió cigarrillos, colillas, chicles u otro producto con nicotina: náuseas, diarrea, palidez, corazón acelerado o convulsiones son una urgencia médica.',
      'Si es una intoxicación, el CIAT orienta por teléfono con médicos toxicólogos: 1722.',
    ],
    signs: [
      'Tiene un deseo muy fuerte de fumar o vapear.',
      'A las pocas horas sin nicotina siente ansiedad, tensión o inquietud.',
      'Le cuesta concentrarse sin fumar.',
      'Duerme mal cuando intenta dejar.',
      'Quiso dejar y no pudo.',
      'Sigue aunque ya le afecta la salud.',
    ],
    helps: [
      'La OMS dice que el asesoramiento junto con la medicación puede más que duplicar las posibilidades de dejar.',
      'El tratamiento del Fondo Nacional de Recursos es gratuito e incluye la medicación.',
      'La medicación la indica un profesional según cada caso.',
      'El Ministerio de Salud tiene un asistente por WhatsApp y un manual para dejar de fumar o de vapear por tu cuenta.',
    ],
    near: [
      'Apoyá el intento, también si no es el primero. Los intentos anteriores no son fracasos.',
      'Mantené la casa libre de humo. Ayuda a quien dejó a no volver, y a que los niños no vean fumar como algo de todos los días.',
    ],
    law: [
      'En Uruguay está prohibido vender, importar y publicitar cigarrillos electrónicos, también cuando se presentan como una forma de dejar de fumar.',
    ],
    services: ['programa-tabaquismo-fnr'],
    resources: [
      {
        title: 'Dejar de fumar',
        detail: 'Asistente por WhatsApp, manual para dejar tabaco o vapeo y lista de centros.',
        url: 'https://www.gub.uy/ministerio-salud-publica/dejar-de-fumar',
        from: 'Ministerio de Salud Pública',
      },
      {
        title: 'Ayuda para dejar de fumar',
        detail: 'Unidades de todo el país.',
        url: 'https://www.fnr.gub.uy/contenido_de_program/ayuda-para-dejar-de-fumar/',
        from: 'Fondo Nacional de Recursos',
      },
      {
        title: 'Tabaco',
        detail: 'Datos sobre el tabaco, los cigarrillos electrónicos y otros productos con nicotina.',
        url: 'https://www.who.int/es/news-room/fact-sheets/detail/tobacco',
        from: 'Organización Mundial de la Salud',
      },
    ],
    unknowns: [
      'El programa del Fondo Nacional de Recursos no dice en su página si trata a quien solo vapea. Preguntá al llamar.',
      'No encontramos grupos de ayuda mutua para dejar de fumar en Uruguay.',
    ],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Ministerio de Salud Pública: dejar de fumar',
        url: 'https://www.gub.uy/ministerio-salud-publica/dejar-de-fumar',
      },
      {
        name: 'Fondo Nacional de Recursos: ayuda para dejar de fumar',
        url: 'https://www.fnr.gub.uy/contenido_de_program/ayuda-para-dejar-de-fumar/',
      },
      {
        name: 'OMS: tabaco',
        url: 'https://www.who.int/es/news-room/fact-sheets/detail/tobacco',
      },
      {
        name: 'MedlinePlus: la nicotina y el tabaco',
        url: 'https://medlineplus.gov/spanish/ency/article/000953.htm',
      },
      {
        name: 'Decreto 125/025, sobre los dispositivos electrónicos para fumar',
        url: 'https://www.gub.uy/ministerio-salud-publica/institucional/normativa/decreto-n-125025-se-sustituye-articulo-1o-del-decreto-534009',
      },
      {
        name: 'Junta Nacional de Drogas: guía sobre los usos de drogas (2026)',
        url: 'https://www.gub.uy/junta-nacional-drogas/sites/junta-nacional-drogas/files/documentos/publicaciones/INFO_RIESGOS_GUIA_digital_2026.pdf',
      },
      {
        name: 'MIDES, guía de recursos: programa de tratamiento del tabaquismo',
        url: 'https://guiaderecursos.mides.gub.uy/90589/programa-tratamiento-de-tabaquismo',
      },
    ],
  },
  {
    slug: 'cannabis',
    section: 'adicciones',
    shelf: 'sustancias',
    name: 'Cannabis',
    title: 'Marihuana: cuándo es un problema y dónde pedir ayuda',
    summary: 'Que sea legal no evita que a algunas personas les cueste parar o que les afecte la memoria, el estudio o el ánimo.',
    notice:
      'Quien tuvo una psicosis o tiene predisposición corre más riesgo: el cannabis puede desencadenarla o empeorarla. Tampoco se recomienda en menores, en el embarazo ni al manejar.',
    start: [
      'Llamá al *1020 desde un celular, que es gratis, o al 2309 1020 desde un teléfono fijo. Atiende las 24 horas y también orienta a la familia.',
      'También podés ir a un centro Ciudadela sin pedir hora. Hay en todo el país, son gratuitos y te orientan sobre dónde tratarte.',
      'Pedí en la administración de tu prestador, sea ASSE o una mutualista, una entrevista con el comité de recepción en salud mental. No necesitás que te derive un médico. El plazo para recibirte es de 15 días, o de 7 si es por consumo problemático de drogas.',
      'Si es un adolescente de 10 a 17 años, INAU tiene una policlínica de adicciones. De 12 a 30 años y con ASSE, está Portal Amarillo.',
      'Si querés un grupo, Narcóticos Anónimos recibe a quien quiere dejar cualquier droga: 2901 3282.',
    ],
    urgent: [
      'Pánico o ansiedad que no pasa, o ver, oír o creer cosas que no son reales. Si sigue, llevá a la persona a un centro de salud y no la dejes sola.',
      'Alguien comió algo con cannabis sin saberlo, sobre todo si es un niño. Por la boca los efectos son más fuertes y duran más.',
      'Mientras tanto: llevala a un lugar tranquilo, quedate con ella y decile con calma que va a pasar.',
      'Si está mareada o con vómitos, acostala con las piernas levantadas y la cabeza hacia un lado.',
      'Si es una intoxicación, el CIAT orienta por teléfono con médicos toxicólogos: 1722.',
    ],
    signs: [
      'Consume más de lo que pensaba, o quiere reducir y no puede.',
      'Siente una necesidad fuerte de consumir.',
      'Necesita cada vez más para el mismo efecto.',
      'Le cuesta concentrarse, aprender o acordarse de cosas.',
      'Cuando intenta dejar siente ansiedad o irritabilidad, o duerme mal.',
      'Sigue aunque le traiga problemas con la gente, el estudio, el trabajo o la salud.',
    ],
    helps: [
      'La psicoterapia, para entender qué lleva a consumir y cambiarlo. Es el tratamiento principal.',
      'Hoy no hay un medicamento que reduzca el consumo de cannabis bloqueando sus efectos.',
      'Sumar a la familia o a amigos en el tratamiento puede ayudar a sostener el cambio.',
      'Los grupos de ayuda mutua son una opción gratuita.',
    ],
    near: [
      'Buscá un momento tranquilo para hablar, no en medio de una discusión.',
      'Decile que te importa y escuchá sin juzgar ni hacerle sentir culpa.',
      'No respondas con violencia, censura ni reproches.',
      'Pedí ayuda también para vos. La situación puede superarte.',
    ],
    law: [
      'Las personas mayores de 18 años que residen en Uruguay pueden acceder al cannabis de tres formas legales, todas con registro: cultivo en casa, clubes y comercios autorizados.',
    ],
    services: ['linea-1020', 'ciudadela', 'inau-policlinica-adicciones', 'portal-amarillo', 'narcoticos-anonimos', 'nar-anon-uruguay'],
    resources: [
      {
        title: 'Guía sobre los usos de drogas',
        detail: 'Qué efectos y riesgos tiene cada sustancia, qué hacer en una urgencia y dónde pedir ayuda en Uruguay.',
        url: 'https://www.gub.uy/junta-nacional-drogas/sites/junta-nacional-drogas/files/documentos/publicaciones/INFO_RIESGOS_GUIA_digital_2026.pdf',
        from: 'Junta Nacional de Drogas',
      },
      {
        title: 'Uso de marihuana',
        detail: 'Efectos, señales de dependencia y tratamiento. Es de Estados Unidos, en español.',
        url: 'https://medlineplus.gov/spanish/ency/patientinstructions/000796.htm',
        from: 'MedlinePlus',
      },
    ],
    unknowns: [
      'La cobertura de psicoterapia que publica el MSP nombra la cocaína y la pasta base. No nombra el cannabis. Preguntá en tu prestador qué te corresponde.',
      'No encontramos en Uruguay un tratamiento público solo para el cannabis.',
    ],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Junta Nacional de Drogas: guía sobre los usos de drogas (2026)',
        url: 'https://www.gub.uy/junta-nacional-drogas/sites/junta-nacional-drogas/files/documentos/publicaciones/INFO_RIESGOS_GUIA_digital_2026.pdf',
      },
      {
        name: 'MedlinePlus: uso de marihuana',
        url: 'https://medlineplus.gov/spanish/ency/patientinstructions/000796.htm',
      },
      {
        name: 'MedlinePlus: trastorno por consumo de sustancias',
        url: 'https://medlineplus.gov/spanish/ency/article/001522.htm',
      },
      {
        name: 'Junta Nacional de Drogas: línea gratuita *1020',
        url: 'https://www.gub.uy/junta-nacional-drogas/tramites-y-servicios/servicios/linea-gratuita-1020',
      },
      {
        name: 'Ministerio de Salud Pública: modalidad y plazos en salud mental',
        url: 'https://www.gub.uy/ministerio-salud-publica/politicas-y-gestion/modalidad-plazos',
      },
      {
        name: 'Ministerio de Salud Pública: salud mental',
        url: 'https://www.gub.uy/ministerio-salud-publica/salud-mental',
      },
      {
        name: 'Junta Nacional de Drogas: centros de atención',
        url: 'https://www.gub.uy/junta-nacional-drogas/tramites-y-servicios/servicios/centros-atencion',
      },
      {
        name: 'Narcóticos Anónimos Uruguay',
        url: 'https://www.na.org.uy/index.php?id_prod=60&noticia=contacto',
      },
      {
        name: 'Guía de recursos en drogas de Montevideo (2022)',
        url: 'https://montevideo.gub.uy/sites/default/files/documentos/jddguiaderecursosmontevideo.pdf',
      },
      {
        name: 'Junta Nacional de Drogas: Portal Amarillo',
        url: 'https://www.gub.uy/junta-nacional-drogas/tramites-y-servicios/servicios/portal-amarillo',
      },
    ],
  },
  {
    slug: 'cocaina-y-pasta-base',
    section: 'adicciones',
    shelf: 'sustancias',
    name: 'Cocaína y pasta base',
    title: 'Cocaína y pasta base: ayuda y centros en Uruguay',
    summary: 'Generan una dependencia fuerte. En Uruguay hay atención gratuita, centros residenciales y grupos, también para la familia.',
    start: [
      'Llamá al *1020 desde un celular, que es gratis, o al 2309 1020 desde un teléfono fijo. Atiende las 24 horas y también orienta a la familia.',
      'También podés ir a un centro Ciudadela sin pedir hora. Hay en todo el país, son gratuitos y te orientan sobre dónde tratarte.',
      'Pedí en la administración de tu prestador, sea ASSE o una mutualista, una entrevista con el comité de recepción en salud mental. No necesitás que te derive un médico. El plazo para recibirte es de 15 días, o de 7 si es por consumo problemático de drogas.',
      'Pedí en esa entrevista la psicoterapia que cubre el plan de salud para cocaína y pasta base.',
      'Narcóticos Anónimos tiene línea telefónica: 2901 3282.',
    ],
    urgent: [
      'Corazón muy acelerado o irregular, o señales de un infarto o de un ataque cerebral.',
      'Convulsiones, mucha fiebre o piel azulada.',
      'Dificultad para respirar.',
      'Confusión, mucha agitación o pérdida de contacto con la realidad.',
      'Mientras esperás, llevá a la persona a un lugar tranquilo, fresco y seguro.',
      'Decile al equipo médico qué consumió y si tomó alcohol. Juntos dañan más el corazón y el hígado.',
      'Si es una intoxicación, el CIAT orienta por teléfono con médicos toxicólogos: 1722.',
    ],
    signs: [
      'Consume más de lo que pensaba, o quiere parar y no puede.',
      'Siente ganas muy fuertes de consumir.',
      'Pasa gran parte del día pensando en la droga, buscándola o recuperándose.',
      'Siente mucha angustia, cansancio o irritabilidad cuando se va el efecto.',
      'Tiene ansiedad, desconfianza extrema, ataques de pánico o alucinaciones.',
      'Perdió peso, duerme mal o le falla la memoria.',
      'Descuida vínculos, trabajo, estudio o salud.',
    ],
    helps: [
      'La psicoterapia. El plan de salud cubre 48 sesiones individuales por año para el consumo problemático de cocaína y pasta base.',
      'El tratamiento ambulatorio, los centros de día y los centros residenciales, según cada caso.',
      'Hoy no hay un medicamento que reduzca el consumo de cocaína bloqueando sus efectos.',
      'Los grupos de ayuda mutua, como Narcóticos Anónimos, son gratuitos.',
    ],
    near: [
      'Buscá un momento tranquilo para hablar, no en medio de una discusión.',
      'Decile que te importa y escuchá sin juzgar ni hacerle sentir culpa.',
      'No respondas con violencia, censura ni reproches.',
      'Pedí ayuda también para vos. La situación puede superarte.',
      'Pedí en tu prestador los grupos para familiares de personas con consumo de cocaína y pasta base. Son gratuitos, hasta 16 encuentros por año, y podés ir sin que te deriven.',
      'Nar-Anon tiene grupos para familiares en Montevideo, en varios departamentos y por Zoom.',
    ],
    services: [
      'linea-1020',
      'ciudadela',
      'portal-amarillo',
      'el-jaguel',
      'chanaes',
      'casabierta',
      'narcoticos-anonimos',
      'nar-anon-uruguay',
      'inau-policlinica-adicciones',
      'unidad-movil-uma',
    ],
    resources: [
      {
        title: 'Guía sobre los usos de drogas',
        detail: 'Qué efectos y riesgos tiene cada sustancia, qué hacer en una urgencia y dónde pedir ayuda en Uruguay.',
        url: 'https://www.gub.uy/junta-nacional-drogas/sites/junta-nacional-drogas/files/documentos/publicaciones/INFO_RIESGOS_GUIA_digital_2026.pdf',
        from: 'Junta Nacional de Drogas',
      },
      {
        title: 'Uso de cocaína',
        detail: 'Daños, señales de dependencia y tratamiento. Es de Estados Unidos, en español.',
        url: 'https://medlineplus.gov/spanish/ency/patientinstructions/000793.htm',
        from: 'MedlinePlus',
      },
    ],
    unknowns: ['No encontramos publicado cuánto se espera hoy por un lugar en un centro residencial.'],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Junta Nacional de Drogas: guía sobre los usos de drogas (2026)',
        url: 'https://www.gub.uy/junta-nacional-drogas/sites/junta-nacional-drogas/files/documentos/publicaciones/INFO_RIESGOS_GUIA_digital_2026.pdf',
      },
      {
        name: 'Ministerio de Salud Pública: salud mental',
        url: 'https://www.gub.uy/ministerio-salud-publica/salud-mental',
      },
      {
        name: 'Ministerio de Salud Pública: modalidad y plazos en salud mental',
        url: 'https://www.gub.uy/ministerio-salud-publica/politicas-y-gestion/modalidad-plazos',
      },
      {
        name: 'Junta Nacional de Drogas: línea gratuita *1020',
        url: 'https://www.gub.uy/junta-nacional-drogas/tramites-y-servicios/servicios/linea-gratuita-1020',
      },
      {
        name: 'MedlinePlus: uso de cocaína',
        url: 'https://medlineplus.gov/spanish/ency/patientinstructions/000793.htm',
      },
      {
        name: 'MedlinePlus: intoxicación con cocaína',
        url: 'https://medlineplus.gov/spanish/ency/article/000946.htm',
      },
      {
        name: 'MedlinePlus: trastorno por consumo de sustancias',
        url: 'https://medlineplus.gov/spanish/ency/article/001522.htm',
      },
      {
        name: 'Junta Nacional de Drogas: centros de atención',
        url: 'https://www.gub.uy/junta-nacional-drogas/tramites-y-servicios/servicios/centros-atencion',
      },
      {
        name: 'Narcóticos Anónimos Uruguay',
        url: 'https://www.na.org.uy/index.php?id_prod=60&noticia=contacto',
      },
    ],
  },
  {
    slug: 'tranquilizantes',
    section: 'adicciones',
    shelf: 'sustancias',
    name: 'Tranquilizantes y pastillas para dormir',
    title: 'Dejar tranquilizantes y pastillas para dormir',
    summary: 'Son medicamentos útiles por un tiempo. El cuerpo puede acostumbrarse, y dejarlos necesita un médico.',
    notice:
      'No los dejes de golpe ni bajes la dosis por tu cuenta. Cortar de repente puede causar convulsiones. Se dejan de a poco y con un médico.',
    start: [
      'Pedí hora con el médico que te los receta, o con tu médico de cabecera. Decile hace cuánto los tomás, cuánto y si tomás alcohol.',
      'Mientras tanto, seguí la indicación que tenés y no la cambies por tu cuenta.',
      'Pedí en la administración de tu prestador, sea ASSE o una mutualista, una entrevista con el comité de recepción en salud mental. No necesitás que te derive un médico. El plazo para recibirte es de 15 días, o de 7 si es por consumo problemático de drogas.',
      'Llamá al *1020 desde un celular, que es gratis, o al 2309 1020 desde un teléfono fijo. Atiende las 24 horas y también orienta a la familia.',
    ],
    urgent: [
      'Después de dejar o bajar la dosis: convulsiones, temblores fuertes, ver u oír cosas que no están o ideas de hacerse daño.',
      'Después de tomar de más, o de mezclar con alcohol u opioides: mucho sueño, respiración lenta o difícil, o que no responde.',
      'Si es una intoxicación, el CIAT orienta por teléfono con médicos toxicólogos: 1722. Tené la caja a mano para decir qué tomó.',
      'Si hay ideas de morir, el 0800 0767 y el *0767 atienden gratis las 24 horas.',
    ],
    signs: [
      'Los toma desde hace mucho y le cuesta imaginarse sin ellos.',
      'Necesita más cantidad para el mismo efecto.',
      'Los toma sin receta, o de otra forma que la indicada.',
      'Vuelven más fuertes la ansiedad o el insomnio si saltea una toma o intenta dejar.',
      'Tiene temblores, sudor, náuseas o el corazón acelerado cuando intenta dejar.',
      'Olvida cosas recientes.',
      'Los mezcla con alcohol o con otras drogas.',
    ],
    helps: [
      'Un plan para bajarlos de a poco, hecho y controlado por un médico. No hay un ritmo que sirva para todos.',
      'La psicoterapia y los cambios en la vida diaria, para tratar la ansiedad o el insomnio de otra manera.',
      'Seguir tomándolos también puede ser lo indicado. Lo decide el médico con vos.',
    ],
    near: [
      'No le saques las pastillas de golpe.',
      'Si es una persona mayor, ayudala a organizar los remedios y a contarle al médico todo lo que toma.',
      'No compartas tus pastillas ni se las des a un niño.',
      'Guardalas fuera del alcance de niños y adolescentes.',
    ],
    services: ['equipos-salud-mental-asse', 'linea-1020', 'farmacovigilancia-msp', 'portal-amarillo', 'narcoticos-anonimos'],
    resources: [
      {
        title: 'Guía sobre los usos de drogas',
        detail: 'Qué efectos y riesgos tiene cada sustancia, qué hacer en una urgencia y dónde pedir ayuda en Uruguay.',
        url: 'https://www.gub.uy/junta-nacional-drogas/sites/junta-nacional-drogas/files/documentos/publicaciones/INFO_RIESGOS_GUIA_digital_2026.pdf',
        from: 'Junta Nacional de Drogas',
      },
      {
        title: 'Ficha de una benzodiacepina',
        detail: 'Advertencias sobre mezclas, dependencia y suspensión brusca. Es de Estados Unidos, en español.',
        url: 'https://medlineplus.gov/spanish/druginfo/meds/a682047-es.html',
        from: 'MedlinePlus',
      },
      {
        title: 'Consumo de benzodiacepinas en Uruguay',
        detail: 'Informe del Ministerio sobre cuánto se usan y qué riesgos tienen. Es de 2017 y para profesionales.',
        url: 'https://www.gub.uy/ministerio-salud-publica/sites/ministerio-salud-publica/files/documentos/publicaciones/Consumo%20de%20Benzodiacepinas%20y%20otros%20sicof%C3%A1rmacos%20en%20territorio%20nacional%C2%A02017.pdf',
        from: 'Ministerio de Salud Pública',
      },
    ],
    unknowns: [
      'No encontramos en Uruguay un servicio dedicado a dejar los tranquilizantes. El camino es tu médico.',
      'No encontramos un informe del Ministerio más nuevo que el de 2017.',
    ],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Junta Nacional de Drogas: guía sobre los usos de drogas (2026)',
        url: 'https://www.gub.uy/junta-nacional-drogas/sites/junta-nacional-drogas/files/documentos/publicaciones/INFO_RIESGOS_GUIA_digital_2026.pdf',
      },
      {
        name: 'Ministerio de Salud Pública: consumo de benzodiacepinas en el país (2017)',
        url: 'https://www.gub.uy/ministerio-salud-publica/sites/ministerio-salud-publica/files/documentos/publicaciones/Consumo%20de%20Benzodiacepinas%20y%20otros%20sicof%C3%A1rmacos%20en%20territorio%20nacional%C2%A02017.pdf',
      },
      {
        name: 'MedlinePlus: información sobre una benzodiacepina',
        url: 'https://medlineplus.gov/spanish/druginfo/meds/a682047-es.html',
      },
      {
        name: 'Junta Nacional de Drogas: línea gratuita *1020',
        url: 'https://www.gub.uy/junta-nacional-drogas/tramites-y-servicios/servicios/linea-gratuita-1020',
      },
      {
        name: 'Ministerio de Salud Pública: modalidad y plazos en salud mental',
        url: 'https://www.gub.uy/ministerio-salud-publica/politicas-y-gestion/modalidad-plazos',
      },
      {
        name: 'Ministerio de Salud Pública: salud mental',
        url: 'https://www.gub.uy/ministerio-salud-publica/salud-mental',
      },
      {
        name: 'MedlinePlus: trastorno por consumo de sustancias',
        url: 'https://medlineplus.gov/spanish/ency/article/001522.htm',
      },
    ],
  },
  {
    slug: 'drogas-sinteticas-y-opioides',
    section: 'adicciones',
    shelf: 'sustancias',
    name: 'Drogas sintéticas, estimulantes y opioides',
    title: 'Drogas sintéticas y opioides: ayuda en Uruguay',
    summary: 'En las drogas sintéticas no se sabe qué hay en cada una. Los opioides, también los recetados, pueden frenar la respiración.',
    notice: 'Si alguien no responde o respira con dificultad, es una emergencia. Pedí ayuda sin demora y contá qué consumió.',
    start: [
      'Llamá al *1020 desde un celular, que es gratis, o al 2309 1020 desde un teléfono fijo. Atiende las 24 horas y también orienta a la familia.',
      'También podés ir a un centro Ciudadela sin pedir hora. Hay en todo el país, son gratuitos y te orientan sobre dónde tratarte.',
      'Pedí en la administración de tu prestador, sea ASSE o una mutualista, una entrevista con el comité de recepción en salud mental. No necesitás que te derive un médico. El plazo para recibirte es de 15 días, o de 7 si es por consumo problemático de drogas.',
      'Narcóticos Anónimos recibe a quien quiere dejar cualquier droga: 2901 3282.',
    ],
    urgent: [
      'Con opioides: pupilas muy chicas, que no despierte, que respire lento o con dificultad, uñas o labios azulados.',
      'Con éxtasis u otros estimulantes: mucha temperatura, confusión, convulsiones o que no responda. El golpe de calor hay que atenderlo enseguida.',
      'Agitación, delirios o alucinaciones que no ceden.',
      'Mientras esperás, llevá a la persona a un lugar aireado, tranquilo y fresco. No le des líquidos ni comida.',
      'Juntá información sobre lo que consumió, y el envase si es un medicamento. No la hagas vomitar salvo que un médico te lo indique.',
      'Si deja de respirar, dale respiración boca a boca.',
      'Si es una intoxicación, el CIAT orienta por teléfono con médicos toxicólogos: 1722.',
    ],
    signs: [
      'Consume más de lo que pensaba, o quiere parar y no puede.',
      'Siente ganas muy fuertes de consumir.',
      'Necesita cada vez más para el mismo efecto.',
      'Pasa gran parte del día pensando en la droga, buscándola o recuperándose.',
      'Tiene cambios de ánimo o le falla la memoria.',
      'Usa un calmante para el dolor de otra forma que la recetada.',
      'Sigue aunque le traiga problemas con la gente, el trabajo, el estudio o la salud.',
    ],
    helps: [
      'La psicoterapia y los programas ambulatorios, de día o residenciales, según cada caso.',
      'Para la dependencia a opioides existen medicamentos que indica y controla un médico.',
      'Si tomás un opioide recetado, no lo cambies por tu cuenta: hablalo con quien te lo indicó.',
      'Los grupos de ayuda mutua, como Narcóticos Anónimos, son gratuitos.',
    ],
    near: [
      'Buscá un momento tranquilo para hablar, no en medio de una discusión.',
      'Decile que te importa y escuchá sin juzgar ni hacerle sentir culpa.',
      'No respondas con violencia, censura ni reproches.',
      'Pedí ayuda también para vos. La situación puede superarte.',
      'Si toma opioides recetados, avisale que mezclarlos con alcohol o tranquilizantes es peligroso.',
    ],
    services: ['linea-1020', 'ciudadela', 'portal-amarillo', 'narcoticos-anonimos', 'nar-anon-uruguay', 'inau-policlinica-adicciones'],
    resources: [
      {
        title: 'Guía sobre los usos de drogas',
        detail: 'Qué efectos y riesgos tiene cada sustancia, qué hacer en una urgencia y dónde pedir ayuda en Uruguay.',
        url: 'https://www.gub.uy/junta-nacional-drogas/sites/junta-nacional-drogas/files/documentos/publicaciones/INFO_RIESGOS_GUIA_digital_2026.pdf',
        from: 'Junta Nacional de Drogas',
      },
      {
        title: 'Sobredosis de opioides',
        detail: 'Cómo reconocerla y qué se sabe sobre cómo evitarla.',
        url: 'https://www.who.int/es/news-room/fact-sheets/detail/opioid-overdose',
        from: 'Organización Mundial de la Salud',
      },
    ],
    unknowns: [
      'No encontramos si en Uruguay se consigue naloxona fuera de un servicio de salud. Es el medicamento que revierte una sobredosis de opioides.',
      'La guía de 2026 dice que en Uruguay solo hay opioides de uso médico, y que el país está atento a la posible llegada de fentanilo ilegal.',
      'La cobertura de psicoterapia que publica el MSP nombra la cocaína y la pasta base. No nombra estas drogas. Preguntá en tu prestador qué te corresponde.',
    ],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Junta Nacional de Drogas: guía sobre los usos de drogas (2026)',
        url: 'https://www.gub.uy/junta-nacional-drogas/sites/junta-nacional-drogas/files/documentos/publicaciones/INFO_RIESGOS_GUIA_digital_2026.pdf',
      },
      {
        name: 'OMS: sobredosis de opioides',
        url: 'https://www.who.int/es/news-room/fact-sheets/detail/opioid-overdose',
      },
      {
        name: 'MedlinePlus: intoxicación con opioides',
        url: 'https://medlineplus.gov/spanish/ency/article/007285.htm',
      },
      {
        name: 'MedlinePlus: trastorno por consumo de sustancias',
        url: 'https://medlineplus.gov/spanish/ency/article/001522.htm',
      },
      {
        name: 'Junta Nacional de Drogas: línea gratuita *1020',
        url: 'https://www.gub.uy/junta-nacional-drogas/tramites-y-servicios/servicios/linea-gratuita-1020',
      },
      {
        name: 'Ministerio de Salud Pública: modalidad y plazos en salud mental',
        url: 'https://www.gub.uy/ministerio-salud-publica/politicas-y-gestion/modalidad-plazos',
      },
      {
        name: 'Ministerio de Salud Pública: salud mental',
        url: 'https://www.gub.uy/ministerio-salud-publica/salud-mental',
      },
      {
        name: 'Junta Nacional de Drogas: centros de atención',
        url: 'https://www.gub.uy/junta-nacional-drogas/tramites-y-servicios/servicios/centros-atencion',
      },
      {
        name: 'Narcóticos Anónimos Uruguay',
        url: 'https://www.na.org.uy/index.php?id_prod=60&noticia=contacto',
      },
    ],
  },
  {
    slug: 'familiares',
    section: 'adicciones',
    shelf: 'familia',
    name: 'Familiares de una persona con una adicción',
    title: 'Tengo un familiar con una adicción: qué hacer',
    summary: 'Podés pedir ayuda para vos aunque la otra persona todavía no quiera tratarse.',
    start: [
      'Llamá al *1020 desde un celular, que es gratis, o al 2309 1020 desde un teléfono fijo. Atiende las 24 horas y también orienta a la familia.',
      'Pedí en tu prestador los grupos para familiares de personas con consumo de cocaína o pasta base. Son gratuitos, hasta 16 encuentros por año, y podés ir sin que te deriven.',
      'Si es por alcohol, Al-Anon: 2915 6360. Si es por drogas, Nar-Anon: 098 554 588. Si es por juego, Jug-Anon: 2575 5396.',
      'Si es por juego, el 0800 8631 también orienta a familiares. Es gratis.',
    ],
    urgent: [
      'La persona no responde, respira mal, tiene convulsiones, está muy confundida o ve cosas que no están.',
      'Si es una intoxicación, el CIAT orienta por teléfono con médicos toxicólogos: 1722.',
      'Si dice que quiere morir, quedate con ella y llamá al 0800 0767, o al *0767 desde un celular. Es gratis y atiende las 24 horas.',
      'Si hay violencia y corrés peligro, llamá al 911.',
    ],
    signs: [
      'Ponés excusas o tapás lo que hace.',
      'Dormís mal por la preocupación.',
      'Te preguntás si es culpa tuya.',
      'Dejaste de salir o de ver gente.',
      'Falta plata en casa o aumentan las cuentas.',
      'Las discusiones se vuelven hostiles o violentas.',
      'Tratás de controlar la situación y nada funciona.',
    ],
    helps: [
      'Los grupos de ayuda mutua para familiares: Al-Anon si es por alcohol, Nar-Anon si es por drogas, Jug-Anon si es por juego. Son entre pares.',
      'Los grupos con profesionales que ofrece tu prestador para familiares de personas con consumo de cocaína o pasta base.',
      'La orientación del *1020 y de los centros Ciudadela, también para familiares.',
      'La psicoterapia para vos, si la necesitás.',
    ],
    near: [
      'Buscá un momento tranquilo para hablar, no en medio de una discusión.',
      'Decile que te importa y escuchá sin juzgar ni hacerle sentir culpa.',
      'No respondas con violencia, censura ni reproches.',
      'Pedí ayuda también para vos. La situación puede superarte.',
      'Tratala con respeto en lugar de confrontar. Así suele negar menos el problema.',
      'Si es por juego, no pagues sus deudas sin consultar antes con el programa.',
      'Si toma mucho alcohol o tranquilizantes, no la empujes a dejar de golpe: puede ser peligroso.',
    ],
    services: ['linea-1020', 'al-anon-uruguay', 'nar-anon-uruguay', 'jug-anon', 'ciudadela', 'fundacion-manantiales'],
    resources: [
      {
        title: 'Guía sobre los usos de drogas',
        detail: 'Qué efectos y riesgos tiene cada sustancia, qué hacer en una urgencia y dónde pedir ayuda en Uruguay.',
        url: 'https://www.gub.uy/junta-nacional-drogas/sites/junta-nacional-drogas/files/documentos/publicaciones/INFO_RIESGOS_GUIA_digital_2026.pdf',
        from: 'Junta Nacional de Drogas',
      },
      {
        title: 'Preguntas de Nar-Anon',
        detail: 'Preguntas para saber si un grupo para familiares te puede servir. No es un diagnóstico.',
        url: 'https://naranon.org.uy/',
        from: 'Nar-Anon Uruguay',
      },
    ],
    unknowns: [
      'No encontramos un grupo activo de Alateen, el de Al-Anon para adolescentes, ni de Codependientes Anónimos en Uruguay.',
      'La lista del MSP nombra cocaína y pasta base para los grupos de familiares. Si es por otra droga, por alcohol o por juego, preguntá en tu prestador.',
    ],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Junta Nacional de Drogas: línea gratuita *1020',
        url: 'https://www.gub.uy/junta-nacional-drogas/tramites-y-servicios/servicios/linea-gratuita-1020',
      },
      {
        name: 'Ministerio de Salud Pública: salud mental',
        url: 'https://www.gub.uy/ministerio-salud-publica/salud-mental',
      },
      {
        name: 'Junta Nacional de Drogas: guía sobre los usos de drogas (2026)',
        url: 'https://www.gub.uy/junta-nacional-drogas/sites/junta-nacional-drogas/files/documentos/publicaciones/INFO_RIESGOS_GUIA_digital_2026.pdf',
      },
      {
        name: 'Nar-Anon Uruguay',
        url: 'https://naranon.org.uy/',
      },
      {
        name: 'Nar-Anon Uruguay: reuniones',
        url: 'https://naranon.org.uy/reuniones/',
      },
      {
        name: 'Mapeo de la Sociedad Civil: Al-Anon',
        url: 'https://www.mapeosociedadcivil.uy/organizaciones/familiares-y-amigos-de-alcoholicos-anonimos/',
      },
      {
        name: 'Programa de Juego Patológico del Hospital de Clínicas (copia de junio de 2025)',
        url: 'https://web.archive.org/web/20250612221344/https://www.psicologiamedica.hc.edu.uy/index.php/extension/programa-de-prevencion-y-tratamiento-del-juego-patologico',
      },
      {
        name: 'Universidad de la República: ludopatía, una problemática que crece',
        url: 'https://udelar.edu.uy/noticias/ludopatia-una-problematica-que-crece',
      },
      {
        name: 'MedlinePlus: trastorno por consumo de sustancias',
        url: 'https://medlineplus.gov/spanish/ency/article/001522.htm',
      },
      {
        name: 'Junta Nacional de Drogas: centros de atención',
        url: 'https://www.gub.uy/junta-nacional-drogas/tramites-y-servicios/servicios/centros-atencion',
      },
      {
        name: 'Jug-Anon Uruguay',
        url: 'https://www.juganon.com/',
      },
    ],
  },
];
