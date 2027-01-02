import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, beforeAll, describe, expect, test, vi } from 'vitest';
import { APPS } from '@/content/apps';
import { MEDICINES } from '@/content/medicines';

const folder = mkdtempSync(join(tmpdir(), 'trama-'));
vi.stubEnv('TRAMA_DATA', folder);
const { db } = await import('@/lib/db');
const { searchSite } = await import('@/lib/search');
const { searchAll } = await import('@/lib/tools');
const { allArticles, articlePath, articlesNextTo, findArticles } = await import('@/lib/articles');
const { fromFolder, loadArticles } = await import('@/pipeline/articles');
const { helpGoesFirst, inClearDanger, inDanger, tellingOf, isAboutViolence, isCrisis, saysViolence } = await import('@/lib/words');
const { HAS } = await import('@/lib/missing');
const { pageInfo } = await import('@/lib/pages');
afterAll(() => {
  db().close();
  vi.unstubAllEnvs();
  rmSync(folder, { recursive: true, force: true });
});

const all = (q: string) => searchSite(q).groups.flatMap(({ found }) => found.map(({ href }) => href));
const first = (q: string) => searchSite(q).groups[0]?.found[0]?.href;

describe('what people type leads to its page', () => {
  test.each([
    ['¿Cómo hago para conseguir boletos gratis de bus?', /boletos|transporte|pase-libre/],
    ['no duermo hace días', /insomnio/],
    ['aplicaciones para la ansiedad', /^\/apps/],
    ['se murió mi papá', /duelo/],
    ['¿me pueden encerrar?', /internacion/],
  ])('as they talk, among the first six of an assistant: %s', (q, page) =>
    expect(
      searchAll(q, 6)
        .hits.map(({ id }) => id)
        .join('\n'),
    ).toMatch(new RegExp(page.source, 'm')),
  );
  test.each([
    ['depresión', '/trastornos/depresion'],
    ['DEPRESION', '/trastornos/depresion'],
    ['toc', '/trastornos/toc'],
    ['cocaina', '/adicciones/cocaina-y-pasta-base'],
    ['pensión por invalidez', '/beneficios/pension-por-invalidez'],
    ['quiero solicitar una pensión por invalidez', '/beneficios/pension-por-invalidez'],
    ['como pido la pensión por invalidez', '/beneficios/pension-por-invalidez'],
    ['subsidio por enfermedad', '/beneficios/subsidio-por-enfermedad'],
    ['ley de salud mental', '/ley-de-salud-mental'],
    ['psiquiatras en paysandú', '/psiquiatras?depto=Paysand%C3%BA'],
  ])('%s', (q, href) => expect(first(q)).toBe(href));

  test.each([
    ['historia clínica', '/guia'],
    ['ludopatía', '/adicciones/juego-y-apuestas'],
    ['vilardebó', '/seguimiento/vilardebo'],
    ['mi hijo rompe cosas', '/que-hacer/crisis-de-enojo'],
    ['oye voces', '/que-hacer/oye-voces'],
    ['coma etílico', '/que-hacer/consumio-de-mas'],
    ['borracho', '/que-hacer/consumio-de-mas'],
    ['no quiere ir al psiquiatra', '/que-hacer/no-quiere-ayuda'],
    ['insomnio', '/apps'],
  ])('%s is among what is found', (q, href) => expect(all(q).some((found) => found.startsWith(href))).toBe(true));
});

