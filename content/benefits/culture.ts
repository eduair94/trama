import type { Benefit } from '@/lib/benefits';

export const CULTURE: Benefit[] = [
  {
    slug: 'entrada-gratis-espectaculos-publicos',
    name: 'Entrada gratis a espectáculos del Estado',
    area: 'cultura',
    where: [],
    summary:
      'Las personas con discapacidad entran gratis a conciertos, teatro, muestras y deportes que organiza el Estado, y también quien las acompaña si hace falta.',
    mental:
      'Sí, si hay discapacidad. La ley incluye las deficiencias mentales de largo plazo que, con las barreras del entorno, limitan la participación. Un diagnóstico solo no alcanza.',
    gives: [
      'Entrada gratis a conciertos, muestras, obras de teatro, exposiciones y actividades deportivas de organismos públicos.',
      'Entrada gratis para un acompañante cuando su ayuda es necesaria.',
    ],
    who: ['Personas con discapacidad según la ley.'],
    papers: ['Un documento que muestre la discapacidad. La ley no dice cuál.'],
    steps: [
      'Antes de ir, llamá o escribí al lugar y preguntá qué papel piden y cuántas entradas tienen.',
      'Mostrá el papel en la boletería.',
    ],
    cost: 'Gratis.',
    phones: [],
    link: 'https://www.impo.com.uy/bases/leyes/18651-2010/47',
    unknowns: ['Qué papel acepta cada sala.'],
    caveat:
      'Obliga a los organismos públicos. A las intendencias la ley les pide que hagan lo mismo. Las salas privadas no están obligadas.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'IMPO, Ley 18.651, artículo 47',
        url: 'https://www.impo.com.uy/bases/leyes/18651-2010/47',
      },
      {
        name: 'IMPO, Ley 18.651, artículo 2',
        url: 'https://www.impo.com.uy/bases/leyes/18651-2010/2',
      },
    ],
  },
  {
    slug: 'credencial-verde-montevideo',
    name: 'Credencial Verde',
    area: 'cultura',
    where: ['Montevideo'],
    summary:
      'Una tarjeta gratis de la Intendencia de Montevideo con descuentos y entradas para personas con discapacidad, y nombra la discapacidad psíquica.',
    mental: 'Sí: la guía nombra la discapacidad psíquica. No alcanza con el diagnóstico, hace falta uno de los cuatro papeles.',
    gives: [
      'Sodre: entrada gratis para vos y 50 % para quien te acompaña, en espectáculos propios y según lugares.',
      'Comedia Nacional y Banda Sinfónica: entrada libre, según lugares.',
      'Cines y teatros con descuento, por ejemplo 50 % en El Galpón y en Grupocine de lunes a jueves.',
      'Actividades deportivas gratis de la Intendencia.',
      'Descuentos en algunos comercios.',
    ],
    who: [
      'Mayores de 18 años que viven en Montevideo, con discapacidad motriz, intelectual, visual, auditiva, psíquica o trastornos generalizados del desarrollo.',
    ],
    papers: [
      'Uno de estos: Carné de Derecho a Asiento, libreta de un vehículo con matrícula SDI, inscripción en el Registro Nacional de Personas con Discapacidad, o un papel que pruebe pensión por invalidez o jubilación por enfermedad.',
      'Si necesitás acompañante, un certificado médico.',
    ],
    steps: [
      'Completá el formulario en la página de la Intendencia.',
      'Retirá la tarjeta en Nexo, Soriano 1426 esquina Santiago de Chile, de lunes a viernes de 10 a 15.45.',
      'Usala junto con la cédula.',
    ],
    cost: 'Gratis.',
    phones: [
      {
        number: '1950 7700',
        note: 'Deporte e inclusión, Intendencia',
      },
    ],
    mail: 'credencial.verde@imm.gub.uy',
    link: 'https://montevideo.gub.uy/sites/default/files/2026-04/Beneficios_Credencial%20Verde_digital.pdf',
    unknowns: ['Cuánto demora la tarjeta.'],
    caveat: 'La lista de descuentos es de junio de 2025. Confirmá con el lugar antes de ir.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Intendencia de Montevideo, guía de la Credencial Verde',
        url: 'https://montevideo.gub.uy/sites/default/files/2026-04/Beneficios_Credencial%20Verde_digital.pdf',
      },
    ],
  },
  {
    slug: 'tarjeta-discapacidad-maldonado',
    name: 'Tarjeta para eventos en Maldonado',
    area: 'cultura',
    where: ['Maldonado'],
    summary:
      'La Intendencia de Maldonado da una tarjeta gratis para entrar sin pagar, con un acompañante, a los eventos que organiza o apoya.',
    mental:
      'Puede servir. La norma no dice qué tipos de discapacidad acepta y admite el certificado del especialista en la patología. No nombra la salud mental.',
    gives: ['Entrada gratis para vos y para un acompañante.'],
    who: ['Personas con discapacidad que viven en el departamento.'],
    papers: [
      'Cédula.',
      'Declaración de incapacidad si la persona es mayor de edad y la tiene.',
      'Recibo de pensión o jubilación por invalidez del BPS. Si no cobrás, un certificado del especialista.',
      'Constancia de domicilio del Ministerio del Interior.',
    ],
    steps: ['Juntá los papeles.', 'Pedí la tarjeta en la Dirección de Políticas Inclusivas de la Intendencia de Maldonado.'],
    time: 'Vale un año.',
    cost: 'Gratis.',
    phones: [],
    link: 'https://maldonado.gub.uy/noticias/abella-reglamento-beneficios-personas-discapacidad-ingreso-eventos-tarjeta-exoneraciones',
    unknowns: ['El teléfono y la dirección de la oficina.', 'Si aceptan un certificado de psiquiatría.'],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Intendencia de Maldonado, abril de 2026',
        url: 'https://maldonado.gub.uy/noticias/abella-reglamento-beneficios-personas-discapacidad-ingreso-eventos-tarjeta-exoneraciones',
      },
    ],
  },
  {
    slug: 'turismo-social',
    name: 'Turismo social',
    area: 'cultura',
    where: [],
    summary:
      'El Ministerio de Turismo paga todo o parte de un paseo de dos noches según tus ingresos, pero en 2026 empezó con muy pocos lugares.',
    mental: 'Nombra a las personas con discapacidad entre los grupos con prioridad, sin decir de qué tipo. No nombra la salud mental.',
    gives: ['100 % del costo si tus ingresos llegan hasta 3 BPC, 40 % entre 3 y 6 BPC, 20 % entre 6 y 10 BPC.', 'Se usa una sola vez.'],
    who: [
      'El sistema nombra a personas con menos ingresos, jóvenes, trabajadores y personas con discapacidad.',
      'La primera etapa fue solo para 50 personas de Uruguay Crece Contigo y 100 jubilados.',
    ],
    papers: ['Usuario gub.uy o cédula digital.'],
    steps: ['Preguntá en el Ministerio de Turismo si ya abrieron lugares para todo el público.'],
    cost: 'Según tus ingresos.',
    phones: [],
    link: 'https://www.gub.uy/ministerio-turismo/comunicacion/noticias/sistema-nacional-turismo-social-1',
    unknowns: ['Cuándo abre para el resto de las personas.', 'Si los paseos del BPS aceptan a quien cobra pensión por invalidez.'],
    caveat: 'No cuentes con esto todavía.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Ministerio de Turismo, abril de 2026',
        url: 'https://www.gub.uy/ministerio-turismo/comunicacion/noticias/sistema-nacional-turismo-social-1',
      },
    ],
  },
];
