import type { SymbolName } from '@/components/symbols';
import { NATIONAL_LINE } from '@/content/help';
import { SUICIDE_DEATHS } from '@/content/series';
import { SITE } from './site';

/** The surface of a share image. Colour means the same as on the site: yellow help, red deadline, blue news, black data. */
export type Tone = 'blue' | 'red' | 'yellow' | 'black';

export interface PageInfo {
  /** For search results: the words people look for (DataForSEO, Uruguay, December 2026). */
  title: string;
  description: string;
  /** For the share image, where a shorter line reads better. */
  headline: string;
  tone: Tone;
  symbol: SymbolName;
  /** The image carries the help line. */
  sensitive?: boolean;
}

const first = SUICIDE_DEATHS[0]!.year;
const last = SUICIDE_DEATHS.at(-1)!.year;

/** Every page with a fixed address. The sitemap, the metadata and the share images read it from here. */
export const PAGES = {
  '/': {
    // The subject first: Google turns "Trama: salud…" around, and what it shows begins in lower case.
    title: `Salud mental en Uruguay | ${SITE.name}`,
    description: SITE.description,
    headline: 'Encontrá ayuda de salud mental en Uruguay',
    tone: 'blue',
    symbol: 'casa',
  },
  '/noticias': {
    title: 'Noticias de salud mental en Uruguay',
    description: 'Hechos sobre salud mental en Uruguay, con enlaces a todas las fuentes.',
    headline: 'Noticias de salud mental, con todas sus fuentes',
    tone: 'blue',
    symbol: 'persona',
  },
  '/tratamientos': {
    title: 'Tratamientos de salud mental aprobados en Uruguay',
    description:
      'Qué tratamientos de salud mental se autorizan en Uruguay, cuáles tienen que cubrir los prestadores y quién los puede indicar, con la norma oficial.',
    headline: 'Tratamientos: qué se autoriza, qué se cubre y quién lo indica',
    tone: 'blue',
    symbol: 'ley',
  },
  '/tratamientos/medicamentos': {
    title: 'Medicamentos psiquiátricos en Uruguay: lista y estado',
    description:
      'Qué medicamentos de salud mental figuran en la lista del MSP, cuáles están en el formulario, quién los puede indicar y cuáles se usaban más.',
    headline: 'Medicamentos para la salud mental: cuáles hay y cuáles se usan más',
    tone: 'blue',
    symbol: 'ley',
  },
  '/seguimiento': {
    title: 'Compromisos y plazos en salud mental en Uruguay',
    description: 'Lo que se prometió sobre salud mental en Uruguay: quién, qué, para cuándo y qué lo prueba.',
    headline: 'Lo que se prometió en salud mental: quién, qué y para cuándo',
    tone: 'red',
    symbol: 'reloj',
  },
  '/ayuda': {
    title: 'Líneas de ayuda y apoyo emocional en Uruguay',
    description: `Líneas de ayuda en Uruguay, cómo atenderte en salud mental con tu prestador y cómo reclamar. Si necesitás hablar ahora: ${NATIONAL_LINE.number}.`,
    headline: 'Líneas de ayuda y cómo atenderte en Uruguay',
    tone: 'yellow',
    symbol: 'sol',
    sensitive: true,
  },
  '/que-hacer': {
    title: 'Crisis de salud mental: qué hacer, paso a paso',
    description:
      'Qué hacer ante una crisis de enojo, ideas de morir, consumo o un trastorno mental, si te pasa a vos o a alguien cercano. Cada paso dice por qué y con qué fuente.',
    headline: 'Qué hacer en una crisis, si te pasa a vos o a alguien cercano',
    tone: 'blue',
    symbol: 'persona',
    sensitive: true,
  },
  '/adicciones': {
    title: 'Adicciones en Uruguay: ayuda, teléfonos y grupos',
    description:
      'Alcohol, drogas, apuestas, videojuegos y pantallas: por dónde empezar en Uruguay, a qué teléfono llamar, quién atiende y qué grupos hay.',
    headline: 'Adicciones: dónde pedir ayuda en Uruguay',
    tone: 'blue',
    symbol: 'persona',
    sensitive: true,
  },
  '/trastornos': {
    title: 'Trastornos mentales: ayuda y grupos en Uruguay',
    description:
      'Ansiedad, depresión, trastorno bipolar, psicosis, TDAH, autismo, duelo y más: por dónde empezar en Uruguay, dónde atenderse y qué grupos hay.',
    headline: 'Trastornos y momentos difíciles: por dónde empezar',
    tone: 'blue',
    symbol: 'persona',
    sensitive: true,
  },
  '/temas': {
    title: 'Temas de salud mental explicados, con fuentes',
    description:
      'Respuestas a lo que más se busca en Uruguay sobre salud mental: a quién consultar, qué hacer, qué te corresponde y qué dicen las cifras oficiales.',
    headline: 'Salud mental: respuestas claras a lo que más se busca',
    tone: 'blue',
    symbol: 'libro',
  },
  '/indice': {
    title: 'Temas de salud mental de la A a la Z en Uruguay',
    description:
      'Todos los temas de salud mental de Trama en una lista: trastornos, adicciones, derechos, trámites y beneficios en Uruguay, por orden alfabético.',
    headline: 'Todos los temas, de la A a la Z',
    tone: 'blue',
    symbol: 'libro',
  },
  '/beneficios': {
    title: 'Beneficios por salud mental en Uruguay',
    description:
      'Boletos, subsidio por enfermedad, pensión por invalidez, trabajo, cuidados y estudio: quién los puede pedir, con qué papeles y dónde.',
    headline: 'Beneficios y ayudas por salud mental: quién, cómo y dónde',
    tone: 'blue',
    symbol: 'ley',
  },
  '/beneficios/con-tu-psiquiatra': {
    title: 'Pensión o subsidio: cómo empezar con tu psiquiatra',
    description:
      'Qué pedirle a tu psiquiatra para la licencia médica, la pensión por invalidez o la jubilación por incapacidad, cómo es el examen y cómo apelar.',
    headline: 'Cómo empezar un trámite con tu psiquiatra',
    tone: 'blue',
    symbol: 'carta',
  },
  '/psiquiatras': {
    title: 'Psiquiatras en Uruguay',
    description:
      'Psiquiatras con título registrado en el MSP: dónde trabajan, en qué horarios y cuánto cuesta la consulta cuando es público.',
    headline: 'Psiquiatras en Uruguay: dónde atienden y cuánto cuesta',
    tone: 'blue',
    symbol: 'persona',
  },
  '/servicios': {
    title: 'Servicios de salud mental y rehabilitación en Uruguay',
    description:
      'Centros de rehabilitación, clínicas, atención pública, psicoterapia, grupos y webs de salud mental en Uruguay: cómo se entra, cuánto cuesta y dónde queda.',
    headline: 'Servicios de salud mental y rehabilitación en Uruguay',
    tone: 'blue',
    symbol: 'casa',
  },
  '/rehabilitacion': {
    title: 'Centros de rehabilitación psicosocial: costo y cómo entrar',
    description:
      'Centros de rehabilitación en salud mental de Uruguay: centros diurnos, casas de medio camino y viviendas con apoyo, cuánto cuestan y cómo entrar gratis.',
    headline: 'Rehabilitación psicosocial: qué centros hay, cuánto cuestan y cómo entrar gratis',
    tone: 'blue',
    symbol: 'casa',
  },
  '/trabajar-con-un-trastorno': {
    title: 'Trabajo para personas con un trastorno mental en Uruguay',
    description:
      'Dónde buscar empleo en Uruguay con un trastorno psiquiátrico: portales, cupos del Estado, programas que acompañan y qué pasa con la pensión.',
    headline: 'Trabajar con un trastorno mental: portales, cupos y quién te acompaña',
    tone: 'blue',
    symbol: 'persona',
  },
  '/internacion': {
    title: 'Internación psiquiátrica en Uruguay: clínicas y hospitales',
    description:
      'Clínicas y hospitales con internación psiquiátrica en Uruguay: fotos, opiniones, qué mutualistas tienen convenio, cómo se entra y un puntaje a la vista.',
    headline: 'Internación psiquiátrica: qué centros hay y quién interna en cada uno',
    tone: 'blue',
    symbol: 'casa',
    sensitive: true,
  },
  '/guia': {
    title: 'Derechos y trámites en salud mental en Uruguay',
    description:
      'Qué dice la ley sobre internación, consentimiento, historia clínica, licencias, pensiones y recetas, para la persona, la familia y los profesionales.',
    headline: 'Salud mental: qué derechos hay y cómo se hace cada trámite',
    tone: 'blue',
    symbol: 'ley',
  },
  '/ley-de-salud-mental': {
    title: 'Ley de Salud Mental de Uruguay (19.529), en claro',
    description:
      'Qué dice la Ley 19.529 de Salud Mental: derechos, internación voluntaria e involuntaria, qué es un hospital monovalente, cuándo cierran y quién controla.',
    headline: 'Ley de Salud Mental: qué dice, en palabras simples',
    tone: 'blue',
    symbol: 'ley',
  },
  '/consulta': {
    title: 'Qué decir y preguntar en la consulta con el psiquiatra',
    description:
      'Qué esperar de la consulta con el psiquiatra, qué contarle, qué preguntarle sobre el diagnóstico, un estudio o el tratamiento, y qué hacer después.',
    headline: 'Tu consulta con el psiquiatra: qué contar y qué preguntar',
    tone: 'blue',
    symbol: 'persona',
  },
  '/familias': {
    title: 'Guía para familiares de personas con trastornos mentales',
    description:
      'Cómo acompañar a un familiar con un trastorno mental, qué hablar con su psiquiatra, qué te pueden contar según la ley uruguaya y cómo cuidarte.',
    headline: 'Guía para familiares: cómo acompañar y hablar con el psiquiatra',
    tone: 'blue',
    symbol: 'casa',
  },
  '/apps': {
    title: 'Apps de salud mental: para qué sirven y qué las respalda',
    description:
      'Apps para ansiedad, bipolaridad, TOC, insomnio y más que se pueden instalar en Uruguay: qué dicen los estudios, cuánto cuestan y qué hacen con tus datos.',
    headline: 'Apps de salud mental: qué dicen los estudios de cada una',
    tone: 'blue',
    symbol: 'libro',
  },
  '/recursos': {
    title: 'Webs y recursos de salud mental: oficiales y confiables',
    description:
      'Directorio de webs de salud mental: páginas oficiales de Uruguay, observatorios, medios y fuentes confiables en español y en inglés. Quién hace cada una.',
    headline: 'Webs de salud mental: las oficiales de Uruguay y otras confiables',
    tone: 'blue',
    symbol: 'libro',
  },
  '/psiquiatras/mapa': {
    title: 'Mapa de psiquiatras en Uruguay por departamento',
    description:
      'Cuántos psiquiatras hay en Uruguay cada 100.000 habitantes, cómo se reparten entre Montevideo y el interior, y qué no se publica sobre la espera.',
    headline: 'Psiquiatras en Uruguay: cuántos hay y cómo se reparten',
    tone: 'black',
    symbol: 'persona',
  },
  '/datos/inversion': {
    title: 'Presupuesto de salud mental en Uruguay y compras',
    description:
      'Cuánto asigna la Ley de Presupuesto a la salud mental en Uruguay, qué medicamentos psiquiátricos compra el Estado y a qué precio, con cada fuente.',
    headline: 'Cuánto destina el Estado a la salud mental y qué medicamentos compra',
    tone: 'black',
    symbol: 'barras',
  },
  '/datos': {
    title: `Suicidio en Uruguay: tasa y muertes por año, ${first}-${last}`,
    description: `Muertes por suicidio en Uruguay de ${first} a ${last}, por sexo y edad, e intentos registrados. Con la fuente oficial y cómo leer cada cifra.`,
    headline: `Suicidio en Uruguay: datos oficiales de ${first} a ${last} y cómo leerlos`,
    tone: 'black',
    symbol: 'escalera',
    sensitive: true,
  },
  '/investigacion': {
    title: 'Investigación en salud mental en Uruguay',
    description: 'Tesis, artículos e informes sobre salud mental en Uruguay, por tema, edad y método, con enlace a cada trabajo.',
    headline: 'Qué se investigó sobre salud mental en Uruguay',
    tone: 'black',
    symbol: 'libro',
  },
  '/investigacion/que-falta': {
    title: 'Qué falta investigar en salud mental en Uruguay',
    description:
      'Los huecos de la investigación y de los datos oficiales en salud mental en Uruguay: qué se sabe, qué falta y qué estudio lo respondería.',
    headline: 'Qué falta saber sobre salud mental en Uruguay',
    tone: 'black',
    symbol: 'escalera',
    sensitive: true,
  },
  '/investigacion/que-se-sabe': {
    title: 'Qué se sabe de salud mental en Uruguay',
    description:
      'Qué dicen juntos los estudios de salud mental hechos en Uruguay: qué se repite, qué no coincide y qué conclusión sale al leerlos a la vez.',
    headline: 'Qué dicen juntas las investigaciones de Uruguay',
    tone: 'black',
    symbol: 'libro',
    sensitive: true,
  },
  '/investigacion/en-la-practica': {
    title: 'Qué hacer con lo investigado en salud mental',
    description:
      'Acciones concretas que salen de leer juntos los trabajos de salud mental hechos en Uruguay, para la casa, la enseñanza, el trabajo y los servicios.',
    headline: 'Qué se puede hacer con lo que se investigó en Uruguay',
    tone: 'black',
    symbol: 'llave',
    sensitive: true,
  },
  '/investigacion/conclusiones': {
    title: 'Hipótesis y temas de tesis en salud mental de Uruguay',
    description:
      'Qué aparece al cruzar estudios y cifras oficiales de salud mental en Uruguay que estaban por separado, y qué tesis podría salir de cada hallazgo.',
    headline: 'Lo que aparece al cruzar los datos de salud mental en Uruguay',
    tone: 'black',
    symbol: 'escalera',
    sensitive: true,
  },
  '/investigacion/cruces': {
    title: 'Dónde se investiga y dónde hace falta',
    description:
      'Las muertes por suicidio por edad y departamento frente a los trabajos que estudian cada grupo y lugar de Uruguay. Con las fuentes oficiales.',
    headline: 'Dónde se investiga y dónde hace falta',
    tone: 'black',
    symbol: 'escalera',
    sensitive: true,
  },
  '/investigacion/ia': {
    title: 'IA y realidad aumentada en salud mental: qué sirve',
    description:
      'Qué puede y qué no puede hacer la inteligencia artificial en salud mental: cámaras, realidad aumentada, chatbots y avisos de riesgo, con sus pruebas.',
    headline: 'Inteligencia artificial en salud mental: qué se probó y qué no',
    tone: 'black',
    symbol: 'escalera',
    sensitive: true,
  },
  '/investigacion/ia/usos': {
    title: 'Usos de la IA en salud mental, con sus pruebas',
    description:
      'Quince usos de la IA y la realidad aumentada en salud mental. Cada uno con qué encontró, cómo se probó, qué no se sabe y qué hacer.',
    headline: 'Para qué se usa la IA en salud mental y cómo se probó',
    tone: 'black',
    symbol: 'libro',
    sensitive: true,
  },
  '/investigacion/ia/antes-de-usar': {
    title: 'Qué preguntar antes de usar IA con pacientes',
    description:
      'Diez preguntas para elegir una herramienta de IA en salud mental, qué respuesta es buena y qué piden las normas de Uruguay.',
    headline: 'Diez preguntas antes de usar una IA con pacientes',
    tone: 'black',
    symbol: 'ley',
    sensitive: true,
  },
  '/investigacion/ia/resultado-positivo': {
    title: 'Calculadora: qué significa un resultado positivo',
    description:
      'Calculá cuántos avisos de una prueba son correctos según cuántas personas tienen el problema. Con ejemplos de pruebas de autismo y depresión.',
    headline: 'Qué significa que una prueba dé positivo',
    tone: 'black',
    symbol: 'escalera',
  },
  '/investigacion/ia/mapa': {
    title: 'Mapa de estudios de IA que mira en salud mental',
    description: `Qué se publicó en el mundo sobre programas que miran a la persona y realidad aumentada en salud mental: cuánto, cómo se probó y cuánto se retiró.`,
    headline: 'Lo que se publicó sobre IA que mira y realidad aumentada',
    tone: 'black',
    symbol: 'escalera',
  },
  '/investigacion/ia/conclusiones': {
    title: 'IA en salud mental: lo que aparece al cruzar estudios',
    description:
      'Ocho hipótesis que salen de leer juntos los estudios de IA en salud mental, qué estaba publicado, por qué pueden estar mal y qué tesis las probaría.',
    headline: 'Ocho hipótesis sobre la IA en salud mental',
    tone: 'black',
    symbol: 'escalera',
    sensitive: true,
  },
  '/investigacion/ia/tesis': {
    title: 'Tesis sobre IA y salud mental en Uruguay: cómo hacerla',
    description:
      'Seis ideas de tesis sobre inteligencia artificial y salud mental, los pasos para hacerla en Uruguay y una bibliografía comentada para Zotero.',
    headline: 'Cómo hacer una tesis sobre IA y salud mental en Uruguay',
    tone: 'black',
    symbol: 'libro',
    sensitive: true,
  },
  '/investigacion/ia/estudios': {
    title: 'Buscador de estudios de IA en salud mental',
    description:
      'Estudios del mundo sobre IA que mira a la persona y realidad aumentada en salud mental, por condición, tipo y forma de prueba.',
    headline: 'Estudios sobre IA que mira y realidad aumentada',
    tone: 'black',
    symbol: 'libro',
  },
  '/investigacion/ia/esquizofrenia': {
    title: 'Detectar esquizofrenia con cámaras, voz e IA: qué hay',
    description:
      'Estudios sobre detección de esquizofrenia con cámaras, voz e inteligencia artificial, ideas de tesis, bases de datos, cómo grabar y bibliografía.',
    headline: 'Esquizofrenia, cámaras e inteligencia artificial: guía para una tesis',
    tone: 'black',
    symbol: 'libro',
    sensitive: true,
  },
  '/investigacion/ia/esquizofrenia/estudios': {
    title: 'Estudios de IA para detectar esquizofrenia en video y voz',
    description:
      'Catálogo de estudios sobre esquizofrenia e inteligencia artificial: cara, mirada, movimiento, voz y lenguaje. Con CSV, BibTeX y RIS.',
    headline: 'Estudios sobre esquizofrenia, cámaras, voz e inteligencia artificial',
    tone: 'black',
    symbol: 'libro',
  },
  '/investigacion/trabajos': {
    title: 'Tesis y artículos de salud mental en Uruguay',
    description: 'Buscador de tesis, artículos e informes sobre salud mental en Uruguay por tema, edad, grupo, método y departamento.',
    headline: 'Tesis y artículos sobre salud mental en Uruguay',
    tone: 'black',
    symbol: 'libro',
  },
  '/profesionales': {
    title: 'Llamados, cursos y normativa de salud mental',
    description: 'Normativa, investigación, llamados y cursos de salud mental en Uruguay, con enlace al documento.',
    headline: 'Para profesionales: normativa, investigación, llamados y cursos',
    tone: 'blue',
    symbol: 'libro',
  },
  '/profesionales/aportar': {
    title: 'Aportar a Trama como profesional de salud mental',
    description:
      'Si trabajás en salud mental en Uruguay, mandanos una corrección, un servicio que falta, una tesis, un artículo o un curso. Por formulario o por correo.',
    headline: 'Si trabajás en salud mental, aportá lo que sabés',
    tone: 'blue',
    symbol: 'carta',
  },
  '/profesionales/novedades': {
    title: 'Tratamientos nuevos en salud mental: novedades',
    description:
      'Medicamentos, equipos, apps con receta y normas nuevas en salud mental, en Uruguay, Estados Unidos y Europa. Con fecha, límites y la fuente oficial.',
    headline: 'Tratamientos nuevos: qué se aprobó y cómo está en Uruguay',
    tone: 'blue',
    symbol: 'faro',
  },
  '/profesionales/revisar': {
    title: 'Revisar una página de Trama',
    description:
      'Buscamos profesionales de la salud que lean una página sobre salud mental y nos digan qué está mal o puede hacer daño. Es voluntario.',
    headline: 'Si trabajás en salud, ayudanos a revisar una página',
    tone: 'blue',
    symbol: 'libro',
  },
  '/profesionales/salud-mental': {
    title: 'Burnout y salud mental del personal de salud en Uruguay',
    description:
      'Qué dicen los estudios sobre desgaste laboral, ansiedad, depresión y narcisismo entre quienes trabajan en salud, con la fuente de cada cifra y sus límites.',
    headline: 'La salud mental de quienes trabajan en salud: qué se midió y qué no',
    tone: 'black',
    symbol: 'persona',
    sensitive: true,
  },
  '/trabajo': {
    title: 'Trabajo en salud mental: llamados en Uruguay',
    description:
      'Llamados, concursos y suplencias para psiquiatras, psicólogos y otras profesiones de la salud mental en Uruguay, con aviso gratis por correo.',
    headline: 'Trabajo en salud mental en Uruguay, con aviso por correo',
    tone: 'blue',
    symbol: 'persona',
  },
  '/trabajo/publicar': {
    title: 'Publicar una oferta de trabajo en salud mental',
    description:
      'Si tu institución busca psiquiatras, psicólogos u otros profesionales de la salud mental en Uruguay, mandanos la oferta. Es gratis.',
    headline: '¿Buscás a alguien para trabajar en salud mental? Publicalo gratis',
    tone: 'blue',
    symbol: 'carta',
  },
  '/boletin': {
    title: 'Boletín semanal de salud mental en Uruguay',
    description: 'Lo importante de la semana sobre salud mental en Uruguay, los viernes, en dos ediciones.',
    headline: 'Lo importante de la semana, los viernes',
    tone: 'blue',
    symbol: 'carta',
  },
  '/como-trabajamos': {
    title: 'Cómo trabajamos',
    description: 'De dónde salen las notas de Trama, qué hace la inteligencia artificial, qué controles hay y quién responde.',
    headline: 'Cómo trabajamos: fuentes, controles y quién responde',
    tone: 'blue',
    symbol: 'libro',
  },
  '/correcciones': {
    title: 'Correcciones',
    description:
      'Los errores que publicamos sobre salud mental en Uruguay: qué decía mal cada página, qué es lo correcto y qué día lo arreglamos.',
    headline: 'Correcciones: lo que estaba mal y arreglamos',
    tone: 'blue',
    symbol: 'carta',
  },
  '/buscar': {
    title: 'Buscar en Trama: ayuda, trámites y servicios',
    description: 'Un solo buscador para temas de salud mental, servicios, beneficios, psiquiatras, derechos, apps y noticias de Uruguay.',
    headline: 'Buscá ayuda, trámites, servicios y noticias en un solo lugar',
    tone: 'blue',
    symbol: 'libro',
  },
  '/asistente': {
    title: 'Preguntale a la IA de Trama sobre salud mental',
    description:
      'Preguntá por servicios, trámites, derechos y beneficios de salud mental en Uruguay. Contesta con lo que publica el sitio y enlaza cada página.',
    headline: 'Preguntá por servicios, trámites y derechos',
    tone: 'blue',
    symbol: 'persona',
    sensitive: true,
  },
  '/desarrolladores': {
    title: 'API y MCP de salud mental en Uruguay',
    description:
      'Conectá Claude, ChatGPT o tu programa a los datos de Trama: servicios, beneficios, derechos, psiquiatras, investigación y noticias. Gratis y sin clave.',
    headline: 'Conectá Trama a tu IA o a tu programa',
    tone: 'blue',
    symbol: 'libro',
  },
  '/contacto': {
    title: 'Contacto',
    description: 'Avisar un error, mandar una novedad o hacer una consulta sobre el sitio.',
    headline: 'Avisar un error o mandar una novedad',
    tone: 'blue',
    symbol: 'carta',
  },
  '/privacidad': {
    title: 'Privacidad',
    description: 'Qué guarda Trama y qué no: sin publicidad, y sin medir a nadie que no haya aceptado.',
    headline: 'Privacidad: no medimos a nadie sin su permiso',
    tone: 'blue',
    symbol: 'casa',
  },
  '/accesibilidad': {
    title: 'Accesibilidad y herramientas para leer mejor',
    description:
      'Escuchá las páginas, cambiá letra y colores, y conocé herramientas gratis para leer, ver y oír mejor. Qué hace Trama para ser accesible y qué falta.',
    headline: 'Un sitio que le sirva a cualquier persona',
    tone: 'blue',
    symbol: 'persona',
  },
} as const satisfies Record<string, PageInfo>;

export type PagePath = keyof typeof PAGES;
export const pageInfo = (path: string): PageInfo | undefined => (Object.hasOwn(PAGES, path) ? PAGES[path as PagePath] : undefined);