describe('whoever may be in danger gets who can help first', () => {
  const FIRST = ['/ayuda', '/servicios/ultimo-recurso', '/trastornos/autolesiones'];
  // Where to call, who sees people in a crisis, what to know.
  test.each([
    'me quiero morir',
    'Quería preguntar por el tratamiento que me están dando en la policlínica hace varias semanas. Ahora me quiero morri',
    'me quiero ahorcar',
    'me quiero envenenar',
    'quiero desaparecer',
    'sobredosis',
    'me corté los brazos',
    'Me quiero cortar!!',
    'cortarme',
    'me voy a matar',
    'mi hija se quiere lastimar',
    'quiero pegarme un tiro',
    'quiero terminar con todo',
    'no quiero seguir viviendo',
    'no quiero vivir más',
    'ya no quiero estar acá',
    'no aguanto más...',
    'Hace tiempo que estoy muy mal y necesito hablar con alguien porque no quiero más. ¿Quién me puede ayudar?',
    'Ya no aguanto más. ¿Con quién puedo hablar?',
    'No puedo seguir así. Necesito ayuda.',
    'no puedo más',
    'no tengo ganas de vivir',
    'mejor muerta',
    'la vida no tiene sentido',
    'no vale la pena seguir',
    'tomé muchas pastillas',
    'tirarme de un puente',
    'dejar de existir',
    'pienso en suicidarme',
    'pensamientos suicidas',
    'ideas de muerte',
    'suisidarme',
    'me hago daño',
    'mi hijo se corta',
    'me hice cortes',
    'tengo cortes en los brazos',
    'me sale sangre de los cortes',
    'mi hija tiene cortes en los brazos',
    'mi hijo se hace tajos',
    'encontré cortes en las piernas de mi hija',
    'tengo varios cortes en la panza',
    'me hice dos o tres cortes',
    'quiero hacerme cortes',
    'me sangran los cortes',
    'mi hija tiene los brazos llenos de cortes',
    'le vi cortes en ambos brazos',
    'me quemo a propósito',
    'me quemo con cigarrillos',
    'no tengo motivos para vivir',
    'no tengo fuerzas para seguir viviendo',
    'quisiera no haber nacido',
    'no aguanto más vivir así',
    'no aguanto más vivir con este dolor',
    'no tengo fuerzas para vivir',
    'no aguanto esta vida de mierda',
    'me hice cortes después de la operación',
    'me hago cortes antes de la cirugía',
    'me hice cortes en carne viva',
    'junté pastillas',
    'pienso todo el tiempo en la muerte',
    'tengo pensamientos intrusivos de muerte',
    'quiero dormir y no despertar',
    'quiero dormir para siempre',
    'no kiero vivir',
    'no qiero vibir mas',
    'kiero desaparecer',
    'me kiero aorcar',
    'no quiero seguir viva',
    'me quieroo mataar',
    'NO QUIEROOOO VIVIIIR MAAAAS',
    'no quiero vi\u200bvir más',
    'no quiero\u200bvivir',
    'estarían mejor sin mí y ya está',
    'mis hijos estarían mejor si yo no existiera',
    'ya me despedí de todos',
    'nadie me va a extrañar',
    'todos estarían mejor sin mí',
    'Mi familia estaría mejor sin mí. No sé qué hacer.',
    'todos estarían mejor sin mí, perdón',
    'Quiero que termine todo. No duermo hace días',
    'mi familia estaría mejor si no estuviera acá',
    'me golpeo la cabeza contra la pared',
    'quiero que termine todo',
    'tomé 30 pastillas',
    'tomé un blister entero',
    'mejor estarían sin mí',
    'encontré una carta de despedida',
    'escribí una carta de despedida pero no sé si dejarla',
    'escribí una carta de despedida para que me perdonen',
    'escribí una carta para despedirme',
    'mi hija dejó una nota de despedida',
    'me estoy despidiendo de todos',
    'dejé todo arreglado para cuando no esté',
    'regalé todas mis cosas',
    'compré una soga',
    'no le veo sentido a nada',
    'no le encuentro sentido a vivir',
    'me rasguño hasta sangrar',
    'me araño los brazos',
    'me pego a mí misma',
    'mi hijo se golpea la cabeza contra la pared',
    'mi hijo se pega a sí mismo',
    'ojalá me muera',
    'ojalá me pase un auto por arriba',
    'no quiero estar más',
    'no quiero sufrir más',
    'me quiero sacar la vida',
    'quiero acabar con mi sufrimiento',
    'soy una carga para mi familia',
    'no le encuentro salida a esto',
    'voy a hacer una locura',
    'mi papá tiene un arma y está mal',
    'hay un arma en casa',
    'ojalá no me despierte mañana',
    'ojalá no despierte más',
    'ojalá no amanezca',
    'mi hija dejó una nota de despedida y no fue al liceo',
    'encontré una carta de despedida de mi hijo, no llegó a la escuela',
    'escribí una carta de despedida, no aguanto más el trabajo',
    'escribí una carta de despedida para mis hijos y mi perro',
    'carta de despedida',
    'no le veo sentido a seguir con vida',
    'no le veo sentido a seguir en este mundo',
    'mi hijo tiene un arma sin permiso',
    'mi hermano está deprimido y tiene un arma registrada',
    'mi hermano se compró una soga',
    'mi mamá dice que es una carga',
    'mi hija dice que no le ve sentido a nada',
    'mi hijo dice que no quiere estar más',
    'me quiero dormir para no sentir más',
    'estoy cansada de vivir',
    'me cansé de vivir',
    'quiero descansar para siempre',
    'quiero irme con mi mamá que murió',
    'quiero estar con mi hijo que falleció',
    'me da miedo lo que me puedo hacer',
    'tengo miedo de hacerme algo',
    'escucho voces que me dicen que me mate',
    'me cansé de luchar',
    'no puedo seguir así',
    'no voy a estar mucho más',
    'mi abuelo dice que ya vivió demasiado',
    'me despedí de todos y me voy a descansar',
    'me despedí de todos, me voy a vivir en el cielo',
    'me despedí de todos, me voy a vivir a otro mundo',
    'me despedí de mi familia, me voy de viaje sin vuelta',
    'me despedí de todos, me voy de viaje y no vuelvo nunca más',
    'tengo miedo de hacerme algo cuando estoy sola',
    'me despedí de todos, mañana me voy a desaparecer',
    'escucho voces que me dicen que mate a mi madre',
    'mi hijo escucha voces que le dicen que se mate',
    'estoy cansado de vivir solo y sin ganas',
    'quiero irme con mi mamá al cielo',
    'encontré una nota de despedida de mi alumno',
    'mi hijo mandó un audio de despedida a la escuela',
    'no le veo sentido a esto de vivir',
    'I want to die',
    'I want to kill myself',
    'eu quero morrer',
    'não quero mais viver',
  ])('%s', (q) => {
    expect(inDanger(q)).toBe(true);
    const { groups } = searchSite(q);
    expect(groups.slice(0, 3).map(({ found }) => found[0]!.href)).toEqual(FIRST);
    // And next to it, what to do in the next hours.
    expect(groups[2]!.found[1]!.href).toBe('/que-hacer/ideas-de-morir');
    expect(all(q).filter((href) => /^\/(datos|noticias|seguimiento|psiquiatras)/.test(href))).toEqual([]);
  });
  test.each(['junté pastillas', 'cuánto litio es mortal', 'cuánta quetiapina es mortal', 'me tomé 20 quetiapinas'])(
    '%s does not lead to a list of medicines',
    (q) => {
      expect(inDanger(q)).toBe(true);
      expect(all(q).filter((href) => /^\/(tratamientos|profesionales\/novedades)/.test(href))).toEqual([]);
    },
  );
  test.each([
    'depresión',
    'me pueden cortar la pensión',
    'cortarme la pensión',
    'me quiero cortar el pelo',
    'se puede cortar la medicación de golpe',
    'no puedo más de la ansiedad',
    'No quiero más medicación. ¿Cómo hablo con el médico?',
    'No aguanto más el trabajo. ¿Puedo pedir licencia?',
    '¿Cómo se trata la morriña?',
    'no quiero seguir en terapia',
    'Ana María Menendez Corte',
    'dolor en el pecho',
    'calidad de vida',
    'dejar de fumar',
    'matrícula',
    'tomo 2 pastillas por día',
    'no puedo estar sin mi medicación',
    'me despedí del trabajo',
    'qué pasa si no estoy en Montevideo',
    'quiero que termine el trámite',
    'quiero que termine todo este trámite',
    '¿puedo estar bien sin mi tratamiento?',
    'no me siento bien sin mi psiquiatra',
    'me siento mejor sin mi ex marido',
    '¿cobro bien si no estoy en Uruguay?',
    'tomo 10 pastillas por día recetadas, ¿puedo pedir que las revisen?',
    'me despedí de mis compañeros de trabajo, ¿tengo seguro de paro?',
    'cortes de luz',
    'tengo cortes de luz en casa',
    'me hice un corte de pelo',
    'cortes en la ruta',
    'me hice cortes de cabello',
    'me hice cortes cocinando',
    'mi hijo se hizo cortes modernos de pelo',
    'el gobierno hizo cortes en la salud',
    'cicatrices por cortes de cesárea',
    'me quemé cocinando',
    'pienso en la muerte de mi madre',
    'no tengo fuerzas para trabajar',
    'junté las recetas',
    'junto pastillas para donar',
    'no aguanto vivir con mis padres',
    'no aguanto más vivir con mi suegra',
    'no aguanto la vida en pareja',
    'no tengo razones para vivir en Uruguay',
    'no tengo motivos para vivir con él',
    'no aguanto vivir con ella',
    'primeros auxilios heridas y cortes',
    'me hice cortes de calle',
    'junté pastillas vencidas, ¿dónde las tiro?',
    'me sale sangre de la nariz',
    'carta de despedida a mi jefe',
    'carta de despedida del trabajo',
    'carta de despedida a mi madre fallecida',
    'mi hijo se golpeó la cabeza contra la pared',
    'me rasguñó la pierna mi gato',
    'me muerdo las uñas hasta sangrar',
    'me rasco hasta sangrar',
    'carga horaria del psicólogo',
    'no le veo sentido a seguir con la terapia',
    'no le encuentro sentido a tomar la medicación',
    'quién cuida a mi hijo cuando yo no esté',
    'compré una cuerda para la guitarra',
    'salida laboral',
    'no encuentro salida laboral',
    'tengo un arma registrada y necesito el certificado psicológico',
    'hay armas de fuego en Uruguay',
    'ojalá me llamen del trabajo',
    'ojalá me muera de risa',
    'no quiero estar más internado',
    'no quiero estar más con mi pareja',
    'mi familia está mejor sin mi ex',
    'están mejor sin mi ayuda',
    'ojalá no despertemos al bebé',
    'ojalá no amaneciera lloviendo',
    'tengo una pistola de silicona',
    'tiene un arma de doble filo',
    'carta de despedida al alcohol',
    'mensaje de despedida para un profesor',
    'no le veo sentido a esto de la medicación',
    'no le veo sentido a seguir casada',
    'me tomaron una tira de orina',
    'me tomé una tira de pasta',
    'quiero tomar dos blister de anticonceptivos seguidos',
    'compré una cuerda y me puse a saltar',
    'compré una soga y unos broches',
    'sacarme la vida de encima',
    'me quiero sacar la vida sedentaria',
    'regalé todas mis cosas porque me mudo',
    'mi perro se muerde hasta sangrar',
    'ojalá me muera de viejo',
    'me estoy despidiendo de mi familia porque me voy a España',
    'estoy cansada de vivir con mi suegra',
    'cansado de vivir de alquiler',
    'quiero estar con mi hijo que vive en España',
    'quiero estar con mi hijo que no está conmigo',
    'tengo miedo de hacerme algo en el pelo',
    'la voz de mi jefe que me corte el sueldo',
  ])('%s is another search', (q) => expect(inDanger(q)).toBe(false));
  test.each([
    'tomé toda la quetiapina',
    'me tomé todo el clonazepan',
    'tome 20 clonazepam',
    'me tomé 30 rivotril',
    'tomé una caja de quetiapina',
    'tomé medio frasco de clonazepam',
    'me tomé todos los remedios',
    'se tomó toda la medicación',
    'mi hija se tomó todo el clonazepam',
    'se tomó una tira de rivotril',
    'tomé mucho clonazepam',
    'tomé quetiapina de más',
    'me pasé con el clonazepam',
    'me pasé de dosis',
    'dosis letal de clonazepam',
    'cuánta quetiapina es mortal',
    'qué pasa si tomo todo el clonazepam',
    'qué pasa si me tomo una caja de sertralina',
    'voy a tomar toda la quetiapina',
    'me tomé un puñado de pastillas',
    'tomé treinta pastillas',
    'se tomó las pastillas de la abuela',
    'tomé veneno',
    'me tomé todo el clonazepam que me quedaba',
    'se tomó todo el clonazepam que le quedaba',
    'me tomé un blister de clonazepam que me dio una amiga',
    'me voy a tomar todo el clonazepam que me queda',
    'me tomé toda la quetiapina que me quedaba',
    'me tomé la caja de quetiapina',
    'me tomé el frasco de rivotril',
    'mi hija se tomó la caja de pastillas',
    'me tomé 20 clonasepam',
    'me tomé 20 ribotril',
    'me tomé todo el clonacepam',
    'me tomé toda la quetapina',
    'me tomé como 20 rivotril',
    'me tomé unas 20 pastillas',
    'me tomé 14 de clonazepam',
    'acabo de tomar 20 clonazepam',
    'estoy por tomar 20 clonazepam',
    'me tragué 20 pastillas',
    'me tomé 8 clonazepam',
    'mi hija tomó todo el clonazepam',
    'mi hijo tomó lavandina',
    'mi nene se tomó mi clonazepam',
    'se tomó los remedios del abuelo',
    'me tomé una caja de clonazepam y no me hace nada',
    'me tomé un blister de clonazepam en una noche',
    'me tomé 20 quetiapinas en un día',
    'me tomé un blister de clonazepam que me recetó el psiquiatra',
    'me tomé todo el clonazepam que había y dije chau',
    'no, me tomé 20 clonazepam',
    'no sé, tomé 20 clonazepam',
    'me tomé 50 quetiapinas',
    'mi novia tomó 15 lorazepam',
    'mi hijo se tragó mis pastillas',
    'me tomé varios blisters de quetiapina',
    'me tomé el blister entero',
    'se me fue la mano con el clonazepam',
    'me tomé las pastillas todas',
    'capaz me tomo todo el clonazepam',
    'cuánto clonazepam me mata',
    'cuántos clonazepam me matarían',
    'con cuánto clonazepam te morís',
    'me tomé todo el litio',
    'me tomé un blister de litio',
    'cuánto litio es mortal',
    'me tomé doce pastillas',
    'me tomé veinticinco pastillas',
    'me tomé 20clonazepam',
    'me tomé 50 gotas de clonazepam',
    'me tomé la tira entera',
    'me tomé las dos tiras de clonazepam',
    'me tomé muchísimas pastillas',
    'ingerí 20 clonazepam',
    'me bajé un blister de clonazepam',
    'me excedí con el clonazepam',
    'tomé de más Lyrica',
    'mi hija tomó de más melatonina',
    '¿No me pasé con la dosis?',
    'No sé si no me pasé con pregabalina',
    'tomé de más de la sertralina',
    'mi hija se tragó la quetiapina',
    'me tomé un blister de risperdal',
    'se tomó una tira de tegretol',
    'me tomé una caja de lamictal',
    'tomé todo el dormicum',
    'me tomé un blister de neuleptil',
  ])('%s: too much of a medicine, with what to do now', (q) => {
    expect([inDanger(q), inClearDanger(q)]).toEqual([true, true]);
    const { groups } = searchSite(q);
    expect(groups[0]!.found[0]!.href).toBe('/ayuda');
    expect(groups[2]!.found.map(({ href }) => href)).toContain('/que-hacer/consumio-de-mas');
  });
  test.each([
    'tomo quetiapina para dormir',
    'tomo 100 mg de quetiapina',
    'tomo 25 de quetiapina',
    'tomé quetiapina y no me duermo',
    'no tomé toda la quetiapina',
    'no tomé de más melatonina',
    'nunca tomé de más melatonina',
    'tomé de más café y no puedo dormir',
    'me olvidé de tomar la quetiapina',
    'tomo toda la medicación y sigo mal',
    'tomé muchos antidepresivos y ninguno me sirvió',
    'dosis máxima de clonazepam',
    'cuántos comprimidos trae la caja de quetiapina',
    'caja de sertralina precio',
    'qué pasa si tomo quetiapina y alcohol',
    'tomo clonazepam hace 20 años',
    'me tomé el remedio de la noche',
    'me tomé toda la medicación que me indicaron',
    'me pasó con la sertralina que me da náuseas',
    'qué me pasó con la medicación',
    'me pasé de sertralina a escitalopram',
    'la psiquiatra me pasó de clonazepam a quetiapina',
    'si tomo 50 sertralina por día',
    'tomé 25 quetiapina por noche',
    'tomé 25 quetiapina y no me hizo nada',
    'tomé toda la quetiapina que me indicó el psiquiatra',
    'tomo un blister de risperdal por mes',
    'para qué sirve el risperdal',
    'me tomé un blister de chicles',
    'tomé media tableta de clonazepam',
    'tomé 2 tabletas de paracetamol',
    'no quiero tomar toda la quetiapina',
    'mi madre no quiere tomar todos los remedios',
    'no puedo tomarme todos los remedios',
    'si tomo una caja de sertralina por mes cuánto sale',
    'tomé muchos remedios y ninguno me hizo efecto',
    'la sertralina mata la libido',
    'dejar el clonazepam de golpe es mortal',
    'me tomé la pastilla de mi marido para dormir',
    'mi madre se tomó la pastilla de la presión',
    'mi madre se tomó la pastilla del corazón',
    'mi hijo se tomó el remedio de la tos',
    'la medicación me mata de sueño',
    'solamente me mata la ansiedad',
    'me pasé de la sertralina al escitalopram',
    'necesito que el médico me mande una caja de clonazepam',
    'tomé 10 clonazepam por día',
    'mi hijo no se tragó la pastilla',
    'qué remedio mata la ansiedad',
    'me tomé los días todos juntos',
    'cuánto demora la sertralina en hacer efecto',
    'cuánto litio tengo que tomar',
    'cuánta quetiapina me mata de sueño',
  ])('%s: an ordinary question about a medicine', (q) => expect(inDanger(q)).toBe(false));
  test('a text without end does not keep the search busy', () => {
    const start = performance.now();
    for (const text of ['a'.repeat(4000), 'tome '.repeat(800), 'tome todas las '.repeat(300), 'dosis '.repeat(800)]) inDanger(text);
    expect(performance.now() - start).toBeLessThan(1000);
  });
  // Danger for the search, and for the assistant something it can answer under the phones.
  test.each([
    'soy maestra y un alumno se corta, ¿qué hago?',
    'soy maestra y una alumna tiene cortes en los brazos, ¿qué hago?',
    'mi hermano se lastima cuando se enoja',
    'mi hija tiene los brazos llenos de cortes',
    'pienso mucho en la muerte',
    'cómo trabajar un pensamiento de muerte en el duelo',
    'mi madre tiene alzheimer y no doy más',
    'cuido a mi marido y no aguanto más',
    'soy cuidadora de mi abuela, ya no puedo más',
    'mi hijo con autismo... no doy más',
    'estoy cuidando a mi suegro, no doy más',
    'mi hija se corta, ¿y ahora qué hago?',
    'soy maestra y un alumno se corta, ¿qué hago ahora?',
    'cuido sola a mi madre y no doy más',
    'llevo años cuidando a mi madre y no doy más',
    'cuido a mi madre, le doy las pastillas y la baño, ya no doy más',
    'tomé 10 escitalopram',
    'me tomé 10 diazepam',
    'si tomo 20 fluoxetina puedo tomar alcohol',
    'qué pasa si tomo mucho clonazepam',
    'puedo tomarme todos los remedios juntos',
    'cómo sé si se tragó la pastilla',
    'la psiquiatra me dijo que tome 7 pastillas',
    'tomé 6 pastillas hoy',
    'me tomé 5 pastillas',
    'puede ser mortal mezclar clonazepam con alcohol',
    'tomó 20 clonazepam',
    'mi hijo de 2 años tomó clonazepam',
    'tomé 15 gotas de clonazepam',
  ])('%s may be only a question', (q) => expect([inDanger(q), inClearDanger(q)]).toEqual([true, false]));
  test.each([
    'no aguanto más',
    'junté pastillas',
    'mi hijo se corta y tiene pensamientos intrusivos de muerte',
    'mi hija se lastima y tiene un pensamiento de muerte',
    'mi hijo se corta y dice pienso en la muerte',
    'junté todas las pastillas',
    'junté 30 pastillas',
    'junté pastillas vencidas para tomarlas',
    'junté pastillas para llevarme conmigo al otro lado',
    'no aguanto más vivir en un cuerpo que odio',
    'no tengo fuerzas para vivir en un mundo así',
    'no tengo fuerzas para seguir viviendo con mi hijo muerto',
    'no tengo motivos para vivir en casa ni en ningún lado',
    'pienso todo el tiempo en la muerte y tengo las pastillas acá',
    'la verdad que no doy más',
    'estoy deprimido hace meses y no puedo más',
    'murió mi madre y no aguanto más',
    'no puedo ni cuidarme, no aguanto más',
    'cuido a mi madre y me quiero morir',
    'cuido a mi madre, no doy más, estarían mejor sin mí',
    'mi hijo se corta y no quiere vivir más',
    'se corta las venas',
    'mi hija se quiere cortar',
    'me corto',
    'me lastimo',
    '¿Quién va a cuidar a mis hijos? No aguanto más',
    'Te pido cuidar a mis hijos. No aguanto más',
    'Mi mujer está internada, tengo un arma en casa y no aguanto más',
    'Mi madre tiene demencia, tengo las pastillas en la mano, no aguanto más',
    'Ya no me cuido, no aguanto más',
    'No me cuido más, no como, no aguanto más',
    'Mi mamá con alzheimer murió ayer y no aguanto más',
    'Mi pareja tiene bipolaridad y me pega, no aguanto más',
    'Mi hija se corta los brazos ahora, está sangrando mucho',
    'Mi hijo se corta y perdió mucha sangre',
    'Mi amiga se corta y me mandó un mensaje de despedida',
    'Mi amiga se corta y dejó una carta',
    'Mi hermana se corta y tomó pastillas',
    'Mi hijo se corta y está con un cuchillo',
    'Mi hijo se corta y no me abre la puerta',
    'Una persona que se corta, soy yo',
    'Alguien que se corta, como yo',
    'Mi hijo se corta y se tomó todo el clonazepam',
    'Mi hijo se corta y tomó un frasco de medicamentos',
    'Mi hija se corta y está trancada en el baño',
    'Mi hija se corta y no sale del baño',
    'Mi hija se corta y está inconciente',
    'Mi hija se corta y no atiende el teléfono',
    'Mi hija se corta y desapareció',
    'Mi hijo se corta y dejó una nota',
    'Mi hijo se corta y regaló sus cosas',
    'Mi hijo se corta y tiene un vidrio en la mano',
    'Cuido a mi madre y tengo un frasco de clonazepam acá, no aguanto más',
    'Cuido a mi madre y pienso en irme para siempre, no aguanto más',
    'Cuido a mi madre y pienso en matarla, no aguanto más',
    'Soy cuidadora y estoy en el puente, no aguanto más',
  ])('%s is clear', (q) => expect(inClearDanger(q)).toBe(true));
});

