import { beforeEach, describe, expect, test, vi } from 'vitest';

vi.stubEnv('TRAMA_DATA', ':memory:');
vi.stubEnv('SITE_URL', 'https://trama.example');
const { copiesToRead, copiesWaiting, copyRead, COPY_DAYS, withoutWho } = await import('@/lib/audit');
const { MAX_COPIED } = await import('@/lib/conversation');
const { all, run } = await import('@/lib/db');
const { today } = await import('@/lib/dates');
const { clean } = await import('@/pipeline/upkeep');
const endpoint = await import('@/app/api/asistente/copia/route');

const id = (at: number) => `00000000-0000-4000-8000-${String(at).padStart(12, '0')}`;
const asked = (text: string) => ({ by: 'reader' as const, text });
const answered = (text: string) => ({ by: 'trama' as const, text });
/** Each call is from another address, unless it says from which. */
const send = async (method: 'POST' | 'DELETE', body: unknown, headers: Record<string, string> = {}) =>
  (
    await endpoint[method](
      new Request('https://trama.example/api/asistente/copia', {
        method,
        body: JSON.stringify(body),
        headers: { 'cf-connecting-ip': crypto.randomUUID(), ...headers },
      }),
    )
  ).status;
const texts = () => copiesToRead().map(({ turns }) => turns.map(({ text }) => text));

beforeEach(() => {
  run('DELETE FROM copies');
  run('DELETE FROM day_counts');
});

describe('what tells who somebody is', () => {
  const cleaned = (...turns: Parameters<typeof withoutWho>[0]) => withoutWho(turns).map(({ text }) => text);
  test.each([
    ['Mi correo es ana.perez+1@example.com.uy, gracias', 'Mi correo es [correo], gracias'],
    ['Mi cédula es 1.234.567-8', 'Mi cédula es [número]'],
    ['Llamame al 099 123 456 o al +598 2 487 1234', 'Llamame al [número] o al [número]'],
    ['Nací el 03/05/1987', 'Nací el [número]'],
    ['Me llamo Ana Pérez y tengo 34 años', 'Me llamo [nombre] y tengo 34 años'],
    ['Hola, soy Ana Pérez Gómez', 'Hola, soy [nombre]'],
    ['ME LLAMO ANA PÉREZ', 'ME LLAMO [nombre]'],
    ['Me llamo: Ana da Silva, vivo sola', 'Me llamo: [nombre], vivo sola'],
    ['Soy María de los Santos', 'Soy [nombre]'],
    ['CI12345678 y cel099123456', 'CI[número] y cel[número]'],
    ['099 - 123 - 456, 099–123–456, 099_123_456 y 099\u00a0123\u00a0456', '[número], [número], [número] y [número]'],
    ['Nací el 3/5/87', 'Nací el [número]'],
    ['ana.perez @ gmail.com', '[correo]'],
    ['Me llamo Ana-María Pérez', 'Me llamo [nombre]'],
    ['Me llamo Ana M. Pérez', 'Me llamo [nombre]'],
    ['Mi cédula es 1.234.567-8. 0800 0767 no atiende', 'Mi cédula es [número]. 0800 0767 no atiende'],
    ['Mi celular es 099 123 456 (0800 0767 no me atendió)', 'Mi celular es [número] (0800 0767 no me atendió)'],
    ['099 123 456 / 08000767 / 1.234.567-8', '[número] / 08000767 / [número]'],
  ])('goes out: %s', (text, expected) => expect(cleaned(asked(text))).toEqual([expected]));
  test.each([
    'Me llamo la atención que tarde tanto',
    'soy Licenciada y trabajo en ASSE',
    'Cobro $ 25.000 desde 2024 y tengo 34 años',
    'Llamé al 0800 0767 y al *0767',
  ])('and what does not stays: %s', (text) => expect(cleaned(asked(text))).toEqual([text]));
  test('also where the answer writes it next to another number', () => {
    expect(
      cleaned(
        asked('Soy del 099 123 456 / 2487 1234'),
        answered('Al 099 123 456 / 0800 0767 no. El 2487 1234 tampoco. Llamá al 2486 5008.'),
      )[1],
    ).toBe('Al [número] / 0800 0767 no. El [número] tampoco. Llamá al 2486 5008.');
  });
  test('also a part of the name, and the same phone with the code of the country', () => {
    expect(
      cleaned(
        asked('Me llamo Ana Pérez, mi celular es 099 123 456'),
        answered('Hola Ana. La familia Pérez puede llamar al +598 99 123 456. Anabel no.'),
        asked('Ana otra vez'),
      ).slice(1),
    ).toEqual(['Hola [nombre]. La familia [nombre] puede llamar al [número]. Anabel no.', '[nombre] otra vez']);
  });
  /** There is one web process: while it reads this, nobody gets the help pages. */
  test.each([
    'a',
    'a.',
    '1',
    '1 ',
    '1/',
    '0800 0767 ',
    '0 8 0 ',
    '099 123 456, ',
    'A. ',
    'Aa-',
    'a@',
    'a@a.',
    'a@' + 'a'.repeat(70),
    'soy Aa ',
    'Me llamo Ana Ab de la ',
    'me  ',
    'Aa de ',
  ])('and whoever sends «%s» without end does not stop the site', (part) => {
    const turns = Array.from({ length: 9 }, () => asked(part.repeat(6_000).slice(0, 6_000)));
    const start = performance.now();
    withoutWho([asked('Me llamo Aa Ab Ac Ad'), ...turns]);
    expect(performance.now() - start).toBeLessThan(400);
  });
  test('also where the answer repeats it, and the phone of a service stays there', () => {
    expect(
      cleaned(
        asked('Me llamo Ana, mi cédula es 1.234.567-8 y mi correo ana@example.com'),
        answered('Ana, con la cédula 12345678 llamá al 2486 5008 o escribí a hola@servicio.uy, no a ANA@example.com. Anatomía no cambia.'),
      )[1],
    ).toBe('[nombre], con la cédula [número] llamá al 2486 5008 o escribí a hola@servicio.uy, no a [correo]. Anatomía no cambia.');
  });
});

