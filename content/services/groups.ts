import type { Service } from '@/lib/services';

export const APOYO: Service[] = [
  {
    slug: 'casa-comunitaria-salud-mental-montevideo',
    name: 'Casa Comunitaria de Promoción de Salud Mental (Intendencia de Montevideo)',
    kind: 'apoyo',
    runBy: 'publico',
    people: [],
    summary: 'Casa abierta de la Intendencia de Montevideo con talleres y grupos para cuidar la salud mental en el barrio.',
    about: [
      'Hay talleres, grupos por tema y espacios de apoyo y seguimiento.',
      'La gestionan en conjunto la Intendencia, la red de salud del Municipio G e instituciones de la zona.',
      'No es un centro de rehabilitación, pero puede ser un lugar para volver a encontrarse con gente.',
    ],
    offers: ['Talleres', 'Grupos por tema', 'Espacios de apoyo y seguimiento', 'Formación e intercambio'],
    access: ['Puede ir cualquier persona interesada.', 'Mandás un mensaje al 092 412 571 o te acercás en el horario de recepción.'],
    places: [
      {
        name: 'Casa Comunitaria',
        address: 'Av. Garzón 1895, esquina Lanús',
        department: 'Montevideo',
      },
    ],
    phones: [
      {
        number: '092 412 571',
        note: 'teléfono y mensajes',
      },
    ],
    site: 'https://montevideo.gub.uy/area-tematica/salud-y-alimentacion/atencion-a-la-salud/casa-comunitaria-de-promocion-de-salud-mental',
    hours: 'Recepción: lunes de 13 a 14 y miércoles de 10 a 12.',
    unknowns: ['Qué talleres hay ahora y a qué hora', 'Si tiene costo', 'Edades'],
    caveat: 'La página no muestra fecha de actualización.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Intendencia de Montevideo, Casa Comunitaria',
        url: 'https://montevideo.gub.uy/area-tematica/salud-y-alimentacion/atencion-a-la-salud/casa-comunitaria-de-promocion-de-salud-mental',
      },
    ],
  },
  {
    slug: 'radio-vilardevoz',
    name: 'Radio Vilardevoz',
    kind: 'apoyo',
    runBy: 'sociedad-civil',
    people: [],
    summary:
      'Radio comunitaria de Montevideo hecha por personas usuarias de salud mental, psicólogos y estudiantes, con talleres y transmisión abierta al público.',
    about: [
      'Nació en 1997 dentro del Hospital Vilardebó y es un proyecto colectivo de comunicación y salud mental.',
      'Se participa en talleres de producción de radio, escritura y digitalización, y en la salida al aire con público.',
      'También tiene una casa comunitaria y un espacio cultural con tienda, por un convenio con el MIDES.',
    ],
    offers: ['Talleres de radio', 'Taller de escritura', 'Transmisión abierta al público', 'Espacio cultural'],
    access: [
      'La transmisión con público está abierta a quien quiera ir.',
      'La página no dice cómo sumarse a los talleres: escribiles por WhatsApp o por mail.',
    ],
    places: [
      {
        name: 'Radio Vilardevoz',
        address: 'Ituzaingó 1600, esquina 25 de Agosto',
        department: 'Montevideo',
      },
    ],
    phones: [
      {
        number: '099 259 992',
        note: 'teléfono y WhatsApp',
      },
      {
        number: '099 276 387',
        note: 'teléfono y WhatsApp',
      },
    ],
    mail: 'vilarvoz@gmail.com',
    site: 'https://radiovilardevoz.org/',
    unknowns: ['Días y horarios de los talleres y de la transmisión', 'Si tiene costo', 'Edades'],
    caveat: 'No es un centro de tratamiento. El Mapeo de la Sociedad Civil todavía muestra una dirección y un teléfono anteriores.',
    checkedOn: '2026-12-24',
    sources: [
      {
        name: 'Radio Vilardevoz, Contacto',
        url: 'https://radiovilardevoz.org/?page_id=169',
      },
      {
        name: 'Radio Vilardevoz, el proyecto',
        url: 'https://radiovilardevoz.org/?page_id=207',
      },
      {
        name: 'Mapeo de la Sociedad Civil, Radio Vilardevoz',
        url: 'https://www.mapeosociedadcivil.uy/organizaciones/radio-vilardevoz-2/',
      },
    ],
  },
];