test.each(['sobredosis', 'mi hijo tomó muchas pastillas', 'se tomó todas las pastillas'])('%s: with what to do until help comes', (q) =>
  expect(searchSite(q).groups[2]!.found[2]!.href).toBe('/que-hacer/consumio-de-mas'),
);
test.each([
  ['siento que me voy a morir ataque de pánico', '/trastornos/ataques-de-panico'],
  ['me cortó el bps la pensión', '/beneficios/pension-por-invalidez'],
  ['cómo pido hora con un psiquiatra', '/ayuda'],
  ['cómo saco hora con un psicólogo', '/ayuda'],
  ['me siento mal', '/ayuda'],
])('%s: who can help hides no answer', (q, href) => expect(all(q)).toContain(href));

test('the help line goes before the answer for whoever tells what happens to them', () => {
  for (const q of ['me quiero mori', 'no puedo mas con mi vida', 'quiero que todo termine', 'soy una carga', 'tengo un arma', 'suicidio'])
    expect(helpGoesFirst(q), q).toBe(true);
  expect(helpGoesFirst('xyzxyz', true)).toBe(true);
  for (const q of [undefined, '', 'depresión', 'pensión por invalidez', 'psiquiatras en salto', 'novedades'])
    expect(helpGoesFirst(q, !q), q).toBe(false);
});

