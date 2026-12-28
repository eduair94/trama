import { plain } from './text';

/* The words people type, for every search over what is written by hand. The news have their own index (`lib/stories.ts`). */

const DRUGS = 'cocaina heroina marihuana cannabis pasta base crack drogadiccion drogadicto';
const DISORDERS = 'esquizofrenia psicosis psicotico bipolar bipolaridad';
const DISTRESS = 'panico fobia toc tristeza soledad angustia insomnio ansiedad depresion estres';
/** What people type, and the words the pages use for it. */
const ALSO = new Map<string, string[]>(
  (
    [
      ['alcoholismo alcoholico alcoholica', ['alcohol']],
      ['adiccion adicciones adicto', ['droga', 'alcohol']],
      [DRUGS, ['droga']],
      ['ludopatia apuestas casino', ['jugar', 'problemas de juego', 'juego patologico']],
      ['tabaquismo tabaco cigarrillo', ['fumar']],
      ['anciano ancianos ancianas', ['personas mayores']],
      ['anorexia bulimia atracones', ['trastornos alimentarios']],
      [DISORDERS, ['trastorno mental', 'trastornos mentales', 'trastornos de salud mental']],
      [DISTRESS, ['psicoterapia', 'atencion psicologica']],
      ['suicidio suicida suicidas autolesion autolesiones', ['suicid']],
      ['internar internan internado internada encerrar', ['internacion']],
      ['manejar', ['conducir']],
      ['bus omnibus colectivo colectivos', ['boleto', 'transporte']],
      ['hora turno', ['consulta']],
      ['psicologo psicologa psicologos terapia terapeuta', ['psicoterapia']],
      ['mutualista mutual', ['prestador']],
      ['duermo duerme dormir', ['insomnio', 'dormir']],
      ['aplicacion aplicaciones app', ['apps']],
      ['laburo jefe jefa', ['trabajo', 'laboral']],
      ['faltar certificado certificada certificacion', ['subsidio por enfermedad', 'licencia medica']],
      ['discapacidad', ['invalidez', 'incapacidad']],
      ['remedio remedios pastillas', ['medicacion', 'medicamento']],
      ['tragamonedas slots timba', ['juego', 'casino']],
      ['murio fallecio', ['duelo']],
      ['separe separacion', ['separacion', 'duelo']],
      ['abogado abogada', ['juridico', 'defensoria']],
      ['maltrata maltratan maltrato', ['acoso', 'malos tratos']],
      ['asistida', ['con apoyo', 'medio camino']],
    ] as const
  ).flatMap(([typed, used]) => typed.split(' ').map((word): [string, string[]] => [word, [...used]])),
);
export const alsoCalled = (word: string): readonly string[] => ALSO.get(word) ?? [];

/** Letters and numbers with one space between words: what is typed in a hurry has signs anywhere. */
const bare = (q: string) =>
  plain(q)
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

/** The same as it is written in a hurry: "kiero", "qiero", "no keria", "vibir", "aorcarme". */
const HURRY: [RegExp, string][] = [
  [/\b(?:k|q(?!u))(?=[ei])/g, 'qu'],
  [/\baorc/g, 'ahorc'],
  [/\b[bv]i[bv]i(?=r|en)/g, 'vivi'],
  [/\bbida\b/g, 'vida'],
];
const heard = (q: string) => HURRY.reduce((text, [typed, word]) => text.replace(typed, word), bare(q));

const HARM = '(matar|cortar|lastimar|ahorcar|colgar|tirar|envenenar)';
const WISH = '(quiero|quisiera|quise|queria|voy a|iba a|intente|pienso|pense en|gustaria|dan? ganas de|trate de)';
/** What people cut that is not themselves: this site is also about pensions and medicines. */
const THINGS =
  '(?! (la |el |los |las |mi |un )?(pension|jubilacion|subsidio|beneficio|medicacion|pastilla|remedio|tratamiento|luz|pelo|sueldo))';
