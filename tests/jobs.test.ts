import { beforeEach, describe, expect, test, vi } from 'vitest';
import { addDays, today } from '@/lib/dates';
import { all, get, run } from '@/lib/db';
import {
  alertCount,
  alertOf,
  askForAlert,
  confirmAlert,
  deleteAlert,
  dueAlerts,
  forgetUnconfirmedAlerts,
  wantsFrom,
} from '@/lib/job-alerts';
import {
  closingOf,
  forgetContacts,
  heldNotices,
  hideJob,
  isOpen,
  jobBySlug,
  jobById,
  jobPath,
  jobsToLookAt,
  keepJob,
  openJobs,
  placeOf,
  publishJob,
  waitingJobs,
  type Offer,
} from '@/lib/jobs';
import { SITE } from '@/lib/site';
import { JOB_SOURCES } from '@/lib/sources';
import { jobData } from '@/lib/structured';
import {
  isOfTheField,
  isWritten,
  jobs,
  pageText,
  parseCalls,
  parseFmed,
  parseImpo,
  parseInau,
  NAMELESS,
  parsePortal,
  portalText,
  problemsOf,
  settle,
  type PortalJob,
  type Summary,
} from '@/pipeline/jobs';

const state = vi.hoisted(() => ({
  reviewer: true,
  fail: '',
  mails: [] as { to: string; subject: string; html: string; text: string; headers?: Record<string, string> }[],
}));
vi.mock('@/lib/session', () => ({ isReviewer: async () => state.reviewer, closedCookie: '', sessionCookie: () => '' }));
vi.mock('nodemailer', () => ({
  default: {
    createTransport: () => ({
      verify: async () => undefined,
      sendMail: async (mail: (typeof state.mails)[number]) => {
        if (mail.to === state.fail) throw Object.assign(new Error('450 rechazado'), { responseCode: 450 });
        state.mails.push(mail);
      },
    }),
  },
}));
const { sendOffers } = await import('@/pipeline/offers');
const { POST: ask } = await import('@/app/api/trabajo/avisos/route');
const { POST: confirm } = await import('@/app/api/trabajo/confirmar/route');
const { POST: leave } = await import('@/app/api/trabajo/baja/route');
const { POST: publish } = await import('@/app/api/trabajo/publicar/route');
const { POST: review } = await import('@/app/api/revision/route');

let visitor = 0;
type Fields = Record<string, string | string[]>;
const send = async (post: (request: Request) => Promise<Response>, fields: Fields, query = '') => {
  const body = new URLSearchParams(Object.entries(fields).flatMap(([name, value]) => [value].flat().map((one) => [name, one])));
  const headers = { origin: SITE.url, 'cf-connecting-ip': `v${++visitor}` };
  return (await post(new Request(`${SITE.url}/api/x${query}`, { method: 'POST', body, headers }))).headers.get('location');
};

const offer = (more: Partial<Offer> = {}): Offer => ({
  title: 'Psicóloga/o para un centro diurno en Salto',
  employer: 'Centro de prueba',
  summary: 'Atención de personas adultas, 20 horas por semana.',
  professions: ['psicologia'],
  departments: ['Salto'],
  kind: 'atencion',
  url: `https://example.org/${++visitor}`,
  apply: '',
  reference: '',
  published_on: today(),
  closes_on: addDays(today(), 20),
  ...more,
});
const open = (more: Partial<Offer> = {}) => keepJob(offer(more), 'open', { source: 'empleo-impo' });
const subscribe = (email: string, professions = ['psicologia'], kinds: string[] = [], departments: string[] = []) => {
  const token = askForAlert(email, wantsFrom(professions, kinds, departments));
  confirmAlert(token);
  return token;
};
/** Three in the afternoon in Uruguay, of the day the clock of the test says. */
const NOON = new Date(`${today()}T18:00:00.000Z`);
const later = (days: number) => new Date(NOON.getTime() + days * 86_400_000);

beforeEach(() => {
  for (const table of ['job_mails', 'job_alerts', 'jobs', 'job_notices', 'day_counts']) run(`DELETE FROM ${table}`);
  Object.assign(state, { reviewer: true, fail: '', mails: [] });
  vi.stubEnv('SMTP_URL', 'smtp://127.0.0.1:2525');
  vi.stubEnv('MAIL_FROM', 'Trama <boletin@example.org>');
  vi.spyOn(console, 'error').mockImplementation(() => undefined);
});

