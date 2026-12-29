import type { Benefit } from '@/lib/benefits';

export const TRANSPORT: Benefit[] = [
  {
    slug: 'montevideo-tarjeta-gestion-social',
    name: 'Boletos gratis en Montevideo: Tarjeta de Gestión Social',
    area: 'transporte',
    where: ['Montevideo'],
    summary:
      'Tarjeta con boletos gratis del Sistema de Transporte Metropolitano (STM) para personas con discapacidad, incluida la psíquica, o en ciertos tratamientos.',
    mental:
      'La discapacidad psíquica está nombrada. El reglamento médico tiene una lista de salud mental que incluye depresión, esquizofrenia, trastorno bipolar, de ansiedad, límite de la personalidad, obsesivo compulsivo y por estrés postraumático, y admite otros. Igual lo define el médico de la Intendencia.',
    gives: [
      'Boletos gratis en el STM. El reglamento médico de la Intendencia habla de 40 a 80 por mes, según el diagnóstico y cada cuánto vas a consulta y a rehabilitación.',
      'Para los diagnósticos de salud mental, la tabla de ese reglamento indica 80 boletos por mes.',
      'Dura 5 años o 1 año en salud mental, según el diagnóstico.',
    ],
    who: [
      'Personas desde los 6 años con discapacidad auditiva, visual, motriz, intelectual o psíquica.',
      'También personas en tratamiento por VIH, diálisis, cáncer y otros.',
      'Decide un médico certificador de la Intendencia a partir del formulario de tu médico. El diagnóstico solo no alcanza.',
      'Los niños que van a una escuela especial de ANEP la piden en la escuela.',
    ],
    papers: [
      'Formulario médico de la Intendencia, completo y firmado por quien te atiende. Pide diagnóstico, tratamiento, cada cuánto tenés consulta y qué rehabilitación hacés. Si está incompleto no lo aceptan.',
      'Cédula vigente.',
      'Constancia de domicilio: recibo de ANTEL, OSE o UTE, constancia policial, o nota del refugio si estás en situación de calle.',
      'Si vas a un centro de rehabilitación que el médico no anotó: constancia firmada del centro, con la frecuencia.',
      'Si cobrás pensión por invalidez o jubilación por incapacidad: el comprobante.',
    ],
    steps: [
      'Bajá el formulario médico de la página del trámite.',
      'Pedile a tu médico tratante que lo complete entero, con la frecuencia de consultas y de rehabilitación.',
      'Llevá todo a Soriano 1426, planta baja, de lunes a viernes de 10 a 15:45 h. El segundo miércoles de cada mes cierra a las 14 h.',
      'También podés ir de 11 a 15 h a Michigan y Aconcagua, Malvín (primer jueves del mes); a José de Etchegaray 2287, Campo Galusso (primer y tercer martes); o a Aparicio Saravia 3250 (tercer jueves).',
      'Cuando te avisen, retirá la tarjeta en un local de atención integral del STM.',
      'Para renovar, presentá un formulario médico nuevo un mes antes de que venza.',
    ],
    time: 'Dura 5 años en esquizofrenia, psicosis crónicas y trastorno obsesivo compulsivo. Dura 1 año en depresión, trastorno bipolar, de ansiedad, de personalidad y estrés postraumático, entre otros. El mismo reglamento también nombra la depresión mayor entre las de 5 años: lo define el médico de la Intendencia. No encontramos cuánto demora la respuesta.',
    cost: 'La primera vez, 1 boleto común. La segunda, 2 boletos. La tercera y la cuarta, 4. Desde la quinta, 6.',
    ifDenied: 'No encontramos un procedimiento de apelación publicado. Podés consultar a la línea de asistencia social de la Intendencia.',
    phones: [
      {
        number: '1950 5555',
        note: 'Línea de asistencia social de la Intendencia, de lunes a viernes de 8 a 17 h',
      },
      {
        number: '099 019 500',
        note: 'WhatsApp: escribí «chatear» y elegí la opción 3, de lunes a viernes de 8 a 17 h',
      },
    ],
    mail: 'tgs.upd@imm.gub.uy',
    link: 'https://tramites.montevideo.gub.uy/tramites-y-tributos/solicitud/tarjeta-de-gestion-social-tgs',
    unknowns: [
      'En qué casos dan tarjeta también a quien te acompaña: la norma prevé acompañantes, pero la página no explica cómo.',
      'Si hay un tope de ingresos: una versión del formulario pide los ingresos del hogar y la página del trámite no.',
      'Si los boletos sirven en líneas suburbanas fuera de Montevideo.',
    ],
    caveat:
      'La cantidad de boletos sale de un reglamento médico tramitado en 2024 que la Intendencia tiene en su nube, y no vimos la resolución que lo aprueba. La guía del MIDES todavía dice 960 boletos por año. Preguntá cuántos te tocan.',
    checkedOn: '2026-12-25',
    sources: [
      {
        name: 'Intendencia de Montevideo, Tarjeta de Gestión Social',
        url: 'https://tramites.montevideo.gub.uy/tramites-y-tributos/solicitud/tarjeta-de-gestion-social-tgs',
      },
      {
        name: 'Intendencia de Montevideo, reglamentación médica de la tarjeta',
        url: 'https://imnube.montevideo.gub.uy/share/s/5yg-Bhd-QZWVtW0ozgFTYg',
      },
      {
        name: 'Comisión Nacional Honoraria de la Discapacidad, tarjeta de gestión social',
        url: 'https://cnhd.org.uy/servicios/otros-servicios-de-interes/intendencia-municipal-de-montevideo/',
      },
      {
        name: 'Intendencia de Montevideo, formulario médico',
        url: 'https://tramites.montevideo.gub.uy/sites/tramites.montevideo.gub.uy/files/tramites/documentos/formulariomedicov5.0_2.pdf',
      },
      {
        name: 'MIDES, guía de recursos: Tarjeta de Gestión Social',
        url: 'https://guiaderecursos.mides.gub.uy/66580/tarjeta-de-gestion-social',
      },
    ],
  },
  {
    slug: 'montevideo-boletos-proyecto-contas',
    name: 'Boletos gratis para quienes van al Espacio Contás',
    area: 'transporte',
    where: ['Montevideo'],
    summary: 'Si te atendés en el proyecto Contás de la Intendencia, el equipo puede pedir la Tarjeta de Gestión Social por vos.',
    mental: 'Es para personas que se atienden por salud mental en ese espacio. No hace falta otra discapacidad.',
    gives: ['40 boletos gratis por mes en el STM, según el reglamento médico de la tarjeta.'],
    who: ['Personas en tratamiento en el proyecto Contás.'],
    papers: ['Formulario médico, que puede completar cualquier técnico de Contás.', 'Cédula escaneada, dirección y teléfono.'],
    steps: [
      'Decile al equipo de Contás que querés la Tarjeta de Gestión Social.',
      'El equipo manda la solicitud por correo. No tenés que ir a hacer el trámite.',
    ],
    time: 'Dura 1 año.',
    phones: [],
    mail: 'tgs.upd@imm.gub.uy',
    link: 'https://tramites.montevideo.gub.uy/tramites-y-tributos/solicitud/tarjeta-de-gestion-social-tgs',
    unknowns: ['Si el acuerdo sigue igual hoy: está en un reglamento tramitado en 2024.'],
    caveat: 'El espacio está en el directorio de servicios como Espacio Contás. Confirmá con el equipo antes de contar con los boletos.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Intendencia de Montevideo, reglamentación médica de la tarjeta',
        url: 'https://imnube.montevideo.gub.uy/share/s/5yg-Bhd-QZWVtW0ozgFTYg',
      },
    ],
  },
  {
    slug: 'montevideo-boletos-tratamiento-consumo',
    name: 'Boletos gratis durante un tratamiento por consumo de sustancias',
    searchTitle: 'Boletos gratis en Montevideo por tratamiento de consumo',
    area: 'transporte',
    where: ['Montevideo'],
    summary:
      'La Tarjeta de Gestión Social también cubre a quien está en tratamiento ambulatorio por uso problemático de sustancias, y la pide el centro donde se trata.',
    mental:
      'Alcanza con estar en tratamiento por consumo problemático en un centro adherido. No se pide certificado de discapacidad en lo que leímos. El problema de juego no está nombrado.',
    gives: ['20 o 40 boletos por mes en el STM, según lo que sugiera el centro.'],
    who: [
      'Personas en un tratamiento especializado y ambulatorio por uso problemático de sustancias.',
      'El centro tiene que estar habilitado y adherido: dispositivos de la Red Nacional de Drogas, centros de salud públicos y comunitarios, o tratamientos dentro de ASSE o de tu mutualista.',
    ],
    papers: ['Los datos los manda el centro.'],
    steps: [
      'Preguntá en el centro donde te tratás si está adherido a la Tarjeta de Gestión Social.',
      'Pedí que te incluyan en la lista que mandan cada mes a la Intendencia.',
      'Seguí yendo al tratamiento: el centro confirma tu continuidad todos los meses.',
    ],
    time: 'Se renueva mes a mes. Si el centro no te pone en la lista, se corta.',
    phones: [
      {
        number: '1950 5555',
        note: 'Línea de asistencia social de la Intendencia, de lunes a viernes de 8 a 17 h',
      },
    ],
    mail: 'tgs.upd@imm.gub.uy',
    link: 'https://tramites.montevideo.gub.uy/tramites-y-tributos/solicitud/tarjeta-de-gestion-social-tgs',
    unknowns: ['La lista de centros adheridos.', 'Si cubre tratamientos por problema de juego.'],
    caveat: 'No se hace en el mostrador: solo la institución puede postularte. Las cantidades salen de un reglamento tramitado en 2024.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Intendencia de Montevideo, Tarjeta de Gestión Social',
        url: 'https://tramites.montevideo.gub.uy/tramites-y-tributos/solicitud/tarjeta-de-gestion-social-tgs',
      },
      {
        name: 'Intendencia de Montevideo, reglamentación médica de la tarjeta',
        url: 'https://imnube.montevideo.gub.uy/share/s/5yg-Bhd-QZWVtW0ozgFTYg',
      },
      {
        name: 'Comisión Nacional Honoraria de la Discapacidad, tarjeta de gestión social',
        url: 'https://cnhd.org.uy/servicios/otros-servicios-de-interes/intendencia-municipal-de-montevideo/',
      },
    ],
  },
  {
    slug: 'montevideo-derecho-a-asiento',
    name: 'Carné de derecho a asiento',
    area: 'transporte',
    where: ['Montevideo'],
    summary: 'Carné para usar el asiento preferencial del ómnibus y no hacer fila en oficinas.',
    mental:
      'La norma excluye en principio lo psiquiátrico: solo se da con un pedido expreso y fundado de tu médico. Conviene que explique por qué no podés viajar parado o esperar en una fila.',
    gives: [
      'Asiento preferencial en el transporte de Montevideo.',
      'Atención preferencial en instituciones públicas y privadas.',
      'No da boletos gratis: es aparte de la Tarjeta de Gestión Social.',
    ],
    who: [
      'Personas con discapacidad definitiva o temporal, según la valoración de un médico de la Intendencia.',
      'Por una condición psiquiátrica, solo si tu médico lo pide y explica por qué.',
    ],
    papers: [
      'El mismo formulario médico de la Tarjeta de Gestión Social, con la casilla «Derecho Asiento» marcada y la justificación escrita.',
      'Cédula vigente.',
      'Constancia de domicilio, o nota del refugio si estás en situación de calle.',
    ],
    steps: [
      'Pedile al médico que marque «Derecho Asiento» en el formulario y que justifique el pedido.',
      'Presentá los papeles en Soriano 1426, planta baja, de lunes a viernes de 10 a 15:45 h.',
    ],
    time: 'Dura lo mismo que la Tarjeta de Gestión Social.',
    cost: 'Gratis.',
    phones: [
      {
        number: '1950 5555',
        note: 'Línea de asistencia social de la Intendencia, de lunes a viernes de 8 a 17 h',
      },
      {
        number: '099 019 500',
        note: 'WhatsApp: escribí «chatear»',
      },
    ],
    mail: 'nexo@imm.gub.uy',
    link: 'https://tramites.montevideo.gub.uy/tramites-y-tributos/solicitud/carne-derecho-a-asiento-preferencial-en-el-transporte-capitalino',
    unknowns: [],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Intendencia de Montevideo, carné de derecho a asiento',
        url: 'https://tramites.montevideo.gub.uy/tramites-y-tributos/solicitud/carne-derecho-a-asiento-preferencial-en-el-transporte-capitalino',
      },
      {
        name: 'Intendencia de Montevideo, reglamentación médica de la tarjeta',
        url: 'https://imnube.montevideo.gub.uy/share/s/5yg-Bhd-QZWVtW0ozgFTYg',
      },
      {
        name: 'Intendencia de Montevideo, formulario médico',
        url: 'https://tramites.montevideo.gub.uy/sites/tramites.montevideo.gub.uy/files/tramites/documentos/formulariomedicov5.0_2.pdf',
      },
      {
        name: 'Intendencia de Montevideo, Tarjeta de Gestión Social (teléfonos)',
        url: 'https://tramites.montevideo.gub.uy/tramites-y-tributos/solicitud/tarjeta-de-gestion-social-tgs',
      },
    ],
  },
  {
    slug: 'montevideo-boleto-jubilados-pensionistas',
    name: 'Boleto más barato para jubilados y pensionistas en Montevideo',
    searchTitle: 'Boleto de jubilados y pensionistas en Montevideo',
    area: 'transporte',
    where: ['Montevideo'],
    summary:
      'Tarjeta STM con boleto rebajado para quien cobra una jubilación o pensión, también por invalidez, si cumple la edad y el tope de ingresos.',
    mental:
      'Cobrar la pensión por invalidez no alcanza si tenés menos de 55 o 60 años: el BPS solo saca la edad para la jubilación por incapacidad total. Si sos más joven, mirá la Tarjeta de Gestión Social, que da boletos gratis.',
    gives: [
      'Categoría A, ingresos de hasta $ 24.024: boleto a $ 14 con tarjeta y $ 17 en efectivo.',
      'Categoría B, ingresos de hasta $ 37.752: boleto a $ 23 con tarjeta y $ 26 en efectivo.',
      'Son valores de 2026.',
    ],
    who: [
      'Quienes cobran jubilación, pensión por sobrevivencia, a la vejez o por invalidez, o la asistencia a la vejez del MIDES.',
      'Mujeres desde los 55 años y varones desde los 60.',
      'Con jubilación por incapacidad total no hay edad mínima.',
    ],
    papers: ['Cédula.'],
    steps: [
      'Andá a un local de atención a usuarios del STM con tu cédula.',
      'Si tus ingresos cambian de categoría, volvé a un local para actualizarla.',
    ],
    cost: 'La tarjeta tiene un costo. La página remite a las tarifas del STM.',
    phones: [
      {
        number: '*1997',
        note: 'BPS desde un celular, de lunes a viernes de 8 a 18 h',
      },
      {
        number: '0800 1997',
        note: 'BPS desde un teléfono fijo',
      },
    ],
    link: 'https://www.bps.gub.uy/3477/boletos-para-pasivos.html',
    unknowns: ['Qué papel piden para probar la jubilación por incapacidad en los locales del STM.'],
    caveat:
      'Se suman todas tus pasividades y, si trabajás, el sueldo nominal. Si pasás el tope, el beneficio se corta solo. Quien ya tiene pase por discapacidad no necesita este trámite.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'BPS, boletos para pasivos',
        url: 'https://www.bps.gub.uy/3477/boletos-para-pasivos.html',
      },
      {
        name: 'Intendencia de Montevideo, tarjeta de jubilados',
        url: 'https://montevideo.gub.uy/areas-tematicas/sistema-de-transporte-metropolitano/tarjetas-stm/tarjeta-jubilados',
      },
    ],
  },
  {
    slug: 'metropolitano-jubilacion-incapacidad',
    name: 'Mitad de precio en el ómnibus metropolitano con jubilación por incapacidad',
    searchTitle: 'Boleto metropolitano a mitad de precio por incapacidad',
    area: 'transporte',
    where: ['Montevideo', 'Canelones', 'San José'],
    summary: 'Tarjeta STM con 50 % de descuento en las líneas metropolitanas para jubilados por incapacidad, sin edad mínima.',
    mental:
      'Vale para la jubilación por incapacidad, cualquiera sea la causa que reconoció el BPS. La pensión por invalidez no figura: con ella hay que tener más de 60 años.',
    gives: ['50 % de descuento en la tarifa de los servicios del área metropolitana.'],
    who: [
      'Jubilados por incapacidad, de cualquier edad.',
      'Jubilados, pensionistas y retirados de más de 60 años con ingresos nominales menores a 3,5 BPC.',
    ],
    papers: ['Foto del recibo del BPS.', 'Foto de la cédula, de los dos lados.'],
    steps: [
      'Si cobrás jubilación por incapacidad, mandá las dos fotos a coordinacion.metropolitana@mtop.gub.uy.',
      'Si sos mayor de 60, andá con la cédula a un Centro de Atención Integral del STM.',
    ],
    cost: 'El valor de un boleto urbano de Montevideo.',
    phones: [
      {
        number: '2915 8333',
        note: 'Ministerio de Transporte y Obras Públicas, de lunes a viernes de 9:30 a 16 h',
      },
    ],
    mail: 'coordinacion.metropolitana@mtop.gub.uy',
    link: 'https://www.gub.uy/ministerio-transporte-obras-publicas/comunicacion/publicaciones/tarjeta-stm-jubilados',
    unknowns: [
      'El tope de ingresos en pesos para 2026: la página da el de 2025.',
      'Si a los jubilados por incapacidad se les aplica el tope de ingresos.',
    ],
    caveat: 'La página es de enero de 2025.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'MTOP, tarjeta STM de jubilados',
        url: 'https://www.gub.uy/ministerio-transporte-obras-publicas/comunicacion/publicaciones/tarjeta-stm-jubilados',
      },
    ],
  },
  {
    slug: 'interdepartamental-jubilacion-incapacidad',
    name: 'Descuento en ómnibus interdepartamentales con jubilación por incapacidad',
    searchTitle: 'Pasajes con descuento por jubilación por incapacidad',
    area: 'transporte',
    where: [],
    summary:
      'Las empresas tienen que hacer un descuento en pasajes nacionales a jubilados por incapacidad con ingresos bajos, sin edad mínima.',
    mental:
      'Vale para la jubilación por incapacidad. La pensión por invalidez no figura como excepción de edad: con ella hay que tener más de 60 años.',
    gives: ['50 % de descuento del 1 de abril al 31 de agosto.', '30 % de descuento del 1 de setiembre al 31 de marzo.'],
    who: [
      'Jubilados por incapacidad, de cualquier edad, con una pasividad menor a 3 BPC.',
      'Jubilados, pensionistas y retirados de más de 60 años con el mismo tope.',
    ],
    papers: ['Último recibo de cobro.', 'Cédula.'],
    steps: ['Al comprar el pasaje, decí que pedís el descuento para jubilados y mostrá el último recibo.'],
    ifDenied: 'El control es de la Dirección Nacional de Transporte, del Ministerio de Transporte y Obras Públicas.',
    phones: [
      {
        number: '2915 8333',
        note: 'Ministerio de Transporte y Obras Públicas, de lunes a viernes de 9:30 a 16 h',
      },
    ],
    link: 'https://www.impo.com.uy/bases/decretos-reglamento/218-2009/3',
    unknowns: ['Si alguna empresa pide un carné propio para dar el descuento.', 'Si hay que pedir el pasaje con anticipación.'],
    caveat: 'El dato sale del texto del decreto. No encontramos una página del Ministerio que explique cómo pedirlo.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'IMPO, Decreto 218/009, reglamento de precios y beneficios',
        url: 'https://www.impo.com.uy/bases/decretos-reglamento/218-2009/3',
      },
      {
        name: 'MTOP, contacto',
        url: 'https://www.gub.uy/ministerio-transporte-obras-publicas/comunicacion/publicaciones/tarjeta-stm-jubilados',
      },
    ],
  },
  {
    slug: 'pase-libre-nacional-discapacidad',
    name: 'Pase libre nacional en ómnibus interdepartamentales',
    area: 'transporte',
    where: [],
    summary:
      'La ley obliga a las empresas suburbanas e interdepartamentales a llevar gratis a las personas con discapacidad, pero conseguirlo ha llevado juicios.',
    mental:
      'La ley nombra las deficiencias mentales. Entre las personas que ganaron el juicio de junio de 2026 había algunas con «deficiencias psicosociales», según la prensa que cita el fallo. No quiere decir que cualquier diagnóstico alcance: hay que acreditar la discapacidad.',
    gives: [
      'Viaje gratis con asiento en líneas suburbanas, metropolitanas e interdepartamentales.',
      'El carné de una empresa vale en todas las del sistema nacional.',
    ],
    who: ['Toda persona con discapacidad que la acredite con un certificado del Ministerio de Salud Pública.'],
    papers: [
      'Certificado del Departamento de Certificaciones y Juntas Médicas del Ministerio de Salud Pública, que es lo que pide el decreto.',
      'En junio de 2026 una jueza ordenó que, si el Ministerio no lo daba a quienes hicieron ese juicio, valieran la inscripción en el Registro Nacional de Personas con Discapacidad y la pensión por invalidez.',
    ],
    steps: [
      'Antes de gastar en un viaje, sabé que la oficina que da el certificado no funcionaba, según el fallo de junio de 2026.',
      'Juntá los papeles que prueban tu discapacidad: constancia del Registro Nacional de Personas con Discapacidad y recibo de la pensión por invalidez, si la cobrás.',
      'Pedí el carné por escrito al Ministerio de Salud Pública y al de Transporte y guardá la constancia. Los grupos que ganaron empezaron con una petición así.',
      'Consultá a un abogado apenas hagas el pedido. El amparo tiene un plazo corto: la ley da 30 días desde el hecho o la omisión. En los pedidos de 2026, los abogados lo presentaban al cumplirse 30 días sin respuesta.',
      'Podés consultar a la Fundación ProBono o a la Coordinadora Pase Libre, que acompañaron los juicios.',
    ],
    time: 'El carné dura según la discapacidad sea transitoria o permanente.',
    ifDenied:
      'Los reclamos se ganaron por amparo. También podés presentar una denuncia en la Institución Nacional de Derechos Humanos, que está en el directorio.',
    phones: [
      {
        number: '2915 8333',
        note: 'Ministerio de Transporte y Obras Públicas, de lunes a viernes de 9:30 a 16 h',
      },
    ],
    link: 'https://www.impo.com.uy/bases/decretos/176-2021',
    unknowns: [
      'Si hoy, a diciembre de 2026, el Ministerio de Salud Pública ya da el certificado a quien no hizo juicio.',
      'Qué recomendó la comisión de ministerios creada en abril de 2025.',
      'Contacto oficial de la Coordinadora Pase Libre.',
    ],
    caveat:
      'El estado del trámite sale de la prensa (Caras y Caretas, Búsqueda y la diaria, mayo a noviembre de 2026). No leímos las sentencias. Las sentencias parecen alcanzar solo a quienes las pidieron: después hubo que presentar otros juicios. El decreto no fija un cupo de asientos por ómnibus ni nombra al acompañante. El pase de una intendencia no sirve en estas líneas.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'IMPO, Ley 18.651, artículos 2 y 83',
        url: 'https://www.impo.com.uy/bases/leyes/18651-2010',
      },
      {
        name: 'IMPO, Decreto 176/021',
        url: 'https://www.impo.com.uy/bases/decretos/176-2021',
      },
      {
        name: 'MTOP, comisión sobre el transporte gratuito',
        url: 'https://www.gub.uy/ministerio-transporte-obras-publicas/comunicacion/comunicados/comision-estudiara-implementacion-politicas-inclusivas-transporte',
      },
      {
        name: 'Caras y Caretas, sentencia de junio de 2026',
        url: 'https://www.carasycaretas.com.uy/sociedad/condenan-al-msp-y-mtop-cumplir-transporte-gratuito-personas-situacion-discapacidad-n96979',
      },
      {
        name: 'Caras y Caretas, setiembre de 2026',
        url: 'https://www.carasycaretas.com.uy/derecho-humanos/discapacidad-reclamo-transporte-gratuito-trancado-falta-respuesta-del-mides-n99516',
      },
      {
        name: 'Búsqueda, peticiones ante Presidencia',
        url: 'https://www.busqueda.com.uy/informacion/decenas-personas-discapacidad-inician-el-camino-legal-parareclamar-el-derecho-al-transporte-gratuito-n5413698',
      },
      {
        name: 'la diaria, opinión, noviembre de 2026',
        url: 'https://ladiaria.com.uy/opinion/articulo/2026/11/el-pase-libre-cuando-los-derechos-reconocidos-no-alcanzan-para-vivirlos/',
      },
      {
        name: 'Caras y Caretas, los pases de las intendencias',
        url: 'https://www.carasycaretas.com.uy/sociedad/la-odisea-del-pase-libre-nacional-las-personas-discapacidad-n86498',
      },
      {
        name: 'IMPO, Ley 16.011 de amparo, artículo 4',
        url: 'https://www.impo.com.uy/bases/leyes/16011-1988',
      },
      {
        name: 'Ministerio de Transporte y Obras Públicas (teléfono)',
        url: 'https://www.gub.uy/ministerio-transporte-obras-publicas/comunicacion/publicaciones/tarjeta-stm-jubilados',
      },
    ],
  },
  {
    slug: 'pasajes-gratis-tratamiento-hospital-publico',
    name: 'Pasajes gratis para tratarte en un hospital público de otra ciudad',
    searchTitle: 'Pasajes gratis para tratarte en un hospital público',
    area: 'transporte',
    where: [],
    summary:
      'Si no pueden atenderte donde vivís, los ómnibus tienen que llevarte gratis a un centro público de asistencia, con un certificado médico.',
    mental: 'El decreto habla de «enfermos» que necesitan tratamiento, sin distinguir. No nombra ni excluye la salud mental.',
    gives: [
      'Viaje gratis en líneas nacionales para la persona enferma.',
      '50 % de descuento para un acompañante, si el médico justifica que hace falta.',
      'En el área metropolitana se viaja con órdenes de transporte que reparten los servicios de salud.',
    ],
    who: [
      'Personas que tienen que ir a un centro estatal de asistencia porque en su localidad no pueden atenderlas.',
      'El certificado lo hace un médico del Ministerio de Salud Pública, del Ministerio de Defensa, de la Universidad de la República o de un instituto financiado por el Fondo Nacional de Recursos.',
    ],
    papers: [
      'Certificado médico que diga qué tenés, por qué hay que trasladarte y si necesitás acompañante.',
      'Carné de asistencia, si te atendés en salud pública.',
    ],
    steps: [
      'Pedile el certificado al médico que te deriva, con la necesidad de acompañante escrita si la tenés.',
      'Preguntá en la administración o el servicio social de tu hospital o policlínica cómo dan el pasaje: a veces lo gestiona el propio hospital.',
      'Presentá el certificado en la empresa de ómnibus antes del viaje.',
    ],
    cost: 'Gratis para la persona enferma.',
    ifDenied: 'Si no te lo dan, pedí la respuesta por escrito en la dirección del hospital.',
    phones: [],
    link: 'https://www.impo.com.uy/bases/decretos-reglamento/218-2009/3',
    unknowns: [
      'Un trámite nacional de ASSE publicado, con plazos y viáticos.',
      'Un alojamiento de ASSE para personas del interior en tratamiento de salud mental: no lo encontramos. Los que aparecieron son para pacientes de cáncer o de ojos, y no los verificamos.',
    ],
    caveat:
      'Las empresas pueden limitarlo a dos personas por ómnibus, contando al acompañante. No cubre viajes dentro de Montevideo. El decreto es de 2009. En noviembre de 2026 el Hospital de Salto aclaró que da pasajes solo a usuarios de ASSE con indicación médica, y que los de mutualista tienen que pedirlos en su institución (dato de prensa local).',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'IMPO, Decreto 218/009, artículos 3.10 y 3.11',
        url: 'https://www.impo.com.uy/bases/decretos-reglamento/218-2009/3',
      },
      {
        name: 'Diario Cambio, aclaración del Hospital de Salto',
        url: 'https://diariocambio.com.uy/hospital-aclara-sobre-la-entrega-de-pasajes-gratuitos-montevideo',
      },
    ],
  },
  {
    slug: 'ambulancia-indicada-por-medico',
    name: 'Traslado en ambulancia por tu mutualista o ASSE',
    area: 'transporte',
    where: [],
    summary: 'Tu prestador de salud tiene que cubrir el traslado en ambulancia cuando lo indica tu médico tratante.',
    mental: 'No distingue por tipo de enfermedad. No cubre pasajes de ómnibus para ir a consulta.',
    gives: ['Traslado en ambulancia común o especializada.', 'Los traslados que hacen falta durante una urgencia o emergencia.'],
    who: [
      'Usuarios de cualquier prestador integral: ASSE o mutualista.',
      'Tiene que indicarlo el médico tratante y aprobarlo la dirección técnica.',
    ],
    papers: ['Indicación del médico tratante.'],
    steps: ['Pedí que el médico deje escrita la indicación de traslado.', 'Presentala en tu prestador.'],
    ifDenied: 'Reclamá por escrito en la oficina de atención al usuario de tu prestador.',
    phones: [],
    link: 'https://www.gub.uy/ministerio-salud-publica/sites/ministerio-salud-publica/files/2018-10/ordenanza%20289%20PIAS.pdf',
    unknowns: ['Si una mutualista tiene que pagar el pasaje cuando te deriva a otro departamento: no encontramos una norma que lo diga.'],
    caveat:
      'El texto es la Ordenanza 289 del Ministerio de Salud Pública, de 2018. El catálogo tuvo cambios después y no los revisamos todos.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'MSP, Ordenanza 289, Plan Integral de Atención a la Salud',
        url: 'https://www.gub.uy/ministerio-salud-publica/sites/ministerio-salud-publica/files/2018-10/ordenanza%20289%20PIAS.pdf',
      },
    ],
  },
  {
    slug: 'asse-taxi-alta',
    name: 'Taxi a casa pago por ASSE',
    area: 'transporte',
    where: [],
    summary: 'Algunos centros de ASSE pagan un taxi para que la persona vuelva a su casa al salir de la emergencia o de la internación.',
    mental: 'La nota no nombra ni excluye la salud mental.',
    gives: ['Viaje en taxi a tu casa, pago por ASSE.'],
    who: ['Pacientes de algunos centros de ASSE. Cada hospital decide si corresponde.'],
    papers: [],
    steps: ['Al irte de alta, preguntá en el hospital si tienen el acuerdo con los taxis y si te corresponde.'],
    cost: 'Gratis para la persona.',
    phones: [],
    link: 'https://www.montevideo.com.uy/Noticias/Taxis-hacen-traslados-gratis-a-pacientes-de-ASSE-como-es-y-cuales-son-los-requisitos-uc957351',
    unknowns: ['Qué hospitales lo dan y si incluye los de salud mental.', 'Una página de ASSE que lo explique.'],
    caveat: 'El dato sale de una nota de Montevideo Portal de marzo de 2026, no de ASSE.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Montevideo Portal, taxis para pacientes de ASSE',
        url: 'https://www.montevideo.com.uy/Noticias/Taxis-hacen-traslados-gratis-a-pacientes-de-ASSE-como-es-y-cuales-son-los-requisitos-uc957351',
      },
    ],
  },
  {
    slug: 'bps-ayuda-extraordinaria-transporte',
    name: 'Ayuda del BPS para transporte o boletos del acompañante',
    area: 'transporte',
    where: [],
    summary: 'Dinero por mes para el traslado a un centro de rehabilitación o de estudio, o para los boletos de quien acompaña.',
    mental:
      'Pide «discapacidad o alteraciones en el desarrollo» evaluadas por el BPS. No nombra ni excluye la salud mental. En una persona adulta, la puerta más común es cobrar la pensión por invalidez.',
    gives: [
      'Hasta $ 4.341,55 por mes para un transportista autorizado por el BPS, o para los boletos del acompañante (valor desde julio de 2026).',
    ],
    who: [
      'Personas con discapacidad o alteraciones en el desarrollo, comprobadas por el equipo técnico del BPS. Además hay que estar en uno de los grupos que siguen.',
      'Quien cobra pensión por invalidez, de cualquier edad.',
      'Hijos o menores a cargo de trabajadores privados, hasta los 18 años.',
      'Pacientes del Crenadecer y otros grupos que lista el BPS.',
    ],
    papers: [
      'Cédula vigente de la persona y de su representante, si tiene.',
      'Formulario AYEX completado por el médico tratante, con timbre profesional de $ 170. Los de ASSE y del Hospital de Clínicas no llevan timbre.',
      'Constancia de que vas al centro o instituto.',
    ],
    steps: [
      'Bajá el formulario AYEX y llevalo a tu médico.',
      'Pedí la constancia de asistencia en el centro.',
      'Hacé el pedido en línea en la página del BPS, o en una oficina.',
      'Si elegís transportista, tiene que estar en la lista de autorizados.',
    ],
    time: 'Se paga todos los meses mientras dure la evaluación técnica y sigas yendo.',
    cost: 'El timbre profesional de $ 170, si el formulario no es de ASSE ni del Hospital de Clínicas.',
    phones: [
      {
        number: '*1997',
        note: 'BPS desde un celular, de lunes a viernes de 8 a 18 h',
      },
      {
        number: '0800 1997',
        note: 'BPS desde un teléfono fijo',
      },
    ],
    link: 'https://www.bps.gub.uy/11436/solicitud-de-ayuda-extraordinaria-por-primera-vez.html',
    unknowns: [
      'Si los centros diurnos y de rehabilitación psicosocial de ASSE valen como institución de destino. Preguntalo antes de pedirla.',
      'Cómo apelar.',
    ],
    caveat: 'No se junta con la ayuda para pagar el instituto, salvo que el BPS lo apruebe.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'BPS, ayuda extraordinaria',
        url: 'https://www.bps.gub.uy/3555/ayuda-extraordinaria.html',
      },
      {
        name: 'BPS, solicitud por primera vez',
        url: 'https://www.bps.gub.uy/11436/solicitud-de-ayuda-extraordinaria-por-primera-vez.html',
      },
    ],
  },
  {
    slug: 'bps-pasajes-a-montevideo',
    name: 'Pasaje a Montevideo pago por el BPS para una evaluación o consulta',
    searchTitle: 'BPS: pasaje a Montevideo para una consulta o evaluación',
    area: 'transporte',
    where: [],
    summary:
      'El BPS da una orden de pasaje en ómnibus a personas del interior citadas en Montevideo para la evaluación de incapacidad o para sus servicios médicos.',
    mental:
      'Sirve si te citan para evaluar una incapacidad, también por salud mental: la página no distingue por diagnóstico. No es para ir a consulta con tu psiquiatra.',
    gives: [
      'Orden que se cambia por el pasaje en la agencia de ómnibus.',
      'No cubre el viaje dentro de tu departamento ni dentro de Montevideo.',
    ],
    who: [
      'Personas citadas a una valoración médica presencial en Evaluación de Incapacidad, en actividad o en trámite de jubilación o pensión.',
      'Pacientes del Crenadecer con cita médica coordinada.',
    ],
    papers: ['Cédula vigente, tuya y del acompañante si corresponde.', 'La cita presencial agendada.'],
    steps: [
      'Cuando tengas la fecha, andá a la oficina del BPS de tu localidad. La página pone un plazo de 72 horas hábiles antes del viaje.',
      'Pedí la orden de pasaje. Avisá si necesitás acompañante.',
      'Cambiá la orden por el pasaje en la agencia.',
    ],
    time: 'Pedila 72 horas hábiles antes del viaje, como mínimo.',
    phones: [
      {
        number: '*1997',
        note: 'BPS desde un celular, de lunes a viernes de 8 a 18 h',
      },
      {
        number: '0800 1997',
        note: 'BPS desde un teléfono fijo',
      },
    ],
    link: 'https://www.bps.gub.uy/11437/ordenes-de-pasajes-hacia-montevideo.html',
    unknowns: [
      'Cuándo corresponde el pasaje del acompañante.',
      'Si hoy pagan alojamiento: un estudio del BPS de 2021 lo cuenta para pacientes del interior y acompañantes, pero no encontramos el trámite.',
    ],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'BPS, órdenes de pasajes hacia Montevideo',
        url: 'https://www.bps.gub.uy/11437/ordenes-de-pasajes-hacia-montevideo.html',
      },
      {
        name: 'BPS, prestaciones para personas con discapacidad, 2021',
        url: 'https://www.bps.gub.uy/bps/file/20210/1/94.-prestaciones-y-servicios-para-personas-con-discapacidad--del-bps.-actualizacion-2021.pdf',
      },
    ],
  },
  {
    slug: 'mides-transporte-accesible',
    name: 'Traslado puerta a puerta del MIDES',
    area: 'transporte',
    where: ['Montevideo'],
    summary: 'Camionetas que llevan gratis, dentro de Montevideo, a personas con discapacidad y movilidad reducida.',
    mental:
      'Pide movilidad reducida además de la discapacidad. Por una condición de salud mental sola, lo más probable es que no corresponda.',
    gives: ['Traslado puerta a puerta, de ida y vuelta o solo un tramo.'],
    who: [
      'Personas con discapacidad y movilidad reducida, dentro de Montevideo.',
      'Tienen prioridad quienes están en situación económica difícil.',
    ],
    papers: ['Cédula.'],
    steps: ['Llamá o escribí con una semana de anticipación.', 'Decí a dónde vas, qué día y si es ida y vuelta.'],
    time: 'Hay que pedirlo con tiempo: la guía del MIDES dice cinco días y la Comisión de la Discapacidad, al menos una semana.',
    cost: 'Gratis.',
    phones: [
      {
        number: '2400 0302',
        note: 'MIDES, interno 6134, de 8 a 16 h',
      },
      {
        number: '092 830 145',
        note: 'Celular del servicio',
      },
    ],
    mail: 'transporteaccesible@mides.gub.uy',
    link: 'https://guiaderecursos.mides.gub.uy/27550/trees',
    unknowns: ['Cuántos cupos hay.'],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'MIDES, guía de recursos: transporte accesible',
        url: 'https://guiaderecursos.mides.gub.uy/27550/trees',
      },
      {
        name: 'Comisión Nacional Honoraria de la Discapacidad, transporte accesible',
        url: 'https://cnhd.org.uy/servicios/otros-servicios-de-interes/mides/',
      },
    ],
  },
  {
    slug: 'estacionamiento-discapacidad',
    name: 'Estacionamiento y matrícula para personas con discapacidad',
    area: 'transporte',
    where: [],
    summary:
      'La ley prevé estacionamiento con franquicia para vehículos identificados de personas con discapacidad, pero el régimen de matrícula especial no nombra la salud mental.',
    mental:
      'La discapacidad psicosocial no está nombrada en el régimen de la Ley 13.102. Sí lo está la intelectual. No encontramos una credencial de estacionamiento para la persona, aparte del vehículo.',
    gives: [
      'Estacionamiento gratis en la zona tarifada de Montevideo para los vehículos con distintivo, según la norma departamental.',
      'En Montevideo hay 32 lugares reservados en la zona tarifada.',
    ],
    who: [
      'El régimen de la Ley 13.102 cubre una deficiencia importante en las extremidades, la ceguera definitiva y la discapacidad intelectual.',
    ],
    papers: ['Para un auto comprado en plaza, Canelones pide un certificado del médico especialista, con diagnóstico y evolución.'],
    steps: ['Consultá en la intendencia de tu departamento antes de gastar en certificados.'],
    phones: [],
    link: 'https://www.impo.com.uy/bases/decretos/51-2017',
    unknowns: [
      'El trámite actual de Montevideo para el distintivo: la página de la noticia que lo explica no abrió.',
      'Qué hacen las otras intendencias.',
    ],
    caveat:
      'Quien se evalúa por este trámite en Canelones tiene que entregar el permiso de conducir, que queda condicionado a la evaluación. Pensalo antes de empezar.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'IMPO, Decreto 51/017, artículo 2',
        url: 'https://www.impo.com.uy/bases/decretos/51-2017',
      },
      {
        name: 'IMPO, Ley 18.651, artículo 84',
        url: 'https://www.impo.com.uy/bases/leyes/18651-2010',
      },
      {
        name: 'Intendencia de Montevideo, normativa de accesibilidad',
        url: 'https://montevideo.gub.uy/sites/default/files/biblioteca/normativaaccesibilidad.pdf',
      },
      {
        name: 'Intendencia de Montevideo, zonas especiales de estacionamiento',
        url: 'https://montevideo.gub.uy/zonas-especiales-de-estacionamiento',
      },
      {
        name: 'Canelones, evaluación médica por la Ley 13.102',
        url: 'https://www.gub.uy/tramites/evaluacion-medica-afectacion-vehiculo-ley-13102-res-3282986-canelones',
      },
    ],
  },
  {
    slug: 'canelones-boletos-discapacidad',
    name: 'Boletos gratis en Canelones para ir a rehabilitación, estudio o salud',
    searchTitle: 'Boletos gratis en Canelones por discapacidad',
    area: 'transporte',
    where: ['Canelones'],
    summary: 'Boletos gratis dentro de Canelones para personas con discapacidad y para quien las acompaña.',
    mental:
      'Pide un certificado médico de discapacidad y no nombra ni excluye la psicosocial. Un centro diurno o de rehabilitación en salud mental puede dar la constancia de asistencia. Preguntá antes de juntar los papeles.',
    gives: [
      'Boletos gratis para ir a centros de rehabilitación, de estudio o de salud dentro de Canelones.',
      'Tarjeta para el acompañante, si el certificado médico dice que hace falta.',
    ],
    who: ['Personas con discapacidad que viven en Canelones y necesitan trasladarse a esos centros.'],
    papers: [
      'Formulario de la Intendencia.',
      'Certificado médico original y actualizado, que detalle la discapacidad y diga si tenés que viajar acompañado.',
      'Cédula vigente y fotocopia. La del acompañante también.',
      'Recibo de UTE, OSE o ANTEL.',
      'Fotocopia del recibo de la pensión por invalidez, si la cobrás.',
      'Certificado del centro al que vas, con la frecuencia.',
    ],
    steps: [
      'Pedí el certificado médico y la constancia del centro.',
      'Llevá todo a la oficina de Desarrollo Humano de tu municipio.',
      'Te hace una entrevista una trabajadora social.',
    ],
    time: 'Se renueva todos los años.',
    ifDenied:
      'Si en el municipio te dicen que no existe, llamá al Área de Discapacidad. La Institución Nacional de Derechos Humanos recomendó en 2024 que la Intendencia informe mejor a su personal.',
    phones: [
      {
        number: '1828',
        note: 'Intendencia de Canelones, interno 2007, de lunes a viernes de 10 a 16 h',
      },
      {
        number: '4372 4050',
        note: 'Línea de orientación en discapacidad, internos 4020 y 4021, de 9 a 15 h',
      },
      {
        number: '092 255 776',
        note: 'WhatsApp de orientación en discapacidad',
      },
    ],
    mail: 'discapacidad@imcanelones.gub.uy',
    link: 'https://www.imcanelones.gub.uy/noticias/guia-servicios-personas-discapacidad-del-departamento-canelones-2025',
    unknowns: ['Cuántos boletos dan.', 'El formulario actual: la página de trámites de la Intendencia no abrió.'],
    caveat: 'No sirve para viajar a Montevideo. La guía es de 2025.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Intendencia de Canelones, guía para personas con discapacidad 2025',
        url: 'https://www.imcanelones.gub.uy/noticias/guia-servicios-personas-discapacidad-del-departamento-canelones-2025',
      },
      {
        name: 'Intendencia de Canelones, guía en PDF',
        url: 'https://www.imcanelones.gub.uy/sites/default/files/2025-03/Gu%C3%ADa%20de%20Servicios%20para%20Personas%20con%20Discapacidad%20del%20Departamento%20de%20Canelones%202025.pdf',
      },
      {
        name: 'INDDHH, Resolución 1385/2024',
        url: 'https://www.gub.uy/institucion-nacional-derechos-humanos-uruguay/institucional/informacion-gestion/resoluciones/resolucion-n-13852024-recomendaciones',
      },
    ],
  },
  {
    slug: 'canelones-traslados-accesibles',
    name: 'Camionetas y taxis adaptados en Canelones',
    area: 'transporte',
    where: ['Canelones'],
    summary: 'Traslados para personas que usan silla de ruedas y no tienen otro medio de transporte.',
    mental: 'No es para salud mental sola: pide una discapacidad que dificulte moverse y obligue a usar silla de ruedas.',
    gives: ['Traslado en camioneta accesible o pago de un taxi adaptado.'],
    who: [
      'Personas con una discapacidad que obliga a usar silla de ruedas para trasladarse.',
      'Ingresos del hogar de hasta 60 UR.',
      'Sin otro medio de transporte.',
    ],
    papers: [],
    steps: ['Escribí o llamá al servicio.', 'El equipo social hace una evaluación y una entrevista y decide.'],
    phones: [
      {
        number: '092 572 586',
        note: 'WhatsApp del servicio, de lunes a viernes de 10 a 16 h',
      },
      {
        number: '1828',
        note: 'Intendencia de Canelones, interno 2002',
      },
    ],
    link: 'https://www.imcanelones.gub.uy/noticias/guia-servicios-personas-discapacidad-del-departamento-canelones-2025',
    unknowns: [],
    caveat: 'La guía es de 2025.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Intendencia de Canelones, guía en PDF',
        url: 'https://www.imcanelones.gub.uy/sites/default/files/2025-03/Gu%C3%ADa%20de%20Servicios%20para%20Personas%20con%20Discapacidad%20del%20Departamento%20de%20Canelones%202025.pdf',
      },
    ],
  },
  {
    slug: 'maldonado-pase-libre',
    name: 'Pase libre en los ómnibus de Maldonado',
    area: 'transporte',
    where: ['Maldonado'],
    summary:
      'Viaje gratis en las líneas del departamento para personas con discapacidad o con una enfermedad crónica que discapacita, y en algunos casos para quien acompaña.',
    mental:
      'El reglamento nombra la discapacidad física e intelectual y las «patologías o disfunciones» con certificado del médico y constancia del tratamiento. No nombra la psicosocial. Para la tarjeta alcanza el certificado del especialista que te atiende, y después evalúa un equipo técnico.',
    gives: [
      'Viaje gratis en las líneas departamentales, todos los días y a cualquier hora, según el reglamento.',
      'Pase permanente para quien cobra pensión por invalidez o jubilación por incapacidad.',
      'Pase transitorio para quien está en tratamiento médico o rehabilitación y no cobra una de esas prestaciones.',
    ],
    who: [
      'Personas con discapacidad permanente o transitoria, sin estudio de ingresos.',
      'Personas con una enfermedad crónica que discapacita, con estudio de ingresos del hogar.',
      'El acompañante, también con estudio de ingresos.',
    ],
    papers: [
      'No encontramos la lista de papeles del pase. Los que siguen son los de la Tarjeta Maldonado Accesible, que sirve para simplificarlo.',
      'Cédula vigente y foto.',
      'Constancia de domicilio del Ministerio del Interior.',
      'Recibo de pensión o jubilación por invalidez del BPS de más de 3 meses, o un certificado del especialista si no cobrás ninguna.',
    ],
    steps: [
      'Pedí la Tarjeta Maldonado Accesible en línea, o en Atención Ciudadana del Edificio Comunal si no podés hacerlo por internet.',
      'Preguntá ahí mismo por el pase libre y qué papeles faltan.',
      'El reglamento dice que el trámite se puede hacer en todos los municipios.',
    ],
    time: 'La tarjeta y el pase se renuevan cada año.',
    cost: 'La tarjeta es gratis.',
    ifDenied:
      'Si en el mostrador te piden un papel que no está en la ficha de gub.uy, la ficha dice que no pueden exigirlo y tiene un enlace para denunciarlo.',
    phones: [],
    link: 'https://www.gub.uy/tramites/tarjeta-maldonado-accesible',
    unknowns: ['Los papeles y la oficina del pase libre hoy.', 'Un teléfono para este trámite.'],
    caveat:
      'El reglamento publicado en el digesto reúne resoluciones de 1993 a 2012. La división entre pase permanente y transitorio sale de una nota de la Intendencia de 2023, que para la jubilación dice «incapacidad física total». Desde mayo de 2026 existe la tarjeta y puede haber cambiado el trámite.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'gub.uy, Tarjeta Maldonado Accesible',
        url: 'https://www.gub.uy/tramites/tarjeta-maldonado-accesible',
      },
      {
        name: 'Intendencia de Maldonado, anuncio de la tarjeta',
        url: 'https://maldonado.gub.uy/noticias/partir-del-lunes-18-mayo-estara-disponible-tramite-solicitar-tarjeta-maldonado-accesible',
      },
      {
        name: 'Intendencia de Maldonado, digesto de transporte, artículos 263 a 278',
        url: 'https://digesto.maldonado.gub.uy/armado-volumen/10',
      },
      {
        name: 'Intendencia de Maldonado, políticas para personas con discapacidad',
        url: 'https://www.maldonado.gub.uy/noticias/maldonado-inclusivo-politicas-personas-discapacidad-que-mejoran-su-calidad-vida',
      },
    ],
  },
  {
    slug: 'florida-pase-libre',
    name: 'Pase libre en los ómnibus de Florida',
    area: 'transporte',
    where: ['Florida'],
    summary: 'Viaje gratis en líneas departamentales para personas con discapacidad y, si hace falta, su acompañante.',
    mental:
      'Vale cualquier discapacidad que esté en el Registro Nacional o que valore el MIDES. La página no nombra ni excluye la psicosocial.',
    gives: [
      'Viaje gratis en las empresas de línea departamental.',
      'Pase transitorio de 6 meses, que se puede extender otros 6, mientras esperás el certificado definitivo.',
      'El acompañante viaja sin derecho a asiento.',
    ],
    who: [
      'Quien está en el Registro Nacional de Personas con Discapacidad, cobre o no la pensión por invalidez.',
      'Mayores de 15 años que no están en el registro, con una valoración del MIDES.',
      'Menores de 15 años con una discapacidad certificada por una institución.',
    ],
    papers: [
      'Fotocopia de la cédula.',
      'Constancia del Registro Nacional de Personas con Discapacidad, o la valoración del MIDES.',
      'Para menores de 15: cédula de un adulto responsable y recibo de la pensión, o la valoración del centro o clínica al que va.',
      'Para el acompañante: constancia de un médico o centro que diga por qué hace falta.',
    ],
    steps: ['Llevá los papeles al Área de Inclusión, en Ursino Barreiro 385, Florida, de lunes a viernes de 10:15 a 15:30 h.'],
    time: 'Con la constancia del registro no tiene vencimiento. En menores que cobran pensión vence a los 18 años.',
    cost: 'Gratis.',
    ifDenied:
      'Si en el mostrador te piden un papel que no está en la ficha de gub.uy, la ficha dice que no pueden exigirlo y tiene un enlace para denunciarlo.',
    phones: [
      {
        number: '4352 9166',
        note: 'Intendencia de Florida, Área de Inclusión',
      },
      {
        number: '4352 9168',
        note: 'Intendencia de Florida, Área de Inclusión',
      },
    ],
    link: 'https://www.gub.uy/tramites/pase-libre-transporte-departamental-pasajeros-situacion-discapacidad-florida',
    unknowns: ['Si el pase sirve en ómnibus urbanos de la ciudad de Florida.'],
    caveat: 'Las fichas son de abril de 2024. Cuando se lanzó, en 2023, valía en las empresas con agencia en la Terminal Florida.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'gub.uy, pase libre departamental, Florida',
        url: 'https://www.gub.uy/tramites/pase-libre-transporte-departamental-pasajeros-situacion-discapacidad-florida',
      },
      {
        name: 'gub.uy, inscriptos en el registro',
        url: 'https://www.gub.uy/tramites/pase-libre-transporte-departamental-pasajeros-situacion-discapacidad-florida-inscriptos-registro-personas-discapacidad',
      },
      {
        name: 'gub.uy, mayores de 15 años',
        url: 'https://www.gub.uy/tramites/pase-libre-transporte-departamental-pasajeros-situacion-discapacidad-florida-mayores-15-anos',
      },
      {
        name: 'gub.uy, menores de 15 años',
        url: 'https://www.gub.uy/tramites/pase-libre-transporte-departamental-pasajeros-situacion-discapacidad-florida-menores-15-anos',
      },
      {
        name: 'Intendencia de Florida, anuncio del pase libre',
        url: 'https://www.gub.uy/intendencia-florida/comunicacion/noticias/personas-discapacidad-podran-acceder-pase-libre-para-traslados',
      },
    ],
  },
  {
    slug: 'lavalleja-pase-libre',
    name: 'Pase libre en los ómnibus de Lavalleja',
    area: 'transporte',
    where: ['Lavalleja'],
    summary: 'Abono gratis para el transporte dentro del departamento, para residentes con discapacidad física o intelectual.',
    mental:
      'La ficha dice «físicas o intelectualmente» y no nombra la discapacidad psicosocial. Llamá antes de juntar los papeles y preguntá si la aceptan con certificado del psiquiatra.',
    gives: ['Abono de pase libre para el transporte colectivo dentro de Lavalleja.'],
    who: ['Personas con discapacidad física o intelectual que viven en Lavalleja.'],
    papers: [
      'Fotocopia de la cédula vigente, tuya y de todas las personas del hogar.',
      'Foto carné.',
      'Certificado del médico tratante.',
      'Constancia de la institución, si vas a talleres o escuela especial.',
      'Recibo de UTE, OSE o ANTEL.',
      'Recibo de la pensión por discapacidad y comprobantes de ingresos de los mayores de edad del hogar.',
    ],
    steps: [
      'Agendate en la agenda electrónica de lavalleja.gub.uy.',
      'Andá con los papeles a la Dirección General de Tránsito, José Batlle y Ordóñez 546, Minas.',
      'Para renovar, agendate y presentá los papeles en la Dirección General de Higiene, en la misma dirección.',
    ],
    cost: 'Gratis.',
    ifDenied:
      'Si en el mostrador te piden un papel que no está en la ficha de gub.uy, la ficha dice que no pueden exigirlo y tiene un enlace para denunciarlo.',
    phones: [
      {
        number: '4442 2752',
        note: 'Intendencia de Lavalleja, de lunes a viernes de 8:30 a 14:30 h',
      },
    ],
    link: 'https://www.gub.uy/tramites/pase-libre-lavalleja',
    unknowns: ['Cuánto dura el pase.', 'Si incluye al acompañante.', 'Si hay un tope de ingresos.'],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'gub.uy, pase libre, Lavalleja',
        url: 'https://www.gub.uy/tramites/pase-libre-lavalleja',
      },
      {
        name: 'gub.uy, renovación del pase libre, Lavalleja',
        url: 'https://www.gub.uy/tramites/renovacion-pase-libre-lavalleja',
      },
    ],
  },
  {
    slug: 'rivera-carne-libre-transito',
    name: 'Carné libre de tránsito en Rivera',
    area: 'transporte',
    where: ['Rivera'],
    summary:
      'Viaje gratis en el transporte público del departamento para quien cobra pensión por invalidez, subsidio transitorio o jubilación por incapacidad.',
    mental: 'Depende de lo que cobrás, no del diagnóstico: si el BPS te reconoció una invalidez por una condición de salud mental, entrás.',
    gives: ['Viaje gratis en ómnibus dentro de Rivera.'],
    who: [
      'Quienes cobran pensión por invalidez, común o severa.',
      'Quienes cobran subsidio por enfermedad transitoria o jubilación por incapacidad.',
    ],
    papers: [
      'Cédula, original y fotocopia.',
      'Dos fotos 3x3.',
      'Recibo de cobro del BPS, original y fotocopia.',
      'Formulario de solicitud.',
      'Para pensión severa, subsidio o jubilación por incapacidad: informe de grupo familiar del BPS e historia laboral de cada integrante.',
    ],
    steps: [
      'Andá a la División Salud de la Intendencia, en la tribuna de avenida Italia del Estadio Atilio Paiva Olivera, y pedí fecha y hora.',
      'Volvé ese día con los papeles.',
    ],
    time: 'Entregan el carné entre 10 y 15 días hábiles después de iniciar el trámite.',
    cost: 'Gratis.',
    ifDenied:
      'Si en el mostrador te piden un papel que no está en la ficha de gub.uy, la ficha dice que no pueden exigirlo y tiene un enlace para denunciarlo.',
    phones: [
      {
        number: '4622 9949',
        note: 'Intendencia de Rivera, División Salud, de lunes a viernes de 11:30 a 14:30 h',
      },
    ],
    link: 'https://www.gub.uy/tramites/solicitud-carne-libre-transito-transporte-publico-rivera',
    unknowns: ['Cuánto dura el carné.', 'Si incluye al acompañante.'],
    caveat:
      'La guía del MIDES dice que es para personas con discapacidad en general y da otro horario. Usamos la ficha de gub.uy, de abril de 2026.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'gub.uy, carné libre de tránsito, Rivera',
        url: 'https://www.gub.uy/tramites/solicitud-carne-libre-transito-transporte-publico-rivera',
      },
      {
        name: 'gub.uy, por pensión por invalidez',
        url: 'https://www.gub.uy/tramites/solicitud-carne-libre-transito-transporte-publico-rivera-pension-invalidez',
      },
      {
        name: 'gub.uy, por pensión por invalidez severa',
        url: 'https://www.gub.uy/tramites/solicitud-carne-libre-transito-transporte-publico-rivera-pension-invalidez-severa',
      },
      {
        name: 'gub.uy, por subsidio transitorio o jubilación por incapacidad',
        url: 'https://www.gub.uy/tramites/solicitud-carne-libre-transito-transporte-publico-rivera-subsidio-enfermedad-transitoria-jubilacion-incapacidad',
      },
      {
        name: 'MIDES, guía de recursos: carné libre tránsito',
        url: 'https://dinem.mides.gub.uy/107819/trees',
      },
    ],
  },
  {
    slug: 'rivera-boleto-pasivos',
    name: 'Mitad de precio en ómnibus para jubilados y pensionistas de Rivera',
    searchTitle: 'Boleto a mitad de precio para jubilados en Rivera',
    area: 'transporte',
    where: ['Rivera'],
    summary: 'Carné con 50 % de descuento en boletos dentro de Rivera para jubilados, pensionistas y mayores de 65.',
    mental: 'Si cobrás la pensión por invalidez, mirá primero el carné libre de tránsito, que es gratis del todo.',
    gives: ['50 % de descuento en boletos dentro del departamento.'],
    who: ['Jubilados, pensionistas y mayores de 65 años.', 'El recibo de cobro no puede superar dos salarios mínimos.'],
    papers: ['Cédula.', 'Recibo de cobro, si sos jubilado o pensionista.'],
    steps: ['Andá con los papeles a la División de Transporte, Agraciada 570, piso -2, de lunes a viernes de 8:15 a 14:45 h.'],
    ifDenied:
      'Si en el mostrador te piden un papel que no está en la ficha de gub.uy, la ficha dice que no pueden exigirlo y tiene un enlace para denunciarlo.',
    phones: [
      {
        number: '4623 1900',
        note: 'Intendencia de Rivera, interno 142',
      },
    ],
    link: 'https://www.gub.uy/tramites/carne-transporte-publico-pasivos-rivera',
    unknowns: [],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'gub.uy, carné de transporte para pasivos, Rivera',
        url: 'https://www.gub.uy/tramites/carne-transporte-publico-pasivos-rivera',
      },
    ],
  },
  {
    slug: 'rocha-boletos-gratuitos',
    name: 'Boletos gratis en Rocha',
    area: 'transporte',
    where: ['Rocha'],
    summary:
      'Programa de la Intendencia con boletos gratis para estudiantes, mayores de 65 y personas con discapacidad que van a rehabilitación.',
    mental:
      'Dice «personas con discapacidad», sin nombrar ni excluir la psicosocial. Preguntá si un centro diurno de salud mental vale como centro de rehabilitación.',
    gives: ['Boletos gratis. Para personas con discapacidad, el objetivo es llegar a los centros de rehabilitación.'],
    who: ['Personas con discapacidad del departamento de Rocha.', 'Trabajadores sociales evalúan la situación económica.'],
    papers: ['Cédula.', 'Constancia de domicilio.', 'Constancia de ingresos.'],
    steps: ['Presentate en la oficina de Promoción Social, en tu municipio o en la junta local.'],
    phones: [
      {
        number: '1955',
        note: 'Intendencia de Rocha, interno 218',
      },
    ],
    link: 'https://guiaderecursos.mides.gub.uy/114847/boletos-gratuitos',
    unknowns: ['Cuántos boletos dan y por cuánto tiempo.', 'Si incluye al acompañante.', 'Una ficha propia de la Intendencia.'],
    caveat: 'Sale de la guía de recursos del MIDES, no de la Intendencia. Llamá antes de ir.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'MIDES, guía de recursos: boletos gratuitos de Rocha',
        url: 'https://guiaderecursos.mides.gub.uy/114847/boletos-gratuitos',
      },
      {
        name: 'MIDES, observatorio: boletos gratuitos',
        url: 'https://www.gub.uy/ministerio-desarrollo-social/node/9223',
      },
    ],
  },
  {
    slug: 'soriano-pasaje-gratuito-tratamiento',
    name: 'Pasaje gratis en Soriano por un tratamiento',
    area: 'transporte',
    where: ['Soriano'],
    summary:
      'La ordenanza de Soriano da pasaje gratis en las líneas departamentales a personas que tienen que seguir un tratamiento, según su situación económica.',
    mental:
      'La norma nombra la incapacidad «síquica» que exige un tratamiento. No alcanza el diagnóstico: evalúan el médico municipal y el área social.',
    gives: ['Pasaje gratis en las líneas departamentales regulares.', 'Para otros casos la ordenanza prevé un «boleto institucional».'],
    who: [
      'Personas que tienen que seguir un tratamiento periódico o permanente, si Acción Social y Familia entiende que su situación económica lo amerita.',
      'Personas con incapacidad física de 40 % o más.',
      'El Servicio Médico Municipal determina el grado de incapacidad física o psíquica.',
    ],
    papers: [],
    steps: [
      'Consultá en Acción Social y Familia de la Intendencia de Soriano: es quien inicia el pedido.',
      'Te evalúa el Servicio Médico Municipal.',
    ],
    phones: [],
    link: 'https://www.impo.com.uy/bases/decretos-junta-depart-soriano/3957-2017',
    unknowns: ['La página del trámite, los papeles y un teléfono: no los encontramos.', 'Si la ordenanza cambió después de 2017.'],
    caveat: 'Sale del texto de la ordenanza de 2017, que usa un lenguaje viejo. Confirmá con la Intendencia antes de ir.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'IMPO, Decreto 3957/017 de Soriano, artículos 11.23 y 11.24',
        url: 'https://www.impo.com.uy/bases/decretos-junta-depart-soriano/3957-2017',
      },
    ],
  },
  {
    slug: 'colonia-transporte-gratuito',
    name: 'Transporte gratis para personas con discapacidad en Colonia',
    area: 'transporte',
    where: ['Colonia'],
    summary:
      'Desde agosto de 2026 las empresas departamentales tienen que llevar gratis a las personas con discapacidad, pero no está publicado cómo pedirlo.',
    mental:
      'La Ley 18.651, a la que remite la ordenanza, nombra las deficiencias mentales. Hay que acreditar la discapacidad, no solo el diagnóstico.',
    gives: ['Viaje gratis en el transporte colectivo departamental.'],
    who: [
      'Personas con discapacidad, en los términos de la Ley 18.651.',
      'El Ministerio de Salud Pública certifica la discapacidad, según la ordenanza.',
    ],
    papers: ['Certificado de discapacidad del Ministerio de Salud Pública, según la ordenanza.'],
    steps: [
      'Preguntá en la Intendencia de Colonia cómo sacar el carné: la ordenanza dice que lo da ella.',
      'Pedí la respuesta por escrito.',
    ],
    phones: [],
    link: 'https://www.juntacolonia.gub.uy/sistema-de-proteccion-a-personas-discapacitadas-1994/',
    unknowns: [
      'Dónde se pide, con qué papeles y qué hacer si una empresa se niega: a diciembre de 2026 no había instructivo.',
      'Si el certificado del Ministerio se consigue: ver el pase libre nacional.',
    ],
    caveat: 'La prensa local revisó el tema el 15 de diciembre de 2026 y no encontró el procedimiento.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Junta Departamental de Colonia, ordenanza de 1994 con el cambio de 2026',
        url: 'https://www.juntacolonia.gub.uy/sistema-de-proteccion-a-personas-discapacitadas-1994/',
      },
      {
        name: 'Carmelo Portal, cómo se accede al beneficio',
        url: 'https://www.carmeloportal.com/129951-colonia-aprobo-el-transporte-gratuito-para-personas-con-discapacidad-pero-como-se-accede-al-beneficio',
      },
      {
        name: 'IMPO, Ley 18.651, artículo 2',
        url: 'https://www.impo.com.uy/bases/leyes/18651-2010',
      },
    ],
  },
  {
    slug: 'otros-departamentos-pase-libre',
    name: 'Pase libre en los demás departamentos',
    area: 'transporte',
    where: ['Artigas', 'Cerro Largo', 'Durazno', 'Flores', 'Paysandú', 'Río Negro', 'Salto', 'San José', 'Tacuarembó', 'Treinta y Tres'],
    summary: 'Cada intendencia decide si da boletos gratis en su departamento. En estos diez no encontramos una página que lo explique.',
    mental: 'No sabemos qué criterio usa cada una para la salud mental.',
    gives: [],
    who: [],
    papers: [],
    steps: [
      'Llamá a tu intendencia y preguntá por el área de discapacidad o de desarrollo social.',
      'Preguntá si hay pase libre o boletos para tratamiento, si entra una discapacidad psicosocial, qué certificado piden y si cubre al acompañante.',
      'Antes de juntar papeles, pedí la lista por escrito.',
    ],
    phones: [],
    unknowns: [
      'No encontramos una página sobre pase libre por discapacidad o tratamiento en Artigas, Cerro Largo, Durazno, Flores, Paysandú, Río Negro, Salto, San José, Tacuarembó y Treinta y Tres.',
      'Que no la hayamos encontrado no quiere decir que el beneficio no exista.',
    ],
    caveat:
      'El pase de una intendencia vale solo en su departamento. La búsqueda quedó corta: Artigas, Cerro Largo, Durazno, Flores, Río Negro, San José, Tacuarembó y Treinta y Tres se buscaron menos que los otros.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Caras y Caretas, los pases de las intendencias',
        url: 'https://www.carasycaretas.com.uy/sociedad/la-odisea-del-pase-libre-nacional-las-personas-discapacidad-n86498',
      },
    ],
  },
];