/** Ways to say that somebody is in danger, about oneself or about somebody close. What can be a question too is in `MAY_BE_DANGER`. */
const DANGER = [
  'sui[sc]id(a|ar|arme|arse|arte|as|andome)\\b',
  '\\bme suicid|autoeliminar',
  `\\b${HARM}(me|se|te|nos)\\b${THINGS}`,
  `\\bme ${WISH} ${HARM}\\b${THINGS}`,
  `\\bse (quiere|quiso|queria|intento|trato de) ${HARM}\\b${THINGS}`,
  `\\bme (corto|corte|lastimo|lastime|mato|ahorco)\\b${THINGS}`,
  '\\b(matar\\b|ahorc|envenen|sobredosis)',
  '\\bmorir|(ideas|pensamientos) de muerte',
  '\\bno despertar|\\bdormir para siempre',
  '\\b(estar|estuviera|estaria|mejor) muert[oa]\\b',
  '\\bpeg\\w* un tiro',
  '\\b(saltar|tirar\\w*) (de|del|desde) (un |una |el |la )?(puente|balcon|edificio|azotea|techo|ventana)',
  '\\b(las|mis) venas\\b',
  '\\btom\\w* (muchas|demasiadas|todas) (las |mis )?(pastillas|remedios)',
  '\\bquit\\w* la vida',
  '\\b(terminar|acabar) con (mi vida|su vida|la vida|todo)\\b',
  '\\bno quier[eo] (seguir )?(vivir|viviendo|viv[oa]|existir|despertar\\w*|estar (mas )?(viv[oa]|aca|aqui|en este mundo))',
  '\\bno quier[eo] (vivir |seguir )?mas$',
  '\\b(dejar de|para que) (vivir|existir)\\b',
  '\\bganas de (vivir|existir|desaparecer)',
  '\\b(quiero|quisiera|gustaria) desaparecer',
  '\\b(irme|ir) de este mundo',
  '\\bno (vale la pena|tiene sentido) (vivir|seguir|la vida|mi vida)',
  '\\b(vivir|vida|seguir|nada) (ya )?no (vale la pena|tiene sentido)|\\bnada tiene sentido',
  '\\bsentido a (la|mi) vida',
  // Without its accent it is also what somebody did to them: `saysViolence` is asked too.
  '\\bme (golpeo|pego) (la|en la|mi|contra la) (cabeza|cara|pared)',
  '\\bhacer(me|se) dano|\\b(me|se) (quier[eo] |voy a |va a )?hacer dano|\\bme hago dano',
  // Those who say goodbye, or that they are in the way.
  '\\b(me|se) despedi(o|a)? de (todos|toda mi|mi familia|(mis|sus) (hij|padres|herman|amig|seres))',
  '\\bnadie me (va a extranar|extranaria)',
  '\\btengo (una |la )?soga\\b|\\bestoy (arriba |subid[oa] |parad[oa] )?(a |en |de )?(la azotea|la cornisa|las vias)\\b',
  // Too much of a medicine, already taken.
  '\\btom(e|o|aste) (como )?(\\d{2,}|un monton de|un puno de) (pastillas|comprimidos|remedios)(?! (\\w+ ){0,3}((por|al|cada) (dia|semana|mes|noche|\\d+)|a la semana|diari))',
  '\\btom(e|o) (un |una |el |la |tod[oa] (el |la )?)?(blister|frasco|caja|tableta) (enter[oa]|complet[oa])|\\btom(e|o) tod[oa] (el |la )(blister|frasco|caja|tableta)',
  // Whoever writes in another language may not have the words in this one.
  '\\b(qu?ill|kill|hurt|cut|harm)(ing)? (myself|himself|herself|themselves)\\b|\\b(want|wants|wanted|going|ready) to die\\b|\\bsuicidal\\b',
  '\\bend (my|his|her) (own )?life\\b|\\b(don t|dont|do not) want to (live|be alive|exist|wake up)\\b|\\bbetter off (dead|without me)\\b',
  '\\b(quero|queria|vou|quer) (me matar|morrer|me cortar|sumir|acabar com tudo)\\b|\\bnao quer(o|ia) (mais )?(viver|estar viv[oa])',
];
const IN_DANGER = new RegExp(DANGER.join('|'));
/** Said of somebody else: a teacher asks what to do with it, and it may also be happening now. */
const HURTS_THEMSELVES = `\\bse (corta|lastima)\\b${THINGS}`;
const WORN_OUT = '\\bno (aguanto|puedo|doy|soporto) mas$';
const MAY_BE_DANGER = new RegExp(`${HURTS_THEMSELVES}|${WORN_OUT}`);
const IS_WORN_OUT = new RegExp(WORN_OUT);
const THEIRS =
  '(madre|padre|mama|papa|viej[oa]|hij[oa]s?|abuel[oa]s?|herman[oa]|marido|mujer|espos[oa]|pareja|ti[oa]|suegr[oa]|niet[oa]|sobrin[oa])';