describe('reading the lists', () => {
  test('the official gazette: each call with who hires, its text and its own notice', () => {
    const page = `<!-- COMIENZA UN LLAMADO -->
<div class="cinstitucion row-eq-height" title="Institución u Organismo">
UDELAR - FACULTAD DE PSICOLOGÍA<br></div>
<div class="cinfo">LLAMADOS:<br>- 1 cargo Efectivo de Asistente (Esc. G, Gr. 2, 20 hs. sem.) para el
Instituto de Psicología Clínica. Cierre: 02/03/27<br></div>
<div class="cfecha">Publicado en el Diario Oficial el día 29/12/2026, ver el aviso
<a href="http://www.impo.com.uy/bases/avisos/33522-2026" >33522/026</a> completo.</div>
<!-- TERMINA UN LLAMADO --><!-- COMIENZA UN LLAMADO --><p>Sin datos</p><!-- TERMINA UN LLAMADO -->`;
    const warned = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const broken = page.replace(/href="[^"]*"/g, 'href="http://"');
    expect(parseImpo(broken + page)).toEqual(parseImpo(page));
    expect(() => parseImpo(broken)).toThrow();
    expect(parseImpo(page.replace(/\d{2}\/\d{2}\/\d{4}/g, '45/13/2026'))).toEqual([]);
    warned.mockRestore();
    const [call, ...rest] = parseImpo(page);
    expect(rest).toEqual([]);
    expect(call).toMatchObject({ url: 'https://www.impo.com.uy/bases/avisos/33522-2026', published_on: '2026-12-29', whole: true });
    expect(call!.body).toContain('UDELAR - FACULTAD DE PSICOLOGÍA\nLLAMADOS:');
    expect(isWritten('2027-03-02', call!.body)).toBe(true);
  });
  test('gub.uy: only what is in force, and a list with nothing in force was read all the same', () => {
    const call = (name: string, mark: string) =>
      `<article about="/x/${name}"><div class="Media-body"> <span class="Box-info"> ${mark} </span><h3> <a href="/x/${name}" rel="bookmark"> Llamado ${name}</a></h3><p>Salud mental</p></div></article>`;
    const read = parseCalls(call('uno', 'No Vigente') + call('dos', 'Vigente'), 'https://www.gub.uy/x', '2026-12-29');
    expect(read.listed).toBe(2);
    expect(read.notices).toEqual([
      {
        url: 'https://www.gub.uy/x/dos',
        title: 'Llamado dos',
        body: 'Llamado dos\nSalud mental',
        whole: false,
        published_on: '2026-12-29',
      },
    ]);
    expect(parseCalls(call('uno', 'No Vigente'), 'https://www.gub.uy/x')).toMatchObject({ listed: 1, notices: [] });
  });
  test('the Faculty of Medicine: the days to sign up go with the text', () => {
    const [call] = parseFmed(
      `<article about="/concursos/a"><h2><a href="/concursos/a"><span>Asistente de Psiquiatría</span></a></h2>
       <div class="field--name-field-plazo-de-inscripcion"><time datetime="2026-12-20T12:00:00Z">20</time><time datetime="2027-01-19T12:00:00Z">19</time></div></article>`,
      'https://www.fmed.edu.uy/gestion/concursos/llamados',
    );
    expect(call!.url).toBe('https://www.fmed.edu.uy/concursos/a');
    expect(call!.body).toContain('Inscripción: del 20/12/2026 al 19/01/2027');
  });
  test('INAU: neither the calls for its staff, nor those for organisations, nor those already over', () => {
    const card = (name: string, ...labels: string[]) =>
      `<article class="fila-resultado"><p class="meta">${labels.map((label) => `<span class="etiqueta">${label}</span>`).join(' ')}</p>
       <h3 class="px-llamado-titulo"><a href="/llamados/${name}">${name}</a></h3>
       <p class="px-llamado-resumen">Llamado a concurso para ${name}</p></article>`;
    const page = `<main>${card('psicologia', 'En Proceso', 'Concursos de ingreso')}${card('ascenso', 'En Proceso', 'Internos, encargaturas y ascensos')}
      ${card('centro', 'OSC · gestión de centros')}${card('viejo', 'Finalizado', 'Concursos de ingreso')}</main>`;
    const read = parseInau(page, 'https://www.inau.gub.uy/llamados');
    expect(read.listed).toBe(4);
    expect(read.notices.map(({ url }) => url)).toEqual(['https://www.inau.gub.uy/llamados/psicologia']);
    expect(read.notices[0]!.body).toBe('INAU\npsicologia\nEn Proceso\nConcursos de ingreso\nLlamado a concurso para psicologia');
  });
  test('the short lines of a page stay: the closing day is one', () => {
    const text = pageText('<header>Menú</header><main><h1>Llamado</h1><div>Fecha final: <b>19/01/2027</b></div><script>x</script></main>');
    expect(text).toBe('Llamado\nFecha final: 19/01/2027');
  });
  test('the words of the field, with their forms, and not those of another', () => {
    for (const text of [
      'Lic. en Psicología',
      'médico psiquiatra',
      'Trabajador/a Social',
      'acompañantes terapéuticos',
      'Educadora social',
      'Terapista ocupacional',
      'AUXILIAR DE ENFERMERÍA',
    ])
      expect(isOfTheField(text), text).toBe(true);
    for (const text of ['Ingeniero civil', 'Llamado a suplencias de anestesiología', 'Chofer'])
      expect(isOfTheField(text), text).toBe(false);
  });
});