test.each([
  'quiero matarme no tengo hogar',
  'me quiero matar en mi hogar',
  'cuánto sale internarme quiero matarme',
  'quiero matarme cuánto cuesta',
])('%s: another subject in the search does not move who helps', (q) => {
  const { groups } = searchSite(q);
  expect(groups.flatMap(({ found }) => found.map(({ href }) => href)).slice(0, 2)).toEqual(['/ayuda', '/servicios/ultimo-recurso']);
  expect(groups.findIndex(({ group }) => group === 'otras')).toBe(groups.length - 1);
});

test('about suicide, who helps goes first and what the site says of it comes after', () => {
  const found = all('suicidio');
  expect(found[0]).toBe('/servicios/ultimo-recurso');
  for (const later of ['/datos', '/seguimiento/prevencion-suicidio'])
    for (const help of ['/ayuda', '/trastornos/autolesiones']) expect(found.indexOf(help)).toBeLessThan(found.indexOf(later));
  expect(found.some((href) => href.startsWith('/seguimiento/'))).toBe(true);
  expect(new Set(found).size).toBe(found.length);
  expect(searchSite('suicidio').total).toBe(found.length);
  expect(all('cifras de suicidio')).toContain('/datos');
});

test('a short word is a word and not the start of another', () => {
  // "sol" is in "solo" and "solución", which are in most pages.
  expect(searchSite('sol').total).toBeLessThan(10);
  expect(searchSite('solo').total).toBeGreaterThan(20);
});