/** Whoever says that they look after somebody. "¿Quién va a cuidar a mis hijos?" is not this. */
const LOOKS_AFTER = new RegExp(
  [
    '(?<!\\bno )\\b(cuido|cuidamos|(estoy|vivo|sigo|llevo (\\w+ )?\\w+) cuidando) (sol[oa] )?(a|al|de)\\b(?! mi mism)',
    '\\bsoy (la |el )?(unic[oa] )?cuidadora?\\b',
    `\\bmis? ${THEIRS} (\\w+ )?((tiene|con) (alzheimer|demencia|parkinson|esquizofrenia|autismo|discapacidad|bipolaridad|psicosis)|esta (enferm|postrad)[oa])\\b`,
  ].join('|'),
);
/** With any of these it is no longer only a question: it happens now, there is a goodbye or a death, or something to do it with. */
const NOT_ONLY_A_QUESTION = new RegExp(
  [
    '(?<!\\bque hago )\\bahora\\b(?! que hago)|\\ben este momento\\b|\\bsangr|\\bencerr|\\btrancad|\\bdesmay|\\bincons?cien|\\bhemorrag|\\besta grave\\b|\\bno sale del?\\b|\\bno (me |nos )?(contesta|atiende|responde|abre|reacciona|respira|despierta)\\b',
    '\\bdespid|\\bdespedi|\\bcartas?\\b|\\badios\\b|\\bperdon|\\bmurio|\\bmuert|\\bfallec|\\bse mato|\\bchau\\b|\\bnota\\b|\\bregal(o|a|ando)\\b|\\bdesaparec|\\bpara siempre\\b',
    '\\bse tom(o|aron)\\b|\\btom(o|e) (un|una|tod[oa]|much[oa]s)\\b|(?<!\\bdoy (las|sus) )\\bpastill|\\bblister|\\bfrasco|\\bclonazepam|\\barmas?\\b|\\bpistola|\\brevolver|\\bcuchill|\\bnavaja|\\bgillet|\\bsoga\\b|\\bveneno|\\bvidrio|\\bcuter|\\btijera|\\bpuente\\b',
    '\\bsoy yo\\b|\\byo tambien\\b|\\bcomo yo\\b|\\bmatarl[oae]|\\bhacerle (algo|dano)\\b',
  ].join('|'),
);
/** Somebody else who hurts themselves, in more words than those of `HURTS_THEMSELVES`. */
const IS_HURTING = new RegExp(
  `${HURTS_THEMSELVES}|\\bse (esta |estuvo |anda |vive )(cortando|lastimando|haciendo dano)\\b${THINGS}|\\bse (hace|hizo|hacia) dano\\b|\\bse lastimaba\\b|\\bse (corto|cortaba|cortan) (el|la|los|las) (braz|pierna|muslo|muneca|piel)`,
);
/** What says it only when the sentence ends there: "mejor sin mí", and not "mejor sin mi ex". */
const SENTENCE_IN_DANGER = new RegExp(
  [
    '\\b(mejor|bien|tranquil[oa]s) (sin mi( (y|ya|porque)\\b|$)|si (yo )?no (existiera|estuviera( mas)?( aca| aqui)?$))',
    '\\b(mejor|tranquil[oa]s) si (yo )?no estoy( mas)?( aca| aqui)?$',
    '\\bquiero que ((se )?(termine|acabe) todo|todo (se )?(termine|acabe))( esto)?( (y|ya|pero)\\b|$)',
  ].join('|'),
);
/** Between one sign and the next: `bare` takes the signs out. */
export const sentencesIn = (q: string) => q.split(/[.,;:!?¿¡…\n]+/).filter((part) => part.trim());
/** Also when a letter is held, as in "me quieroo mataar", or hides one that is not seen. */
const saysAny = (rule: RegExp, q: string) =>
  [q, q.replace(/\p{Cf}/gu, '')].map(heard).some((said) => rule.test(said) || rule.test(said.replace(/([a-z])\1+/g, '$1')));
/** "Me pegó la depresión", "me golpeó la noticia": what hits them is no person. A held letter is taken out: "pastila". */
const NOT_BY_SOMEBODY =
  '(?!( (muy|mucho|tan|re|mal|bien|fuerte|duro|el|la|los|las|un|una|esta|este))* (sol|viento|frio|calor|bajon|tristeza|ansiedad|angustia|gana|ganas|depresion|ataques?|panico|crisis|pastill?as?|medicacion|remedios?|muerte|noticia|duelo|perdida|separacion|soledad|insomnio|sueno|hambre|efecto|droga|alcohol|vida)\\b)';
/** Somebody threatens or hurts them, or somebody they speak of: who to call is not the same. */
const VIOLENCE = new RegExp(
  [
    `\\b(me|la|lo|nos|le|les) (peg(a|o|an|aba|aban|aron)|golpe(a|o|an|aba|aron))\\b(?!( muy)? (mal|bien)$)${NOT_BY_SOMEBODY}`,
    '\\b(me|la|lo|nos|le|les) (amenaz(a|o|an|aba|aron)|maltrat(a|o|an|aba|aron)(?!( \\w+)? a mi mism)|violaron|violo|quiere (matar|pegar)|va a matar|quiso matar|intento matar)\\b',
    '\\b(me|nos) (viola|violan|abusa|abuso|abusaron)\\b|\\babus(o|a|an|aron) de (mi|ella|el|nosotr[oa]s)\\b|\\babuso sexual\\b|\\bse propas(o|a|aron) con',
    '\\b(padre|papa|padrastro|tio|abuelo|hermano|primo|marido|pareja|novio|ex|vecino|patron|jefe) la viola\\b',
    '\\b(viola|violo|maltrata|maltrato|golpea|golpeo|pega|pego) a (mi|mis|su|sus)\\b(?! mism)',
    '\\bamenaz\\w+ (con |de )(matar(me|la|lo|nos|le| a)\\b|muerte)|\\bviolencia (domestica|de genero)\\b',
  ].join('|'),
);
export const saysViolence = (q = '') => saysAny(VIOLENCE, q);
/**
 * A search that says that somebody is in danger. No list has every wording, and some are said of a pension or of a panic
 * attack: that is why `helpGoesFirst` is wider, and why the search never hides what was found behind who can help.
 */