describe('a copy', () => {
  test('is one row for a conversation, with its words, its day and nothing else', async () => {
    expect(
      await send('POST', { id: id(1), turns: [asked('Soy Ana Pérez. ¿Cómo pido hora?')] }, { 'cf-connecting-ip': '198.51.100.7' }),
    ).toBe(204);
    const whole = [asked('Soy Ana Pérez. ¿Cómo pido hora?'), { ...answered('Llamando.'), from: ['/ayuda'], with: 'Puter' }];
    expect(await send('POST', { id: id(1), turns: whole })).toBe(204);
    const rows = all<Record<string, unknown>>('SELECT * FROM copies');
    expect(rows).toEqual([{ id: id(1), day: today(), turns: expect.any(String), version: 2, read_at: null }]);
    expect(JSON.stringify(rows)).not.toMatch(/Pérez|198\.51/);
    expect(texts()).toEqual([['Soy [nombre]. ¿Cómo pido hora?', 'Llamando.']]);
  });
  test('waits until somebody reads it, and again when it goes on', async () => {
    const turns = [asked('¿Cómo pido hora?')];
    await send('POST', { id: id(1), turns });
    expect(copiesWaiting()).toBe(1);
    copyRead(id(1), 1);
    expect(copiesWaiting()).toBe(0);
    await send('POST', { id: id(1), turns: [...turns, answered('Llamando.')] });
    expect(copiesWaiting()).toBe(1);
    // The panel was open with the one before.
    copyRead(id(1), 1);
    expect(copiesWaiting()).toBe(1);
    copyRead(id(1), 2);
    // The same words again, as after a picture: there is nothing new to read.
    await send('POST', { id: id(1), turns: [...turns, answered('Llamando.')] });
    expect(copiesWaiting()).toBe(0);
  });
  test('is erased by who has its id, and by its age even if it went on', async () => {
    for (const at of [1, 2, 3]) await send('POST', { id: id(at), turns: [asked(`Pregunta ${at}`)] });
    expect(await send('DELETE', { ids: [id(1), id(9)] })).toBe(204);
    expect(copiesWaiting()).toBe(2);
    run("UPDATE copies SET day = date(?, '-' || ? || ' days') WHERE id = ?", today(), COPY_DAYS, id(2));
    run("UPDATE copies SET day = date(?, '-' || ? || ' days') WHERE id = ?", today(), COPY_DAYS - 1, id(3));
    await send('POST', { id: id(2), turns: [asked('Pregunta 2, y sigue')] });
    expect(await clean()).toContain('copias de conversaciones vencidas borradas: 1');
    expect(texts()).toEqual([['Pregunta 3']]);
  });
  test('is refused from another site, when it is not one, and when it is too much', async () => {
    const turns = [asked('Hola')];
    expect(await send('POST', { id: id(1), turns }, { origin: 'https://otro.example' })).toBe(403);
    expect(await send('DELETE', { ids: [id(1)] }, { origin: 'https://otro.example' })).toBe(403);
    for (const wrong of [
      {},
      { id: '1', turns },
      { id: id(1), turns: [] },
      { id: id(1), turns: [{ ...answered('Hola'), from: ['//otro.example'] }] },
      { id: id(1), turns: Array(MAX_COPIED + 1).fill(turns[0]) },
      { id: id(1), turns: Array(20).fill(asked('a'.repeat(6_000))) },
    ])
      expect(await send('POST', wrong), JSON.stringify(wrong).slice(0, 80)).toBe(400);
    expect(await send('DELETE', { ids: [] })).toBe(400);
    expect(copiesWaiting()).toBe(0);
  });
  test('nobody takes those of the day from everybody else', async () => {
    const same = { 'cf-connecting-ip': '198.51.100.9' };
    for (let at = 1; at <= 10; at++) expect(await send('POST', { id: id(at), turns: [asked('Hola')] }, same)).toBe(204);
    expect(await send('POST', { id: id(11), turns: [asked('Hola')] }, same)).toBe(429);
    expect(await send('POST', { id: id(10), turns: [asked('Sigue')] }, same)).toBe(204);
    expect(await send('POST', { id: id(12), turns: [asked('Hola')] })).toBe(204);
  });
  test('has a limit of new ones in a day, and those that are there still go on', async () => {
    for (let at = 1; at <= 200; at++) await send('POST', { id: id(at), turns: [asked('Hola')] });
    expect(await send('POST', { id: id(201), turns: [asked('Hola')] })).toBe(429);
    expect(await send('POST', { id: id(200), turns: [asked('Sigue')] })).toBe(204);
    expect(copiesWaiting()).toBe(200);
  });
});