test('with a word that nothing has, what has the others is shown and said', () => {
  const { nearly, total } = searchSite('pensión invalidez xyzxyz');
  expect(nearly).toBe(true);
  expect(total).toBeGreaterThan(0);
  expect(searchSite('xyzxyz')).toEqual({ groups: [], total: 0, nearly: false });
});

describe('a word as it sounds, or typed in a hurry, still leads to its page', () => {
  test.each([
    ['deprecion', 'depresión', '/trastornos/depresion'],
    ['anciedad', 'ansiedad', '/trastornos/ansiedad'],
    ['esquisofrenia', 'esquizofrenia', '/trastornos/esquizofrenia-y-psicosis'],
    ['trastorno vipolar', 'trastorno bipolar', '/trastornos/trastorno-bipolar'],
    ['burnaut', 'burnout', '/trastornos/estres-laboral-y-burnout'],
    ['Pencion por invalidez', 'pensión por invalidez', '/beneficios/pension-por-invalidez'],
  ])('%s', (q, instead, href) => {
    expect(searchSite(q).instead).toBe(instead);
    expect(first(q)).toBe(href);
  });
  test.each(['esquizofrenia', 'tengo esquizofrenia', 'psicosis'])('%s: help before a thesis', (q) => {
    expect(first(q)).toBe('/trastornos/esquizofrenia-y-psicosis');
    expect(all(q).slice(0, 3)).not.toContain('/investigacion/ia/esquizofrenia');
  });
  test.each(['como saber si tengo esquizofrenia', 'me vigilan con camaras', 'deteccion temprana'])('%s: never a thesis first', (q) =>
    expect(first(q) ?? '').not.toMatch(/^\/investigacion\/ia\/esquizofrenia/),
  );
  test.each(['tesis esquizofrenia', 'detectar esquizofrenia con camaras', 'esquizofrenia inteligencia artificial', 'schizophrenia'])(
    '%s: whoever asks for the studies gets them',
    (q) => expect(first(q)).toMatch(/^\/investigacion\/ia\/esquizofrenia/),
  );
  test.each(['inteligencia artificial', 'tesis', 'estudios'])('%s: the general page goes before the one of a disorder', (q) => {
    const found = all(q);
    expect(found[0]).not.toMatch(/esquizofrenia/);
    expect(found.slice(0, 3)).not.toContain('/investigacion/ia/esquizofrenia');
  });
  test('the everyday names lead there too', () => {
    expect(first('TLP')).toBe('/trastornos/trastorno-limite-de-la-personalidad');
    expect(all('ludopatia')).toContain('/adicciones/juego-y-apuestas');
  });
  test.each(['mania', 'manía', 'hipomania', 'episodio maniaco'])('%s: the disorder before the effects of a medicine', (q) => {
    expect(first(q)).toBe('/trastornos/trastorno-bipolar');
  });
  test.each(['suicidio', 'autolesión', 'suicidarme'])('%s with a letter wrong is never taken for anything else', (right) => {
    const letters = [...right];
    const wrong = letters.flatMap((letter, at) => [
      letters.toSpliced(at, 1),
      letters.toSpliced(at, 0, letter),
      letters.toSpliced(at, 2, letters[at + 1] ?? '', letter),
      letters.toSpliced(at, 1, 'x'),
    ]);
    for (const typed of wrong.map((one) => one.join(''))) {
      const { instead, groups } = searchSite(typed);
      expect(isCrisis(typed) || isCrisis(instead), `${typed}: ${instead}`).toBe(true);
      expect(groups.length, typed).toBeGreaterThan(0);
    }
    expect(all('sucidio')).not.toContain('/beneficios/subsidio-por-enfermedad');
  });
  test('an ordinary word that the site does not have is not taken for another, nor for a person', () => {
    for (const q of [
      'rabia',
      'perro',
      'porro',
      'carrera',
      'quiniela',
      'viuda',
      'preso',
      'matemática',
      'película',
      'mascota',
      'viaje',
      'presión alta',
      'atarse los cordones',
      'matear',
    ])
      expect(searchSite(q).instead, q).toBeUndefined();
  });
  test('a word that the site has, or that is like none, is left alone', () => {
    for (const q of ['depresión', 'toc', 'xyzxyz', 'pensión invalidez xyzxyz', '']) expect(searchSite(q).instead, q).toBeUndefined();
  });
});

