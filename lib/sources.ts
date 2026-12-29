import { addDays, today } from './dates';

/**
 * Every place the site reads. `official` sources speak for themselves; a `lead` never starts or proves a
 * story on its own (it only adds a link once another source confirms the fact); `all` sources write only
 * about the subject, or their reader already searched for it, so their items skip the word filter.
 */
export interface SourceConfig {
  id: string;
  name: string;
  reader: 'rss' | 'gub' | 'wordpress' | 'asse' | 'pubmed' | 'instagram' | 'parliament' | 'norms' | 'answers' | 'observatorio' | 'push';
  url: string;
  home: string;
  official?: boolean;
  lead?: boolean;
  all?: boolean;
  /** Its titles say little ("Modificación del Formulario") and it brings few items: the model reads the text of every one, without the word filter. */
  byText?: boolean;
  /** Language of its texts when it is not Spanish, so screen readers say titles and quotes right. */
  lang?: string;
  /** Minutes between reads (30 unless said). */
  every?: number;
  /** How many days back its items still count (14 unless said). */
  days?: number;
  /** What the writer and the reader must know about its texts. */
  caveat?: string;
}

/** The first day whose items still count. */
export const oldestDay = (source: SourceConfig, day = today()) => addDays(day, -(source.days ?? 14));

const gub = (id: string, name: string, path: string, rest: Partial<SourceConfig> = {}): SourceConfig => ({
  id,
  name,
  reader: 'gub',
  url: `https://www.gub.uy/${path}`,
  home: `https://www.gub.uy/${path}`,
  official: true,
  ...rest,
});
const rss = (id: string, name: string, url: string, home: string, rest: Partial<SourceConfig> = {}): SourceConfig => ({
  id,
  name,
  reader: 'rss',
  url,
  home,
  ...rest,
});
const instagram = (id: string, name: string, account: string, all = false): SourceConfig => ({
  id,
  name: `${name} (Instagram)`,
  reader: 'instagram',
  url: account,
  home: `https://www.instagram.com/${account}/`,
  official: true,
  every: 360,
  all,
});

