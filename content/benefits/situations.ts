/** The day the pages of the benefits were read. */
export const CHECKED_ON = '2026-12-24';

/** What a person knows about themselves, and the benefits to look at first. */
export const SITUATIONS: { when: string; see: string[]; more?: { href: string; label: string } }[] = [
  {
    when: 'Trabajás y hoy no podés ir',
    see: ['subsidio-por-enfermedad', 'licencia-medica-de-funcionarios-publicos', 'salud-mental-y-enfermedad-profesional'],
  },
  {
    when: 'No podés volver a tu trabajo de siempre',
    see: ['subsidio-por-incapacidad-parcial', 'jubilacion-por-incapacidad-total'],
  },
  {
    when: 'No podés trabajar y no llegás a los aportes',
    see: ['pension-por-invalidez', 'tarjeta-uruguay-social', 'luz-mas-barata-bono-social-ute'],
  },
  {
    when: 'Aportás a otra caja',
    see: [
      'caja-de-profesionales-incapacidad',
      'caja-bancaria-incapacidad',
      'caja-notarial-incapacidad',
      'policias-incapacidad',
      'militares-incapacidad',
    ],
  },
  {
    when: 'Buscás trabajo o querés volver',
    see: [
      'registro-de-personas-con-discapacidad',
      'cupo-en-empleos-publicos',
      'cupo-en-empresas-privadas',
      'orientacion-laboral-del-mides',
    ],
  },
  {
    when: 'Te cuesta pagar el boleto',
    see: ['montevideo-tarjeta-gestion-social', 'pase-libre-nacional-discapacidad', 'otros-departamentos-pase-libre'],
    more: { href: '/beneficios?tema=transporte', label: 'Todos los boletos y pases, también por departamento' },
  },
  {
    when: 'Te tratás en otra ciudad',
    see: ['pasajes-gratis-tratamiento-hospital-publico', 'bps-pasajes-a-montevideo'],
  },
  {
    when: 'No te alcanza para la terapia o los remedios',
    see: ['psicoterapia-gratis-o-con-copago', 'medicacion-psiquiatrica-copago', 'atencion-gratuita-asse'],
  },
  {
    when: 'Estudiás',
    see: ['ajustes-en-escuela-liceo-utu', 'ajustes-en-la-facultad', 'becas-udelar', 'bienestar-universitario-psicoterapia-medicamentos'],
  },
  {
    when: 'Cuidás a alguien',
    see: [
      'asistente-personal',
      'licencia-para-cuidar-a-un-familiar',
      'asignacion-familiar-por-discapacidad',
      'cobrar-en-nombre-de-otra-persona',
    ],
  },
  {
    when: 'Necesitás un lugar para vivir',
    see: ['vivienda-con-apoyo-mides', 'refugio-situacion-de-calle', 'garantia-de-alquiler'],
  },
  {
    when: 'El juego se te fue de las manos',
    see: ['autoexclusion-de-casinos'],
    more: { href: '/adicciones/juego-y-apuestas', label: 'Tratamiento gratis, grupos y cómo frenar las apuestas en línea' },
  },
  {
    when: 'Te negaron algo o te discriminaron',
    see: ['denuncia-por-discriminacion', 'consultorio-juridico-udelar', 'defensoria-publica'],
  },
];