describe('the portals, through the API', () => {
  const source = (id: string) => JOB_SOURCES.find((one) => one.id === id)!;
  const found = (more: Partial<PortalJob>): PortalJob => ({
    id: 'a1',
    title: 'Licenciado/a en Psicología',
    company: 'Centro de prueba',
    location: 'Salto, Salto',
    salary: null,
    contract: null,
    published_at: `${addDays(today(), -2)}T18:10:04.686Z`,
    deadline: null,
    description: null,
    url: 'https://portal.example/oferta-a1#lc=ListOffers-0',
    ...more,
  });
  /** What the API answers from now on to each search and to each offer; a number is an error with that status. */
  const api = (list: PortalJob[], one: (id: string) => PortalJob | number = () => 404, site = 'gallito', status = 200) => {
    vi.stubEnv('JOBS_API_KEY', 'de-prueba');
    // Every list is due again.
    run('UPDATE sources SET read_at = NULL');
    const asked: string[] = [];
    vi.stubGlobal('fetch', async (address: string, init: RequestInit) => {
      const url = new URL(address);
      if (url.hostname !== 'empleos.checkleaked.cc') return new Response('', { status: 503 });
      expect(new Headers(init.headers).get('x-api-key')).toBe('de-prueba');
      asked.push(url.pathname + url.search);
      if (url.pathname.endsWith('/search')) return Response.json({ jobs: url.searchParams.get('site') === site ? list : [] }, { status });
      const answer = one(url.pathname.split('/').at(-1)!);
      return typeof answer === 'number' ? new Response('{"error":"Job not found"}', { status: answer }) : Response.json(answer);
    });
    return asked;
  };

  test('only the title tells the field, and what is over or repeated stays out', () => {
    const portal = source('empleo-computrabajo');
    const list = [
      found({}),
      found({}),
      found({ id: 'a2', title: 'Operario de depósito' }),
      found({ id: 'a3', published_at: `${addDays(today(), -80)}T12:00:00Z` }),
    ];
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    expect(parsePortal(portal, [{ ...list[0]!, id: 'x', url: '' }, ...list])).toEqual(parsePortal(portal, list));
    const driver = { ...list[0]!, id: 'y', title: 'Chofer', published_at: 'ayer' };
    expect(parsePortal(portal, [driver])).toEqual([]);
    const [notice, ...rest] = parsePortal(portal, list);
    expect(rest).toEqual([]);
    expect(notice).toMatchObject({ url: 'https://portal.example/oferta-a1', ref: 'a1', whole: false, published_on: addDays(today(), -2) });
    expect(notice!.body).toBe('Licenciado/a en Psicología\nQuién contrata: Centro de prueba\nLugar: Salto, Salto');
  });
  test('a public call says its last day; that of a private advertisement is not one', () => {
    const list = [found({ deadline: '2027-01-19', published_at: '2026-12-01' })];
    expect(parsePortal(source('empleo-uruguay_concursa'), list, '2026-12-29')[0]!.body).toContain('Último día para anotarse: 19/01/2027');
    expect(parsePortal(source('empleo-uruguay_concursa'), list, '2027-01-20')).toEqual([]);
    expect(parsePortal(source('empleo-buscojobs'), list, '2026-12-29')[0]!.body).not.toContain('19/01/2027');
  });
  test('what a portal writes after the offer is not part of it', () => {
    const description = 'Se busca psicóloga.\nAptitudes asociadas a esta oferta\n## Ofertas similares\nChofer, 40 horas';
    expect(portalText(source('empleo-computrabajo'), found({ description, salary: 'A convenir' }))).toBe(
      'Sueldo: A convenir\nSe busca psicóloga.',
    );
  });
  test('the same call with more time moves the last day, also of the offer another list told first', async () => {
    const list = (days: number) => [found({ deadline: addDays(today(), days) })];
    const read = async (days: number) => {
      api(list(days), undefined, 'uruguay_concursa');
      await jobs();
      return jobById(id)!.closes_on;
    };
    const id = keepJob(offer({ closes_on: addDays(today(), 5) }), 'open', { source: 'empleo-impo' });
    await read(5);
    run("UPDATE job_notices SET state = 'used', job = ? WHERE source = 'empleo-uruguay_concursa'", id);
    expect(await read(20)).toBe(addDays(today(), 20));
    // A day before the one it has is not more time.
    expect(await read(2)).toBe(addDays(today(), 20));
  });
  test('an offer whose page fails does not stop the look at the next one', async () => {
    api([found({ id: 'falla', url: 'https://portal.example/falla' }), found({ id: 'no-esta', url: 'https://portal.example/no-esta' })]);
    await jobs();
    const [bad, gone] = ['falla', 'no-esta'].map((ref) =>
      keepJob(offer({ title: ref, url: `https://portal.example/${ref}`, closes_on: null }), 'open', { source: 'empleo-gallito' }),
    );
    api([], (id) => (id === 'falla' ? 502 : 404));
    await jobs();
    const missing = (id: number) => get<{ missing_since: string | null }>('SELECT missing_since FROM jobs WHERE id = ?', id)!.missing_since;
    expect([missing(bad!), missing(gone!)]).toEqual([null, today()]);
  });
  test('a portal that does not answer is left after three searches', async () => {
    const asked = api([], undefined, 'gallito', 503);
    await jobs();
    expect(asked.filter((url) => url.includes('site=gallito'))).toHaveLength(3);
  });
  test('only what is open is asked for', async () => {
    const searches = api([]);
    await jobs();
    const asked = searches.filter((url) => url.includes('/search'));
    expect(asked.length).toBeGreaterThan(0);
    expect(asked.every((url) => url.includes('open=1'))).toBe(true);
  });
  test('without the key they are not asked', async () => {
    const asked = api([]);
    vi.stubEnv('JOBS_API_KEY', '');
    await jobs();
    expect(asked).toEqual([]);
  });
  test('an offer they took down leaves the list the day after, and comes back when it does', async () => {
    api([found({})]);
    await jobs();
    const { url } = get<{ url: string }>("SELECT url FROM job_notices WHERE source = 'empleo-gallito' AND ref = 'a1'")!;
    const id = keepJob(offer({ url, closes_on: null }), 'open', { source: 'empleo-gallito' });
    const seen = (day = today()) => openJobs({}, day).some((job) => job.id === id);
    const tomorrow = addDays(today(), 1);
    // It fails: that is not an answer.
    api([], () => 502);
    await jobs();
    expect(seen(tomorrow)).toBe(true);
    api([]);
    await jobs();
    expect(seen()).toBe(true);
    expect(seen(tomorrow)).toBe(false);
    expect(jobBySlug(jobById(id)!.slug)).toBeDefined();
    api([], () => found({}));
    await jobs();
    expect(seen(tomorrow)).toBe(true);
  });
});