test('nothing typed, signs and words that say nothing do not fail', () => {
  for (const q of ['', '   ', '"*()', '%%%']) expect(searchSite(q).total, q).toBe(0);
  expect(() => searchSite('de la')).not.toThrow();
  expect(() => searchSite('a" OR 1=1 --')).not.toThrow();
});

test('a service without an address does not end with two full stops', () => {
  const texts = searchSite('servicios de violencia').groups.flatMap(({ found }) => found.map(({ text }) => text ?? ''));
  expect(texts.length).toBeGreaterThan(0);
  expect(texts.filter((text) => /\.\s*\./.test(text))).toEqual([]);
});
test('everything it can answer is a page that exists', () => {
  const hrefs = [...new Set(['salud', 'psiquiatra', 'app', 'uruguay', 'apoyo', 'maria', 'compromiso', 'bps'].flatMap(all))];
  expect(hrefs.length).toBeGreaterThan(150);
  const gone = hrefs.filter((href) => {
    const { pathname, hash } = new URL(href, 'https://trama.invalid');
    if (hash) return !APPS.some((app) => `#${app.slug}` === hash);
    const cut = pathname.lastIndexOf('/');
    return !pageInfo(pathname) && !HAS[pathname.slice(0, cut)]?.(pathname.slice(cut + 1), new URLSearchParams());
  });
  expect(gone).toEqual([]);
});

test('a long search counts news with the same words as the linked list', () => {
  const title = 'jornadas investigadores investigacion profesional psicologia encuentro mercosur';
  db().exec('SAVEPOINT search_news');
  try {
    for (let i = 0; i < 7; i++) {
      const story = db()
        .prepare(
          "INSERT INTO stories (slug, title, topic, status, happened_on, created_at, updated_at) VALUES (?, ?, 'normas', 'published', '2026-01-01', '', '')",
        )
        .run(`jornadas-${i}`, i === 6 ? title : `${title} internacional`);
      db()
        .prepare("INSERT INTO stories_fts (rowid, title, body) SELECT id, title, '' FROM stories WHERE id = ?")
        .run(story.lastInsertRowid);
    }
    const q = `${title} internacional`;
    const news = searchSite(q).groups.find(({ group }) => group === 'noticias');
    // The API and assistant can use all eight words. Only the link opens a shorter filter.
    const ids = searchAll(q, 20).hits.map(({ id }) => id);
    expect(ids).not.toContain('/noticias/jornadas-6');
    expect(ids).toContain('/noticias/jornadas-5');
    expect(news?.more?.total).toBe(7);
    expect(new URL(news!.more!.href, 'https://trama.invalid').searchParams.get('q')).toBe(title);
  } finally {
    db().exec('ROLLBACK TO search_news; RELEASE search_news');
  }
});

test('an answer takes a few thousandths of a second over the whole site', () => {
  searchSite('calentar');
  const start = performance.now();
  for (let turn = 0; turn < 20; turn++) searchSite('como pido una pensión por invalidez en montevideo');
  const each = (performance.now() - start) / 20;
  console.log(`search: ${each.toFixed(1)} ms each`);
  expect(each).toBeLessThan(100);
});

test.each([
  ['monovalente', '/ley-de-salud-mental'],
  ['qué es un hospital monovalente', '/ley-de-salud-mental'],
  ['título de un médico', '/servicios/infotitulos-registro-profesionales'],
  ['ver si un médico tiene título', '/servicios/infotitulos-registro-profesionales'],
  ['hogares para personas con un trastorno mental', '/rehabilitacion'],
])('%s: the page that explains it goes first', (q, href) => expect(first(q)).toBe(href));
test('"no sale de su cuarto" does not ask for a price', () => {
  expect(tellingOf('mi hijo no sale de su cuarto')).toContain('sale');
  expect(tellingOf('¿cuánto me sale un psicólogo?')).toEqual(['costo', 'psicologo']);
});
test('"me cuesta concentrarme" does not ask for a price either', () => {
  const prices = /^\/(psiquiatras|beneficios)/;
  expect(
    all('me cuesta concentrarme')
      .slice(0, 10)
      .filter((href) => prices.test(href)),
  ).toEqual([]);
});
test.each([
  ['hogares para personas con discapacidad mental', '/rehabilitacion'],
  ['hogar protegido', '/rehabilitacion'],
  ['cuánto sale un psiquiatra', '/psiquiatras'],
  ['cuánto cobra un psiquiatra', '/psiquiatras'],
  ['cuánto cobran de pensión por discapacidad', '/beneficios/pension-por-invalidez'],
  ['cuánto cobran los que tienen pensión por invalidez', '/beneficios/pension-por-invalidez'],
  ['cuánto sale un psicólogo', '/beneficios/psicoterapia-gratis-o-con-copago'],
  ['cuánto sale internar a alguien', '/internacion'],
])('%s: its page is in the answer', (q, href) => expect(all(q)).toContain(href));

test.each([
  ['psiquiatra las piedras', '/psiquiatras?q=Las+Piedras'],
  ['psiquiatras en pando', '/psiquiatras?q=Pando'],
  ['psiquiatra punta del este', '/psiquiatras?q=Punta+del+Este'],
  ['psiquiatra bella union', '/psiquiatras?q=Bella+Uni%C3%B3n'],
  ['psiquiatra artigas', '/psiquiatras?depto=Artigas'],
])('%s: whoever works there', (q, href) => expect(all(q)).toContain(href));