export const SOURCES: SourceConfig[] = [
  gub('msp', 'Ministerio de Salud Pública', 'ministerio-salud-publica/comunicacion/noticias'),
  gub('msp-publicaciones', 'MSP, publicaciones', 'ministerio-salud-publica/comunicacion/publicaciones', { every: 120 }),
  gub('msp-normativa', 'MSP, normativa', 'ministerio-salud-publica/institucional/normativa', {
    reader: 'norms',
    byText: true,
    every: 180,
    // A norm is in force long after its day, and the first read brings the year behind.
    days: 365,
  }),
  gub(
    'msp-respuestas',
    'MSP, respuestas a pedidos de información',
    'ministerio-salud-publica/institucional/informacion-gestion/informes-sobre-solicitudes-acceso-informacion-publica',
    {
      reader: 'answers',
      byText: true,
      // About one a day. This is where the ministry tells which medicines it registered, and a title may give only a new name.
      every: 180,
      days: 365,
      caveat:
        'Respuesta a un pedido de acceso a la información. Vale a la fecha del informe, que puede ser meses anterior a la de su publicación. El número del título es el del pedido, no el de una ordenanza.',
    },
  ),
  gub('presidencia', 'Presidencia', 'presidencia/comunicacion/noticias'),
  gub('inddhh', 'Institución Nacional de Derechos Humanos', 'institucion-nacional-derechos-humanos-uruguay/comunicacion/noticias', {
    every: 120,
  }),
  { id: 'asse', name: 'ASSE', reader: 'asse', url: 'https://www.asse.com.uy/home', home: 'https://www.asse.com.uy/home', official: true },
  {
    id: 'parlamento',
    name: 'Parlamento',
    reader: 'parliament',
    url: 'https://conlatuya.checkleaked.cc/api/parlamento',
    home: 'https://conlatuya.checkleaked.cc/parlamento',
    official: true,
    all: true,
    every: 180,
    // YouTube can take weeks to subtitle a long session.
    days: 45,
    caveat: 'Subtitulado automático del video oficial: puede oír mal nombres y cifras.',
  },
  {
    id: 'smu',
    name: 'Sindicato Médico del Uruguay',
    reader: 'wordpress',
    url: 'https://www.smu.org.uy/wp-json/wp/v2/posts?per_page=20',
    home: 'https://www.smu.org.uy/',
    official: true,
  },
  {
    id: 'medios-publicos',
    name: 'Medios Públicos',
    reader: 'wordpress',
    url: 'https://mediospublicos.uy/wp-json/wp/v2/posts?per_page=20&search=salud+mental',
    home: 'https://mediospublicos.uy/',
  },
  rss('ladiaria', 'la diaria', 'https://ladiaria.com.uy/feeds/articulos/', 'https://ladiaria.com.uy/salud/'),
  rss('busqueda', 'Búsqueda', 'https://www.busqueda.com.uy/rss/pages/home.xml', 'https://www.busqueda.com.uy/'),
  rss('elobservador', 'El Observador', 'https://www.elobservador.com.uy/rss/pages/home.xml', 'https://www.elobservador.com.uy/'),
  rss('montevideo', 'Montevideo Portal', 'https://www.montevideo.com.uy/anxml.aspx?58', 'https://www.montevideo.com.uy/'),
  rss('subrayado', 'Subrayado', 'https://www.subrayado.com.uy/rss/pages/home.xml', 'https://www.subrayado.com.uy/'),
  rss('telenoche', 'Telenoche', 'https://www.telenoche.com.uy/rss/pages/home.xml', 'https://www.telenoche.com.uy/'),
  rss('carasycaretas', 'Caras y Caretas', 'https://www.carasycaretas.com.uy/rss/pages/home.xml', 'https://www.carasycaretas.com.uy/'),
  // A subscription newspaper that turns bots away: titles and links arrive through /api/pistas, and never carry a story.
  { id: 'elpais', name: 'El País', reader: 'push', url: '', home: 'https://www.elpais.com.uy/', lead: true },
  {
    id: 'observatorio-salud',
    name: 'Observatorio del Sistema de Salud',
    reader: 'observatorio',
    url: 'https://observatoriosalud.org.uy/buscar?q=salud+mental',
    home: 'https://observatoriosalud.org.uy/',
    // Its robots.txt says `use=reference` (link, not summarize). The owner chose on 2026-12-25 to summarize it, always naming it.
    // The search reads whole texts, and a title may not name the subject.
    byText: true,
    every: 180,
    caveat: 'Sus editoriales y análisis son la posición del Observatorio. Sus noticias suelen resumir lo que informaron otros medios.',
  },
  {
    id: 'pubmed',
    name: 'PubMed',
    reader: 'pubmed',
    url: 'https://eutils.ncbi.nlm.nih.gov/entrez/eutils/',
    home: 'https://pubmed.ncbi.nlm.nih.gov/',
    lang: 'en',
    official: true,
    all: true,
    every: 720,
    days: 60,
  },
  instagram('ig-spu', 'Sociedad de Psiquiatría del Uruguay', 'socpsiquy', true),
  instagram('ig-psicologos', 'Coordinadora de Psicólogos del Uruguay', 'cpuuruguay', true),
  instagram('ig-msp', 'Ministerio de Salud Pública', 'mspuruguay'),
  instagram('ig-asse', 'ASSE', 'assecomunica'),
];