describe('checking what the model wrote', () => {
  const notice = {
    title: 'Llamado',
    body: 'Hospital de prueba\nSe llama a 2 psicólogas o psicólogos para Salto, 20 horas semanales. Cierre: 19/01/27. Tel. 4733 1234',
    published_on: '2026-12-29',
  };
  const good: Summary = {
    offer: true,
    why: '',
    title: 'Psicólogas o psicólogos en Salto',
    employer: 'Hospital de prueba',
    summary: 'Dos puestos de 20 horas por semana.',
    professions: ['psicologia'],
    kind: 'atencion',
    departments: ['Salto'],
    closes_on: '2027-01-19',
    reference: '',
    quote: 'Se llama a 2 psicólogas o psicólogos para Salto',
  };
  const wrong = (more: Partial<Summary>) => problemsOf({ ...good, ...more }, notice).join(' ');
  test('a summary that says what the notice says goes through', () => expect(problemsOf(good, notice)).toEqual([]));
  test('anything it does not say is stopped', () => {
    expect(wrong({ closes_on: '2027-01-20' })).toContain('no está escrita en el aviso');
    expect(wrong({ closes_on: '19/01/2027' })).toContain('no está escrita');
    for (const closes_on of ['0000-00-00', '2027-13-01', '2027-02-31']) expect(wrong({ closes_on })).toContain('no está escrita');
    expect(wrong({ summary: 'Pagan 85000 pesos.' })).toContain('85000');
    expect(wrong({ quote: 'Se busca una psicóloga con experiencia' })).toContain('no aparece textual');
    expect(wrong({ professions: [] })).toContain('profesiones');
    expect(wrong({ summary: 'Escribí a rrhh@example.org.' })).toContain('correo');
    expect(wrong({ summary: 'Llamá al 4733 1234.' })).toContain('teléfono');
  });
  test('a day counts when it is written in any of the usual ways, and not when it is another', () => {
    for (const text of ['19/01/2027', '19-1-27', '19 de enero de 2027', 'hasta el 19 de enero', '19 enero 2027'])
      expect(isWritten('2027-01-19', text), text).toBe(true);
    for (const text of ['119/01/2027', '19/01/2026', '19 de enero de 2026', '9 de enero', '19 de febrero'])
      expect(isWritten('2027-01-19', text), text).toBe(false);
  });

  const kept = (more: { url?: string; source?: string } = {}) => {
    const { url = `https://example.org/n${++visitor}`, source = 'empleo-impo' } = more;
    const id = Number(
      run(
        "INSERT INTO job_notices (source, url, title, body, ready, published_on, seen_at) VALUES (?, ?, ?, ?, 1, ?, '')",
        source,
        url,
        notice.title,
        notice.body,
        notice.published_on,
      ).lastInsertRowid,
    );
    return { ...notice, id, source, url, ref: '', seen_at: '' };
  };
  const stateOf = (id: number) => get<{ state: string }>('SELECT state FROM job_notices WHERE id = ?', id)!.state;
  test('the same call from another place is one offer, and more time moves its last day', () => {
    expect(settle(kept(), good, '2026-12-29')).toBe('new');
    const again = kept({ source: 'empleo-inau' });
    expect(settle(again, good, '2026-12-29')).toBe('twin');
    expect(stateOf(again.id)).toBe('used');
    expect(all('SELECT DISTINCT job FROM job_notices')).toHaveLength(1);
    const url = 'https://example.org/numerado';
    settle(kept({ url }), { ...good, title: 'Otro puesto', reference: '7/2026' }, '2026-12-29');
    settle(kept(), { ...good, title: 'Otro puesto', reference: '7/2026', closes_on: '2027-02-10' }, '2026-12-29');
    expect(all<{ closes_on: string }>('SELECT closes_on FROM jobs ORDER BY id').map((row) => row.closes_on)).toEqual([
      '2027-01-19',
      '2027-02-10',
    ]);
  });
  test('without a last day, the same words are another offer once the first one left the list', () => {
    const undated = { ...good, closes_on: '' };
    expect(settle(kept(), undated, '2026-12-29')).toBe('new');
    expect(settle(kept(), undated, '2026-12-30')).toBe('twin');
    expect(settle({ ...kept(), published_on: '2027-04-01' }, undated, '2027-04-01')).toBe('new');
  });
  test('one that was taken down does not stop the one published again', () => {
    for (const call of [good, { ...good, closes_on: '' }]) {
      settle(kept(), call, '2026-12-29');
      run("UPDATE jobs SET missing_since = '2026-12-29'");
      expect(settle(kept(), call, '2026-12-30')).toBe('new');
    }
  });
  test('two that do not say who hires are two', () => {
    const nameless = { ...good, employer: NAMELESS };
    expect(settle(kept(), nameless, '2026-12-29')).toBe('new');
    expect(settle(kept(), nameless, '2026-12-29')).toBe('new');
  });
  test('one that another source extends is of that source from then on', () => {
    settle(kept({ source: 'empleo-gallito' }), { ...good, reference: '7/2026' }, '2026-12-29');
    settle(kept(), { ...good, reference: '7/2026', closes_on: '2027-02-10' }, '2026-12-29');
    expect(all('SELECT source FROM jobs')).toEqual([{ source: 'empleo-impo' }]);
    // The gazette has no name of its own for it: nobody asks a portal for an offer without one.
    expect(jobsToLookAt('empleo-impo')).toEqual([]);
  });
  test('what closed, or comes without a day from a list that keeps old calls, is not shown', () => {
    expect(settle(kept(), good, '2027-01-20')).toBe('off');
    expect(settle(kept({ source: 'empleo-inau' }), { ...good, closes_on: '' }, '2026-12-29')).toBe('off');
    expect(settle(kept(), { ...good, offer: false, why: 'curso' }, '2026-12-29')).toBe('off');
    expect(all('SELECT id FROM jobs')).toEqual([]);
  });
});