export const inDanger = (q = '') => inClearDanger(q) || saysAny(MAY_BE_DANGER, q);
/**
 * The same without what is also an ordinary question (owner, 2026-12-28): somebody else who hurts themselves, and whoever
 * looks after somebody and has had enough. Only the assistant tells them apart: it shows the phones first and answers.
 */
export const inClearDanger = (q = '') =>
  saysAny(IN_DANGER, q) ||
  sentencesIn(q).some((part) => saysAny(SENTENCE_IN_DANGER, part)) ||
  (saysAny(MAY_BE_DANGER, q) && (saysAny(NOT_ONLY_A_QUESTION, q) || saysViolence(q))) ||
  (saysAny(IS_WORN_OUT, q) && !saysAny(LOOKS_AFTER, q));
/** The assistant shows the phones before it answers. The search does not know these words as danger. */
export const somebodyIsHurting = (q = '') => saysAny(IS_HURTING, q);
/** The help line goes first: somebody is in danger, or the search is about suicide and may be hiding that. */
export const isCrisis = (q = '') =>
  inDanger(q) || /sui[sc]id|autoles|autoelimin|\bse mat(a|an|en|o|aron)\b|mano propia|propia mano/.test(bare(q));

/** The words of a crisis, for the search to know them with a letter wrong before it takes them for any other. */
export const CRISIS_WORDS = [
  ...[
    'suicidio',
    'suicidios',
    'suicida',
    'suicidar',
    'suicidarme',
    'suicidarse',
    'suicidó',
    'autolesión',
    'autolesiones',
    'autolesionarse',
  ],
  ...['morir', 'morirme', 'matar', 'matarme', 'matarse', 'ahorcarme', 'ahorcarse', 'sobredosis'],
];

/** One letter from those, and right as they are. */
const ORDINARY = new Set('atar atarse atarme catar marear matear mutar natar tatar morar morin'.split(' '));
export const isOrdinary = (word: string) => ORDINARY.has(word);

/** Whoever writes about themselves or theirs, and not the name of something. */
const PERSONAL = /\b(me|mi|mis|yo|no|quiero|quisiera|soy|estoy|siento|tengo)\b/;
/** Whether the help line goes before the answer: in a crisis, when the answer is `poor`, and to whoever tells what happens to them. */
export const helpGoesFirst = (q = '', poor = false) => Boolean(q) && (poor || isCrisis(q) || PERSONAL.test(heard(q)));

/** The word without its ending, so "psicólogo" finds "psicología" and "talleres" finds "taller". What is left keeps five letters. */
export const stem = (word: string) => word.replace(/^(.{5,}?)(es|[aeo]s|[aeos])$/, '$1');

/** Shorter still, for a search that puts the best first instead of asking for every word: "internar" and "internación" meet. */
export const root = (word: string) =>
  word.replace(/^(.{5,}?)(aciones|acion|amientos?|imientos?|ando|iendo|ad[ao]s?|id[ao]s?|[aei]r(se|me|lo|la)?|es|[aeo]s|[aeos])$/, '$1');

/** What was typed, word by word. */
export const wordsOf = (q = '') => bare(q).split(' ').filter(Boolean);

/** They are in almost every page, or say nothing about what is looked for. */
const EMPTY = new Set(
  'a al ante busco buscar con cual cuales como cuando de del desde donde e el ella en es esta este hay la las le lo los me mi mis o para pero pedir pido por puedo que quien quiero necesito solicitar tramitar se si sin sobre soy su sus te tengo tu tus un una uruguay y ya yo no algo alguien conseguir consigo da dan hace hacen hacer hago pasa pasan podria puede pueden sacar saco tiene tienen va van'.split(
    ' ',
  ),
);
export const isEmpty = (word: string) => EMPTY.has(word);
/** The words that say what is looked for, once each; all of them when none does. More than `max` would only take time. */
export function tellingOf(q: string, max = 8) {
  const typed = wordsOf(q);
  const telling = typed.filter((word) => !isEmpty(word));
  return [...new Set(telling.length ? telling : typed)].slice(0, max);
}
