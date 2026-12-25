import type { Benefit } from '@/lib/benefits';

export const BILLS: Benefit[] = [
  {
    slug: 'luz-mas-barata-bono-social-ute',
    name: 'Luz más barata: Bono Social de UTE',
    area: 'cuentas',
    where: [],
    summary:
      'Baja la factura de luz de los hogares que cobran la Tarjeta Uruguay Social, la asignación del Plan de Equidad o la Asistencia a la Vejez.',
    mental: 'La discapacidad y la salud mental no dan este descuento por sí solas. Se llega por la situación económica del hogar.',
    gives: ['Un descuento grande en la factura de UTE. En 2023 iba de 80 % a 90 %, según el beneficio y hasta un consumo máximo.'],
    who: [
      'Hogares con Tarjeta Uruguay Social, asignación del Plan de Equidad o Asistencia a la Vejez.',
      'Hogares del plan de inclusión social de UTE.',
    ],
    papers: [],
    steps: [
      'No hay que hacer un trámite en UTE: el descuento llega solo.',
      'Mirá si aparece en tu factura.',
      'Si no aparece, consultá en el MIDES.',
    ],
    cost: 'Gratis.',
    phones: [
      {
        number: '0800 7263',
        note: 'MIDES',
      },
    ],
    link: 'https://www.ute.com.uy/clientes/soluciones-para-el-hogar/inclusion-social',
    unknowns: [
      'Los porcentajes de 2026: la tabla oficial que encontramos es de 2023.',
      'Si sigue en 2026 el descuento de MIDES para la garrafa de 13 kilos.',
      'Una tarifa de Antel por discapacidad: no encontramos ninguna en una página de Antel.',
    ],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'UTE, Inclusión social',
        url: 'https://www.ute.com.uy/clientes/soluciones-para-el-hogar/inclusion-social',
      },
      {
        name: 'MIDES, Tarifas de servicios, 2023',
        url: 'https://www.gub.uy/ministerio-desarrollo-social/comunicacion/publicaciones/tarifas-servicios-para-beneficiarios-transferencias-mides',
      },
      {
        name: 'MIDES, teléfono',
        url: 'https://www.gub.uy/ministerio-desarrollo-social/tramites-y-servicios/servicios/solicitar-asignaciones-familiares-del-plan-equidad-tarjeta-uruguay',
      },
    ],
  },
  {
    slug: 'agua-mas-barata-ose',
    name: 'Agua más barata: tarifa social de OSE',
    area: 'cuentas',
    where: [],
    summary: 'Rebaja la factura de agua, hasta 15 m3 de consumo, para hogares registrados en el MIDES o que OSE visita y evalúa.',
    mental:
      'La discapacidad y la salud mental no dan este descuento por sí solas. Cuenta la situación económica. En la visita social podés contar los gastos de salud de tu casa.',
    gives: ['Un subsidio sobre los primeros 15 m3.'],
    who: [
      'Hogares en vulnerabilidad socioeconómica que están en la base del MIDES.',
      'Si no estás en esa base, podés pedir una visita social de OSE.',
    ],
    papers: [
      'Documento de identidad vigente.',
      'Un papel con el número de padrón, por ejemplo el recibo de tributos domiciliarios.',
      'Una nota con el pedido.',
      'Para la visita social: comprobante de ingresos de tu casa, dirección, teléfono y número de cuenta si ya tenés servicio.',
    ],
    steps: [
      'Si cobrás un beneficio del MIDES: andá a un centro de OSE con los papeles. En Montevideo, Aparicio Saravia 3250, de 9 a 15. En el interior, de 9:30 a 16.',
      'Si no: escribí al correo de visita social de OSE y mandá los papeles.',
    ],
    time: 'Sigue mientras estés en la base del MIDES. Con visita social, OSE revisa cada año.',
    cost: 'No tiene costo.',
    phones: [
      {
        number: '0800 1871',
        note: 'OSE, desde un teléfono fijo, las 24 horas',
      },
      {
        number: '*1871',
        note: 'OSE, desde un celular',
      },
    ],
    mail: 'visitasocial@ose.com.uy',
    link: 'https://www.gub.uy/tramites/bonificacion-beneficiario-mides-ose',
    unknowns: ['De cuánto es la rebaja en pesos.'],
    caveat: 'No es automática: hay que pedirla. La página muestra también otro correo, vsocialgcce@ose.com.uy.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'gub.uy, Bonificación MIDES de OSE',
        url: 'https://www.gub.uy/tramites/bonificacion-beneficiario-mides-ose',
      },
      {
        name: 'gub.uy, Visita social de OSE',
        url: 'https://www.gub.uy/tramites/solicitud-visita-social-vulnerabilidad-socioeconomica-ose',
      },
    ],
  },
  {
    slug: 'irpf-hijo-con-discapacidad',
    name: 'IRPF: deducción doble por un hijo con discapacidad',
    area: 'cuentas',
    where: [],
    summary:
      'Si trabajás y pagás IRPF, la deducción por un hijo, un pupilo o una persona bajo tu curatela con discapacidad grave es el doble.',
    mental:
      'Puede entrar. La ley habla de discapacidades graves, sin nombrar ni excluir la salud mental. Decide la calificación de incapacidad severa del BPS, no el diagnóstico.',
    gives: [
      'En 2026 se deducen $ 22.880 por mes, en lugar de la mitad. No te dan esa plata: tu impuesto baja un 14 % o un 8 % de ese monto, según tu sueldo.',
      'Vale también para hijos mayores de edad.',
    ],
    who: [
      'Quienes pagan IRPF y tienen a cargo un hijo declarado incapaz o con discapacidad grave.',
      'Personas que ejercen una tutela o una curatela.',
    ],
    papers: ['La calificación de incapacidad severa del BPS o, en los demás casos, un certificado del Ministerio de Salud Pública.'],
    steps: [
      'Conseguí la calificación del BPS.',
      'Completá el formulario 1102 de la DGI, el de tu empleo, en Agregar personas a cargo, y marcá Discapacidad.',
      'Presentalo donde trabajás.',
    ],
    phones: [],
    link: 'https://www.gub.uy/direccion-general-impositiva/sites/direccion-general-impositiva/files/documentos/publicaciones/Instructivo%20Formulario%201102v17%202025.pdf',
    unknowns: ['Una rebaja del IRPF por la discapacidad propia, de tu pareja o de tus padres sin curatela: no la encontramos.'],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'IMPO, Texto Ordenado DGI 2023, título 7, artículo 49',
        url: 'https://www.impo.com.uy/bases/todgi2023/101-2024/49_T7',
      },
      {
        name: 'IMPO, Decreto 148/007, artículo 56',
        url: 'https://www.impo.com.uy/bases/decretos/148-2007/56',
      },
      {
        name: 'BPS, Comunicado R 5 de 2026',
        url: 'https://www.bps.gub.uy/bps/file/23860/3/2026---comunicado-r-5---valores-escalas-irpf-2026.pdf',
      },
      {
        name: 'DGI, instructivo del formulario 1102',
        url: 'https://www.gub.uy/direccion-general-impositiva/sites/direccion-general-impositiva/files/documentos/publicaciones/Instructivo%20Formulario%201102v17%202025.pdf',
      },
    ],
  },
  {
    slug: 'contribucion-inmobiliaria-montevideo',
    name: 'Contribución inmobiliaria con pensión por invalidez',
    area: 'cuentas',
    where: ['Montevideo'],
    summary:
      'Si cobrás pensión por invalidez o jubilación por incapacidad total, la Intendencia te descuenta el 50 % o el 100 % de la contribución de tu casa, con topes más altos que para otros jubilados.',
    mental:
      'No nombra la salud mental. Lo que cuenta es cobrar la pensión por invalidez o la jubilación por incapacidad total, sea cual sea la causa.',
    gives: [
      '100 % si el valor imponible de tu casa no pasa de $ 1.729.029, valor de 2026.',
      'Hasta 50 % si está entre $ 1.729.029 y $ 2.593.543.',
    ],
    who: [
      'Quienes cobran pensión por invalidez o jubilación por incapacidad total.',
      'Ingresos del hogar de hasta $ 51.480, valor de enero de 2026.',
      'Es la casa donde vivís y tu única propiedad en todo el país.',
    ],
    papers: [
      'Cédula vigente.',
      'Recibo de la pensión o jubilación de enero.',
      'Recibo de contribución del año anterior.',
      'Ingresos de enero de las personas que viven con vos.',
      'La primera vez, el título u otro papel que pruebe que la casa es tuya.',
    ],
    steps: ['Juntá los papeles.', 'Presentalos en tu Centro Comunal Zonal en junio o julio.', 'Repetilo cada año.'],
    time: 'Se renueva todos los años, en junio o julio.',
    cost: 'Un timbre profesional.',
    phones: [
      {
        number: '1950',
        note: 'Intendencia de Montevideo, de lunes a viernes de 8 a 19 y sábados de 8 a 14',
      },
    ],
    link: 'https://tramites.montevideo.gub.uy/tramites-y-tributos/exoneracion/contribucion-inmobiliaria-a-jubilados-y-pensionistas',
    unknowns: [
      'Las reglas de las demás intendencias.',
      'Una exoneración de los tributos domiciliarios por discapacidad: no la encontramos.',
    ],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Intendencia de Montevideo, Contribución inmobiliaria',
        url: 'https://tramites.montevideo.gub.uy/tramites-y-tributos/exoneracion/contribucion-inmobiliaria-a-jubilados-y-pensionistas',
      },
    ],
  },
  {
    slug: 'auto-para-persona-con-discapacidad',
    name: 'Auto con menos impuestos por discapacidad',
    area: 'cuentas',
    where: [],
    summary:
      'La rebaja de impuestos para importar un auto es para discapacidad motriz, ceguera o discapacidad intelectual. La salud mental no está nombrada.',
    mental:
      'No, según el texto del decreto: nombra lesiones en brazos o piernas, ceguera y discapacidad intelectual. No nombra la discapacidad psíquica ni la psicosocial.',
    gives: [
      'Importación de un auto sin pagar impuestos hasta un monto que fija el Gobierno. Sobre lo que se pasa, se paga.',
      'En Montevideo, la patente de un auto con matrícula SDI se exonera, con un tope de valor.',
    ],
    who: ['Personas con una lesión en brazos o piernas, ceguera definitiva o discapacidad intelectual, según el decreto.'],
    papers: ['Certificado del Tribunal Médico del Ministerio de Salud Pública.'],
    steps: [
      'Leé el decreto antes de gastar en certificados.',
      'Si además tenés una de las discapacidades nombradas, pedí la evaluación médica.',
    ],
    cost: 'En Montevideo, la exoneración de patente no tiene costo.',
    phones: [
      {
        number: '1950',
        note: 'Intendencia de Montevideo, internos 9534 y 9538, por la patente',
      },
    ],
    mail: 'ingresos.vehiculares@imm.gub.uy',
    link: 'https://www.impo.com.uy/bases/decretos/51-2017',
    unknowns: ['Si alguna vez aceptaron una discapacidad psicosocial en la práctica.'],
    caveat: 'Lo ponemos para que no gastes tiempo ni plata en un trámite que no nombra la salud mental.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'IMPO, Decreto 51/017',
        url: 'https://www.impo.com.uy/bases/decretos/51-2017',
      },
      {
        name: 'Intendencia de Montevideo, Patente de matrículas SDI',
        url: 'https://tramites.montevideo.gub.uy/tramites-y-tributos/exoneracion/patente-de-rodados-por-afectacion-discapacitado',
      },
    ],
  },
  {
    slug: 'fondo-de-solidaridad-cese',
    name: 'Dejar de pagar el Fondo de Solidaridad por enfermedad',
    area: 'cuentas',
    where: [],
    summary:
      'Si te recibiste y una enfermedad psíquica o física irreversible te impide trabajar, podés pedir el cese del aporte al Fondo de Solidaridad.',
    mental:
      'Sí: nombra la enfermedad psíquica. Tiene que ser irreversible e impedir cualquier trabajo pago. Un tratamiento en curso o una licencia no alcanzan.',
    gives: ['Dejás de pagar el aporte anual al Fondo de Solidaridad.'],
    who: ['Egresados que aportan al Fondo y tienen una enfermedad psíquica o física irreversible que les impide cualquier trabajo pago.'],
    papers: [
      'Formulario con la declaración jurada y un timbre profesional.',
      'Certificado médico que diga la enfermedad, desde cuándo, que impide cualquier trabajo pago y que es irreversible.',
      'Una nota breve con el pedido.',
      'Historia laboral y consulta de actividades del BPS.',
    ],
    steps: ['Descargá el formulario.', 'Pedí el certificado a tu médico con esas palabras.', 'Presentá todo en Mercedes 1796, Montevideo.'],
    time: 'Unos 30 días.',
    cost: 'Un timbre profesional.',
    phones: [],
    link: 'https://egresados.fondodesolidaridad.edu.uy/servicios-y-gestiones',
    unknowns: ['Cómo se pide desde el interior.'],
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Fondo de Solidaridad, Servicios y gestiones',
        url: 'https://egresados.fondodesolidaridad.edu.uy/servicios-y-gestiones',
      },
    ],
  },
];