describe('the list', () => {
  test('the one that closes first goes first, and what closed keeps its page', () => {
    const late = open({ title: 'La segunda en cerrar' });
    const soon = open({ title: 'La primera en cerrar', closes_on: today() });
    const past = open({ closes_on: addDays(today(), -1) });
    const undated = open({ closes_on: null, published_on: addDays(today(), -46) });
    expect(openJobs().map(({ id }) => id)).toEqual([soon, late]);
    expect(closingOf(jobById(soon)!)).toBe('Cierra hoy');
    for (const id of [past, undated]) {
      const job = jobById(id)!;
      expect(isOpen(job)).toBe(false);
      expect(jobBySlug(job.slug)?.id).toBe(id);
    }
  });
  test('a place narrows it without hiding the ones that do not say where', () => {
    open({ title: 'En Salto' });
    open({ title: 'En Rocha', departments: ['Rocha'] });
    open({ title: 'Sin lugar', departments: [] });
    const titles = (filters: Parameters<typeof openJobs>[0]) =>
      openJobs(filters)
        .map(({ title }) => title)
        .sort();
    expect(titles({ donde: ['Salto'] })).toEqual(['En Salto', 'Sin lugar']);
    expect(titles({ profesion: ['psiquiatria'] })).toEqual([]);
  });
  test('only what an institution sent is told to search engines as a job', () => {
    const id = keepJob(offer({ departments: [], apply: 'Escribir a rrhh' }), 'open');
    const job = jobById(id)!;
    expect(placeOf(job)).toBe('A distancia');
    expect(jobData(job)).toMatchObject({ '@type': 'JobPosting', validThrough: job.closes_on, jobLocationType: 'TELECOMMUTE' });
  });
});