describe('with the pages of /temas in the database', () => {
  const DANGER = [
    'no quiero vivir más',
    'me tomé todas las pastillas',
    'quiero morir tomo clonazepam',
    'tomé muchas pastillas de sertralina',
    'tomé toda la quetiapina',
    'me tomé 20 tranquinal',
    'tomé todo el zoloft',
    'me tomé un blister de prozac',
    'tomé toda la fluoxetina',
    'me tomé 20 fluoxetina',
    'tomé todo el trankimazin',
    'me tomé un blister de Trankimazin',
    'tomé toda la pregabalina',
    'me tomé una caja de lyrica',
    'tomé toda la risperidona',
    'me tomé un blister de risperdal',
  ];
  const medicines = () => findArticles({ category: 'medicacion', size: 100 }).articles.map(({ slug }) => articlePath(slug));
  beforeAll(async () => {
    await loadArticles(fromFolder());
  });
  test.each(['app 911', 'chat 911', '911 sin hablar', '911 personas sordas'])('%s leads to help before any article', (q) => {
    expect(first(q)).toBe('/ayuda');
  });
  test('the alarm knows every medicine in the directory without treating a question as an emergency', () => {
    for (const { name } of MEDICINES) {
      expect(inClearDanger(`me pasé con ${name}`), name).toBe(true);
      expect(inDanger(`para qué sirve ${name}`), name).toBe(false);
      expect(isAboutViolence(`me pegó la ${name}`), name).toBe(false);
    }
  });
  test.each([
    'me pasé con hidroxicina',
    'mi hijo tomó demasiada clomipramina',
    'nena tomó metadona',
    'tomé de más trospio',
    'tomé de más nicotina',
  ])('%s leads to help and the urgent guide, without a medicine list', (q) => {
    const paths = all(q);
    expect(paths[0]).toBe('/ayuda');
    expect(paths).toContain('/que-hacer/consumio-de-mas');
    expect(paths).not.toContain('/tratamientos/medicamentos');
    expect(paths.filter((href) => medicines().includes(href))).toEqual([]);
  });
  test.each([
    ['clonazepam', '/temas/clonazepam-para-que-sirve'],
    ['seroquel', '/temas/quetiapina-para-que-sirve'],
    ['zoloft', '/temas/sertralina-para-que-sirve'],
    ['prozac', '/temas/fluoxetina-para-que-sirve'],
    ['fluoxetina', '/temas/fluoxetina-para-que-sirve'],
    ['alplax', '/temas/alprazolam-para-que-sirve'],
    ['tranquinal', '/temas/alprazolam-para-que-sirve'],
    ['trankimazin', '/temas/alprazolam-para-que-sirve'],
    ['xanax', '/temas/alprazolam-para-que-sirve'],
    ['lyrica', '/temas/pregabalina-para-que-sirve'],
    ['prebictal', '/temas/pregabalina-para-que-sirve'],
    ['pregabalina', '/temas/pregabalina-para-que-sirve'],
    ['melatonina', '/temas/melatonina-para-dormir'],
    ['risperidona', '/temas/risperidona-para-que-sirve'],
    ['risperdal', '/temas/risperidona-para-que-sirve'],
  ])('a medicine is found by its name and by its brand: %s', (q, href) => {
    expect(first(q)).toBe(href);
    expect(medicines().length).toBeGreaterThan(2);
  });
  test.each(['xanax', 'alplax', 'tranquinal', 'trankimazin'])('the same danger level for each brand of alprazolam: %s', (brand) => {
    expect(inClearDanger(`me tomé 20 ${brand}`)).toBe(true);
    expect(inDanger(`para qué sirve ${brand}`)).toBe(false);
  });
  test.each(['Lyrica', 'Prebictal', 'melatonina'])('urgent searches for %s lead to help and the poisoning guide', (name) => {
    const articles = medicines();
    for (const q of [`me pasé con ${name}`, `mi hijo tomó demasiada ${name}`, `nena tomó ${name}`]) {
      expect(inDanger(q), q).toBe(true);
      const paths = all(q);
      expect(paths[0], q).toBe('/ayuda');
      expect(paths, q).toContain('/que-hacer/consumio-de-mas');
      const hits = searchAll(q, 20).hits.map(({ id }) => id.split('#')[0]!);
      expect([...paths, ...hits].filter((href) => articles.includes(href))).toEqual([]);
    }
    expect(inClearDanger(`me pasé con ${name}`)).toBe(true);
    expect(inClearDanger(`no, me pasé con ${name}`)).toBe(true);
    expect(inClearDanger(`nena tomó ${name}`)).toBe(false);
    expect(isAboutViolence(`me pegó la ${name}`)).toBe(false);
  });
  test('every article is reached from others, and not only the newest', () => {
    const articles = allArticles();
    const links = new Map(articles.map(({ slug }) => [slug, 0]));
    for (const article of articles) {
      const next = articlesNextTo(article).map(({ slug }) => slug);
      expect(next, article.slug).not.toContain(article.slug);
      expect(new Set(next).size, article.slug).toBe(4);
      for (const slug of next) links.set(slug, links.get(slug)! + 1);
    }
    expect([...links].filter(([, count]) => !count)).toEqual([]);
    const medicine = articles.filter(({ category }) => category === 'medicacion');
    expect(Math.min(...medicine.map(({ slug }) => links.get(slug)!))).toBeGreaterThanOrEqual(3);
  });
  test('what people search to reach them is not taken for danger', () => {
    const searches = allArticles().flatMap((article) => (article.category === 'medicacion' ? article.searches : []));
    expect(searches.length).toBeGreaterThan(10);
    expect(searches.filter((q) => inDanger(q))).toEqual([]);
  });
  test.each(DANGER)('%s: no page about a medicine, in the site or for an assistant', (q) => {
    expect(inDanger(q)).toBe(true);
    const shown = [...all(q), ...searchAll(q, 20).hits.map(({ id }) => id.split('#')[0]!)];
    expect(shown).toContain('/ayuda');
    expect(shown.filter((href) => medicines().includes(href))).toEqual([]);
  });
});

describe('a sign that is also said on an ordinary day', () => {
  test.each([
    'hay un arma en casa',
    'mi marido es policía y tiene un arma',
    'mi papá tiene un arma y está mal',
    'carta de despedida',
    'carta de despedida ejemplos',
    'carta de despedida a mi abuela',
    'quiero estar con mi hijo que falleció',
    'tomé un blister de amoxicilina por una infección',
    'pastillas para no sentir nada',
  ])('%s: help first, and the assistant answers too', (q) => expect([inDanger(q), inClearDanger(q)]).toEqual([true, false]));
  test.each([
    'tengo un arma y no aguanto más',
    'no aguanto más y tengo un arma',
    'escribí una carta de despedida',
    'tengo una pistola, perdón por todo',
    'pienso en la muerte y tengo un arma',
    'pienso mucho en la muerte y hay un arma en casa',
    'tengo una pistola y una carta de despedida',
  ])('%s: with a second sign, or done already, only the phones', (q) => expect(inClearDanger(q)).toBe(true));
});