/** Where the offers of /trabajo come from (pipeline/jobs.ts). They are not news: no story is written from them. */
export interface JobSource {
  id: string;
  name: string;
  reader: 'impo' | 'calls' | 'fmed' | 'inau' | 'wordpress' | 'portal';
  url: string;
  home: string;
  /** Its list keeps what already closed: an offer whose last day nobody can read is not shown. */
  keepsOld?: boolean;
  /** Its text ends here: what follows are other offers and the notices of the portal. */
  endsAt?: string;
}
/** The portals are read through the owner's own API (owner, 2026-12-29), where each one has this name. */
const portal = (site: string, name: string, home: string, more: Partial<JobSource> = {}): JobSource => ({
  id: `empleo-${site}`,
  name,
  reader: 'portal',
  url: `https://empleos.checkleaked.cc/jobs/${site}`,
  home,
  ...more,
});
const calls = (id: string, name: string, office: string): JobSource => {
  const url = `https://www.gub.uy/${office}/comunicacion/convocatorias`;
  return { id, name, reader: 'calls', url, home: url };
};
export const JOB_SOURCES: JobSource[] = [
  {
    id: 'empleo-impo',
    name: 'IMPO, concursos del Diario Oficial',
    reader: 'impo',
    url: 'https://www.impo.com.uy/concursos',
    home: 'https://www.impo.com.uy/concursos',
  },
  {
    id: 'empleo-smu',
    name: 'Sindicato Médico del Uruguay, llamados',
    reader: 'wordpress',
    url: 'https://www.smu.org.uy/wp-json/wp/v2/posts?per_page=20&categories=960',
    home: 'https://www.smu.org.uy/',
  },
  {
    id: 'empleo-fmed',
    name: 'Facultad de Medicina, llamados',
    reader: 'fmed',
    url: 'https://www.fmed.edu.uy/gestion/concursos/llamados',
    home: 'https://www.fmed.edu.uy/gestion/concursos/llamados',
  },
  {
    id: 'empleo-inau',
    name: 'INAU, llamados',
    reader: 'inau',
    url: 'https://www.inau.gub.uy/llamados',
    home: 'https://www.inau.gub.uy/llamados',
    keepsOld: true,
  },
  calls('empleo-msp', 'Ministerio de Salud Pública, convocatorias', 'ministerio-salud-publica'),
  calls('empleo-mides', 'Ministerio de Desarrollo Social, convocatorias', 'ministerio-desarrollo-social'),
  calls('empleo-jnd', 'Junta Nacional de Drogas, convocatorias', 'junta-nacional-drogas'),
  calls('empleo-interior', 'Ministerio del Interior, convocatorias', 'ministerio-interior'),
  calls('empleo-inddhh', 'Institución Nacional de Derechos Humanos, convocatorias', 'institucion-nacional-derechos-humanos-uruguay'),
  calls('empleo-cuidados', 'Sistema de Cuidados, convocatorias', 'sistema-cuidados'),
  calls('empleo-fiscalia', 'Fiscalía General de la Nación, convocatorias', 'fiscalia-general-nacion'),
  portal('uruguay_concursa', 'Uruguay Concursa', 'https://www.uruguayconcursa.gub.uy/', { keepsOld: true }),
  portal('computrabajo', 'Computrabajo', 'https://uy.computrabajo.com/', { endsAt: 'Aptitudes asociadas a esta oferta' }),
  portal('buscojobs', 'BuscoJobs', 'https://www.buscojobs.com.uy/'),
  portal('gallito', 'Gallito', 'https://trabajo.gallito.com.uy/'),
];
/** The ones this server can read: without the key of the API, all but the portals. */
export const readableJobSources = () => JOB_SOURCES.filter(({ reader }) => reader !== 'portal' || Boolean(process.env.JOBS_API_KEY));

const byId = new Map(SOURCES.map((source) => [source.id, source]));
const jobSources = new Map(JOB_SOURCES.map((source) => [source.id, source]));
export const sourceOf = (id: string): SourceConfig | undefined => byId.get(id);
export const jobSourceOf = (id: string) => jobSources.get(id);
export const sourceName = (id: string) => (byId.get(id) ?? jobSources.get(id))?.name ?? id;
export const isLead = (id: string) => byId.get(id)?.lead ?? false;