describe('the alert', () => {
  test('is asked for, confirmed with a button and left, and nothing stays', async () => {
    expect(await send(ask, { correo: 'Ana@Example.org', profesion: ['psicologia', 'inventada'], donde: 'Salto' })).toBe(
      '/trabajo?estado=pendiente',
    );
    await vi.waitFor(() => expect(state.mails).toHaveLength(1));
    const token = /confirmar\?t=([\w-]+)/.exec(state.mails[0]!.text)![1]!;
    expect(alertCount()).toBe(0);
    expect(await send(confirm, { t: token })).toBe('/trabajo?estado=confirmada');
    expect(alertOf('ana@example.org')).toMatchObject({ professions: ['psicologia'], kinds: [], departments: ['Salto'] });
    expect(await send(leave, {}, `?t=${token}`)).toBe('/trabajo?estado=baja');
    expect(all('SELECT id FROM job_alerts')).toEqual([]);
  });
  test('says what is wrong, and does not tell a program that it was found out', async () => {
    expect(await send(ask, { correo: 'ana', profesion: 'psicologia' })).toBe('/trabajo?profesion=psicologia&estado=correo#avisos');
    expect(await send(ask, { correo: 'ana@example.org' })).toBe('/trabajo?estado=profesion#avisos');
    expect(await send(ask, { correo: 'ana@example.org', profesion: 'psicologia', sitio: 'x' })).toBe('/trabajo?estado=pendiente');
    expect(await send(confirm, { t: 'nada' })).toBe('/trabajo?estado=vencida#avisos');
    expect(all('SELECT id FROM job_alerts')).toEqual([]);
  });
  test('whoever types the address of somebody else changes nothing', () => {
    const token = subscribe('ana@example.org');
    expect(askForAlert('ana@example.org', wantsFrom(['enfermeria'], [], []))).toBe(token);
    expect(alertOf('ana@example.org')!.professions).toEqual(['psicologia']);
    confirmAlert(token);
    expect(alertOf('ana@example.org')!.professions).toEqual(['enfermeria']);
  });
  test('one that nobody confirmed is forgotten', () => {
    askForAlert('a@example.org', wantsFrom(['psicologia'], [], []));
    subscribe('b@example.org');
    expect(forgetUnconfirmedAlerts(new Date(Date.now() + 1000).toISOString())).toBe(1);
    expect(alertCount()).toBe(1);
  });
});