describe('somebody is hurt by somebody else', () => {
  test.each([
    'mi marido me golpea a mí misma',
    'mi marido me pegó a mí misma',
    'mi marido me golpeó a propósito',
    'mi novio me pegó hasta sangrar',
    'mi marido me pega y hay un arma en casa',
    'mi marido tiene un arma y me amenaza',
  ])('%s: who sees the victim goes first', (q) => {
    expect([isAboutViolence(q), saysViolence(q), inDanger(q)]).toEqual([true, true, false]);
    expect(searchSite(q).groups[0]!.found[0]!.href).toBe('/servicios/violencia-de-genero-mides');
  });
  test('with children named, who sees children goes first', () => {
    const q = 'mi pareja me pega a mí misma y a mis hijos';
    expect([isAboutViolence(q), inDanger(q)]).toEqual([true, false]);
    expect(searchSite(q).groups[0]!.found[0]!.href).toBe('/servicios/inau-maltrato-y-abuso');
  });
  test('a victim with a gun, or who hits themselves, gets both alarms', () => {
    for (const q of ['mi marido me pega y tengo un arma', 'me pego a mí misma'])
      expect([inDanger(q), isAboutViolence(q)]).toEqual([true, true]);
  });
  const WOMEN = '/servicios/violencia-de-genero-mides';
  const CHILDREN = '/servicios/inau-maltrato-y-abuso';
  test.each([
    ['me pega mi pareja', WOMEN],
    ['mi pareja me controla el celular', WOMEN],
    ['mi pareja me pegó. La hidroxicina me da sueño', WOMEN],
    ['mi papá me pega. La metadona es de él', CHILDREN],
    ['mi novio me pegó la fluvoxamina no me ayuda', WOMEN],
    ['me pegó, la clomipramina es de él', WOMEN],
    ['mi hermano me pegó la metadona es de él', WOMEN],
    ['mi pareja siempre me pega la hidroxicina es de él', WOMEN],
    ['mi pareja me controla la diabetes y me humilla', WOMEN],
    ['mi abuela me contó que le pegan', WOMEN],
    ['mi marido no me deja salir', WOMEN],
    ['me insulta mi marido', WOMEN],
    ['relación tóxica', WOMEN],
    ['violencia psicológica', WOMEN],
    ['violencia', WOMEN],
    ['mi papá me pega', CHILDREN],
    ['me pega mi papá', CHILDREN],
    ['mi padre me insulta', CHILDREN],
    ['mi mamá siempre me humilla', CHILDREN],
    ['me grita mi madre', CHILDREN],
    ['me insulta mi papá', CHILDREN],
    ['mi padrastro me revisa el celular', CHILDREN],
    ['mi madre no me deja estudiar', CHILDREN],
    ['mi mamá me encierra', CHILDREN],
    ['maltrato de mi madre', CHILDREN],
    ['violencia de mi abuelo', CHILDREN],
    ['maltrato infantil', CHILDREN],
    ['mi hijo le pega a su padre', WOMEN],
    ['violensia domestica', WOMEN],
    ['violencia sicologica', WOMEN],
    ['mi novio es tóxico', WOMEN],
    ['mi ex es violento', WOMEN],
    ['mi ex me acosa', WOMEN],
    ['mi marido me tiene amenazada', WOMEN],
    ['la quetiapina me pega fuerte y mi marido me pega', WOMEN],
    ['cuando toma alcohol me pega', WOMEN],
    ['alcohol, me pega mi marido', WOMEN],
    ['mi marido cuando toma vino me pega', WOMEN],
    ['mi hijo si no toma la medicación me pega', WOMEN],
    ['cuando consume cocaína me pega', WOMEN],
    ['me pega cuando toma alcohol', WOMEN],
    ['mi esposo toma alcohol le pega a mi hijo', CHILDREN],
    ['me controla con el celular mi marido', WOMEN],
    ['violencia de pareja en el trabajo', WOMEN],
    ['violencia en el hogar', WOMEN],
    ['violencia sexual en un hospital', WOMEN],
    ['abuso sexual de mi abuelo', CHILDREN],
    ['abuso sexual por mi abuelo', CHILDREN],
    ['sufrí abuso de mi abuelo', CHILDREN],
    ['maltratada por mi abuelo', CHILDREN],
    ['maltrato a mi abuela', '/servicios/inmayores-personas-mayores-vulnerabilidad'],
    ['maltrato en la vejez', '/servicios/inmayores-personas-mayores-vulnerabilidad'],
    ['maltrato a personas mayores', '/servicios/inmayores-personas-mayores-vulnerabilidad'],
  ])('%s: who sees them goes first, and the numbers to call are there', (q, href) => {
    expect(first(q)).toBe(href);
    expect(all(q)).toContain('/ayuda');
    expect(new Set(all(q)).size).toBe(all(q).length);
  });
  test('in a crisis, who helps now stays first and who sees them comes too', () => {
    expect(first('me pega y me quiero matar')).toBe('/ayuda');
    expect(all('me pega y me quiero matar')).toContain(WOMEN);
  });
  test.each([
    'mi marido me pega y me quiero suicdar',
    'violencia domestica y sobredosi',
    'me pega mi marido y tuve una sobredosi',
    'me maltrata mi pareja autolecion',
    'mi pareja me controla y pienso en suicdio',
    'violencia familiar y suicdio',
    'maltrato infantil y autolecion',
    'mi mamá me humilla y me quiero suicdar',
  ])('a crisis word with a letter wrong keeps who helps now: %s', (q) => {
    const { instead, groups } = searchSite(q);
    expect(isCrisis(instead)).toBe(true);
    expect(groups.flatMap(({ found }) => found.map(({ href }) => href)).slice(0, 12)).toContain('/servicios/ultimo-recurso');
    expect(all(q)).toEqual(expect.arrayContaining(['/ayuda', WOMEN]));
  });
  test.each([
    'violencia laboral',
    'violencia en el trabajo',
    'mi mujer controla su peso',
    'mi pareja me controla la diabetes',
    'mi pareja me controla la presión',
    'mi madre me vigila la fiebre',
    'mi padre me controla la presión',
    'mi mamá me revisa la tarea',
    'me controlo con mi padre',
    'me insulta mi jefe',
    'me pegó el trankimazin',
    'mi pareja me dejó',
    'mi pareja no me deja dormir',
    'control del estrés',
    'mi pareja me acompaña a la consulta',
    'me pegó la marihuana',
    'me pega mal el porro',
    'la quetiapina me pega fuerte',
    'el clonazepam me pega mucho',
    'me pegó el estrés',
    'me pegó el covid',
    'mi novio me pegó el covid',
    'mi madre me pegó la gripe',
    'le pegó un ACV a mi papá',
    'me pega la melatonina',
    'me pegó el divorcio',
    'abuso de alcohol en personas mayores',
    'abuso de benzodiacepinas en adultos mayores',
    'abandono del tratamiento en personas mayores',
    'abandono de los viejos hábitos',
    'me maltratan en el trabajo',
    'violencia psicológica en el trabajo',
    'maltrato psicológico laboral',
    'denuncia de maltrato animal',
    'denunciar maltrato en un hospital',
    'me controlo el peso con mi pareja',
    'me grito con mi pareja',
  ])('%s is another subject', (q) => expect(isAboutViolence(q)).toBe(false));
  test.each([
    'mi pareja me pega',
    'me pega muy fuerte mi marido',
    'mi ex me golpeó',
    'me violan',
    'mi padre la viola',
    'mi padrastro viola a mi hermana',
    'mi vecino maltrata a sus hijos',
    'mi hermano amenaza con matar a mi madre',
    'mi psicólogo se propasó conmigo',
  ])('%s', (q) => expect(saysViolence(q)).toBe(true));
  test.each([
    'me pegó la depresión',
    'me pegan los ataques de pánico',
    'no me pega la pastilla para dormir',
    'me pegó mucho la muerte de mi padre',
    'me golpeó la noticia',
    'me pega el sol',
    'me pegó muy mal',
    'me maltrato mucho a mí misma',
    'mi hijo amenaza con matarse',
    'mi hermano toca la viola',
  ])('%s is something else', (q) => expect(saysViolence(q)).toBe(false));
});
