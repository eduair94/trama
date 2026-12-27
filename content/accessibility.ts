import type { Source } from '@/lib/processes';

/* Tools that whoever finds it hard to read, see or hear already has at hand, or can get for free. All read in the page of who makes them. */

/** The day every page below was read. */
export const CHECKED_ON = '2026-12-27';

export interface Tool {
  name: string;
  /** What it does for the reader, and how it is turned on. */
  detail: string;
  source: Source;
}

export const TOOLS: { title: string; tools: Tool[] }[] = [
  {
    title: 'Que te lean la pantalla',
    tools: [
      {
        name: 'Seleccionar para pronunciar (Android)',
        detail: 'Tocás un texto y el teléfono lo lee. Se activa en Configuración, Accesibilidad. Puede no andar en algunos navegadores.',
        source: { name: 'Ayuda de Google', url: 'https://support.google.com/accessibility/android/answer/7349565?hl=es-419' },
      },
      {
        name: 'Leer pantalla (iPhone)',
        detail:
          'Lee todo lo que hay en la pantalla cuando deslizás dos dedos desde arriba hacia abajo. Se activa en Configuración, Accesibilidad, Lectura y voz.',
        source: { name: 'Manual del iPhone', url: 'https://support.apple.com/es-lamr/guide/iphone/iph96b214f0/ios' },
      },
      {
        name: 'Modo de lectura de Chrome (computadora)',
        detail:
          'Saca lo que distrae, cambia letra y colores, y lee en voz alta. Clic derecho en la página, "Abrir en modo de lectura". No anda en todos los sitios.',
        source: { name: 'Ayuda de Google', url: 'https://support.google.com/chrome/answer/14218344?hl=es-419' },
      },
      {
        name: 'Modo de lectura de Edge (computadora)',
        detail: 'Lo mismo en el navegador de Windows: se abre con la tecla F9 en las páginas compatibles y tiene "Leer en voz alta".',
        source: {
          name: 'Soporte de Microsoft',
          url: 'https://support.microsoft.com/es-es/topic/usar-lector-inmersivo-en-microsoft-edge-78a7a17d-52e1-47ee-b0ac-eff8539015e1',
        },
      },
    ],
  },
  {
    title: 'Ver todo más grande',
    tools: [
      {
        name: 'Tamaño de fuente (Android)',
        detail: 'Agranda la letra del teléfono. En Configuración, buscá "Tamaño de fuente". Algunas aplicaciones no lo respetan.',
        source: { name: 'Ayuda de Google', url: 'https://support.google.com/accessibility/android/answer/11183305?hl=es-419' },
      },
      {
        name: 'Texto más grande (iPhone)',
        detail: 'En Configuración, Accesibilidad, "Pantalla y tamaño de texto".',
        source: { name: 'Soporte de Apple', url: 'https://support.apple.com/es-lamr/102453' },
      },
      {
        name: 'Lupa (Windows)',
        detail: 'Agranda toda la pantalla o una parte, en cualquier programa.',
        source: {
          name: 'Soporte de Microsoft',
          url: 'https://support.microsoft.com/es-es/windows/usar-la-lupa-para-ver-mejor-los-elementos-de-la-pantalla-414948ba-8b1c-d3bd-8615-0e5e32204198',
        },
      },
    ],
  },
  {
    title: 'Si ves poco o no ves',
    tools: [
      {
        name: 'TalkBack (Android)',
        detail: 'Lector de pantalla que ya viene en el teléfono: te permite usarlo sin mirar.',
        source: { name: 'Ayuda de Google', url: 'https://support.google.com/accessibility/android/answer/6283677?hl=es-419' },
      },
      {
        name: 'VoiceOver (iPhone)',
        detail: 'El lector de pantalla del iPhone, también incluido.',
        source: { name: 'Manual del iPhone', url: 'https://support.apple.com/es-lamr/guide/iphone/iph3e2e415f/ios' },
      },
      {
        name: 'Narrador (Windows)',
        detail: 'Lector de pantalla incluido en Windows: no hay que instalar nada.',
        source: {
          name: 'Soporte de Microsoft',
          url: 'https://support.microsoft.com/es-es/windows/gu%C3%ADa-completa-del-narrador-e4397a0d-ef4f-b386-d8ae-c172f109bdb1',
        },
      },
      {
        name: 'NVDA (Windows)',
        detail: 'Lector de pantalla libre y gratuito. Se descarga de su sitio.',
        source: { name: 'NVDA en español', url: 'https://nvda.es/' },
      },
      {
        name: 'Lookout (Android)',
        detail: 'Usa la cámara para leer en voz alta un papel o decir qué objetos hay. Está en español y hay que descargarla.',
        source: { name: 'Ayuda de Google', url: 'https://support.google.com/accessibility/android/answer/9031274?hl=es-419' },
      },
      {
        name: 'Be My Eyes',
        detail: 'Por videollamada, una persona voluntaria mira por tu cámara y te cuenta lo que ve. Es gratis. Su página está en inglés.',
        source: { name: 'Be My Eyes', url: 'https://www.bemyeyes.com/' },
      },
    ],
  },
  {
    title: 'Si no oís o usás lengua de señas',
    tools: [
      {
        name: 'Transcripción instantánea (Android)',
        detail: 'Escribe en la pantalla lo que se habla cerca del teléfono. Sirve en una consulta, si la otra persona está de acuerdo.',
        source: { name: 'Ayuda de Google', url: 'https://support.google.com/accessibility/android/answer/9158064?hl=es-419' },
      },
      {
        name: 'Intérprete de lengua de señas del Mides',
        detail:
          'Por videollamada o en persona, para trámites del Ministerio y, junto con el 0800 4141, para mujeres sordas en situación de violencia. También para consultas en ASSE: su página nombra las policlínicas de Montevideo, preguntá por las demás. 2400 0302, interno 6125.',
        source: { name: 'Mides, interpretación en LSU', url: 'https://www.gub.uy/ministerio-desarrollo-social/node/10785' },
      },
      {
        name: 'Policlínica Tiraparé, para personas sordas',
        detail:
          'Atención en salud con intérprete y mediadores sordos, también psicología. Es gratis con carné de ASSE. Avenida Uruguay 1936, Montevideo. 098 156 471 o 2400 6436. La página oficial es de 2022: confirmá los horarios.',
        source: {
          name: 'gub.uy, atención en salud para personas sordas',
          url: 'https://www.gub.uy/tramites/servicio-atencion-salud-personas-sordas',
        },
      },
      {
        name: 'Intérprete virtual en el BPS',
        detail: 'En oficinas de todo el país (la página tiene la lista), un intérprete se conecta en el momento mientras hacés el trámite.',
        source: { name: 'BPS, septiembre de 2026', url: 'https://www.bps.gub.uy/24587/' },
      },
    ],
  },
];