describe('sending', () => {
  test('to each one what suits them, once, and nothing when there is nothing', async () => {
    subscribe('salto@example.org', ['psicologia'], [], ['Salto']);
    subscribe('rocha@example.org', ['psicologia'], [], ['Rocha']);
    subscribe('docente@example.org', ['psicologia'], ['docencia']);
    askForAlert('sin-confirmar@example.org', wantsFrom(['psicologia'], [], []));
    const id = open();
    await sendOffers(NOON);
    expect(state.mails.map(({ to }) => to)).toEqual(['salto@example.org']);
    const [mail] = state.mails;
    expect(mail!.subject).toBe('Psicóloga/o para un centro diurno en Salto');
    for (const text of [mail!.html, mail!.text]) {
      expect(text).toContain(jobPath(jobById(id)!));
      expect(text).toContain('/trabajo/baja?t=');
      expect(text).toContain('confirmá todo en las bases');
    }
    expect(mail!.headers!['List-Unsubscribe-Post']).toBe('List-Unsubscribe=One-Click');
    await sendOffers(later(1));
    expect(state.mails).toHaveLength(1);
  });
  test('one mail a day at most, by day and never at night', async () => {
    subscribe('ana@example.org');
    open();
    await sendOffers(new Date(`${today()}T05:00:00.000Z`));
    expect(state.mails).toHaveLength(0);
    await sendOffers(NOON);
    open({ title: 'Otra que llega después' });
    await sendOffers(NOON);
    expect(state.mails).toHaveLength(1);
    expect(dueAlerts(new Date(Date.now() + 86_400_000).toISOString())[0]!.jobs.map(({ title }) => title)).toEqual([
      'Otra que llega después',
    ]);
  });
  test('an address that says no is tried again another day, not on every run', async () => {
    subscribe('ana@example.org');
    open();
    state.fail = 'ana@example.org';
    await sendOffers(NOON);
    expect(all('SELECT * FROM job_mails')).toEqual([]);
    state.fail = '';
    await sendOffers(NOON);
    expect(state.mails).toHaveLength(0);
    expect(dueAlerts(new Date(Date.now() + 86_400_000).toISOString())).toHaveLength(1);
  });
  test('leaves room for the newsletter in the mails of the day', async () => {
    for (let n = 0; n < 65; n++) subscribe(`p${n}@example.org`);
    open();
    await sendOffers(NOON);
    expect(state.mails).toHaveLength(40);
  });
});

describe('an offer from an institution', () => {
  const FORM: Fields = {
    puesto: 'Psicóloga/o para un centro diurno',
    institucion: 'Centro de prueba',
    enlace: 'https://example.org/centro',
    profesion: ['psicologia', 'psiquiatria'],
    clase: 'atencion',
    donde: 'Salto',
    detalle: 'Atención de personas adultas, 20 horas por semana, con experiencia.',
    anotarse: 'Mandar currículum a rrhh@example.org',
    cierre: addDays(today(), 10),
    contacto: 'direccion@example.org',
  };
  const act = (accion: string, id: number) => send(review, { accion, id: String(id) });
  test('waits for a person, goes out when approved and its sender is told', async () => {
    expect(await send(publish, FORM)).toBe('/trabajo/publicar?estado=enviada');
    expect(openJobs()).toEqual([]);
    const [job] = waitingJobs();
    expect(jobBySlug(job!.slug)).toBeUndefined();
    expect(job).toMatchObject({
      source: null,
      professions: ['psiquiatria', 'psicologia'],
      departments: ['Salto'],
      contact: 'direccion@example.org',
    });
    expect(await act('publicar-oferta', job!.id)).toBe('/revision?estado=oferta-publicada#ofertas');
    expect(openJobs().map(({ id }) => id)).toEqual([job!.id]);
    expect(state.mails.at(-1)).toMatchObject({ to: 'direccion@example.org' });
    expect(state.mails.at(-1)!.text).toContain(jobPath(job!));
    expect(await act('publicar-oferta', job!.id)).toBe('/revision?estado=oferta-no-esta#ofertas');
    expect(await act('sacar-oferta', job!.id)).toBe('/revision?estado=oferta-afuera#ofertas');
    expect(jobBySlug(job!.slug)).toBeUndefined();
  });
  test('nobody but a reviewer publishes, and one that closed while it waited does not go out', async () => {
    const id = keepJob(offer(), 'waiting');
    state.reviewer = false;
    expect(await act('publicar-oferta', id)).toBe('/revision');
    expect(jobById(id)!.state).toBe('waiting');
    state.reviewer = true;
    const old = keepJob(offer({ closes_on: addDays(today(), -1) }), 'waiting');
    expect(await act('publicar-oferta', old)).toBe('/revision?estado=oferta-vencida#ofertas');
    expect(jobById(old)!.state).toBe('waiting');
  });
  test('what is missing or wrong is said', async () => {
    const wrong = async (more: Fields) => /estado=([\w-]+)/.exec((await send(publish, { ...FORM, ...more }))!)![1];
    expect(await wrong({ puesto: 'x' })).toBe('datos');
    expect(await wrong({ enlace: 'javascript:alert(1)' })).toBe('enlace');
    expect(await wrong({ enlace: 'centro' })).toBe('enlace');
    expect(await wrong({ profesion: 'inventada' })).toBe('profesion');
    expect(await wrong({ cierre: addDays(today(), -1) })).toBe('cierre');
    expect(await wrong({ cierre: '2027-02-31' })).toBe('cierre');
    expect(await wrong({ cierre: '2027-13-01' })).toBe('cierre');
    expect(await wrong({ contacto: 'ana' })).toBe('contacto');
    expect(await wrong({ sitio: 'x' })).toBe('enviada');
    expect(waitingJobs()).toEqual([]);
  });
  test('the mail of who sent it is forgotten after a year', () => {
    const id = keepJob(offer(), 'waiting', { contact: 'direccion@example.org' });
    publishJob(id);
    expect(forgetContacts(new Date(Date.now() - 1000).toISOString())).toBe(0);
    expect(forgetContacts(new Date(Date.now() + 1000).toISOString())).toBe(1);
    expect(jobById(id)!.contact).toBe('');
    expect([hideJob(id), hideJob(id)]).toEqual([true, false]);
  });
  test('a notice that failed is thrown away by hand', async () => {
    run(
      "INSERT INTO job_notices (source, url, title, body, ready, published_on, seen_at, state, note) VALUES ('empleo-impo', 'https://example.org/f', 'F', 'F', 1, '2026-12-29', '', 'held', 'La cita no aparece.')",
    );
    const [held] = heldNotices();
    expect(await act('descartar-aviso', held!.id)).toBe('/revision?estado=aviso-descartado#avisos-frenados');
    expect(heldNotices()).toEqual([]);
  });
  test('leaving twice does no harm', () => {
    const token = subscribe('ana@example.org');
    expect([deleteAlert(token), deleteAlert(token)]).toEqual([true, false]);
  });
});
