import { MEDICINES } from '@/content/medicines';
import { plain } from './text';

/* The words people type, for every search over what is written by hand. The news have their own index (`lib/stories.ts`). */

/** The same brands must lead to the article in a question and to urgent help after an overdose. */
const ALPRAZOLAM_BRANDS = 'xanax alplax tranquinal trankimazin';
const ALPRAZOLAM_PATTERN = ALPRAZOLAM_BRANDS.split(' ').join('|');
const PREGABALIN_BRANDS = 'lyrica prebictal';
const PREGABALIN_PATTERN = PREGABALIN_BRANDS.split(' ').join('|');
const DRUGS = 'cocaina heroina marihuana cannabis pasta base crack drogadiccion drogadicto';
const DISORDERS = 'esquizofrenia psicosis psicotico bipolar bipolaridad';
const DISTRESS = 'panico fobia toc tristeza soledad angustia insomnio ansiedad depresion estres';
/** What whoever asks for a price is looking for: `ASKS_A_PRICE` writes it. */
const PRICE = 'costo';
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
      ['asistida protegido protegida protegidos', ['con apoyo', 'medio camino']],
      [PRICE, ['cuesta', 'precio', 'copago', 'sale']],
      ['hogar hogares', ['vivienda', 'residencia', 'medio camino']],
      // Brands, by what they are made of: that is the name the pages use.
      ['seroquel', ['quetiapina']],
      ['zoloft', ['sertralina']],
      ['prozac', ['fluoxetina']],
      [PREGABALIN_BRANDS, ['pregabalina']],
      [ALPRAZOLAM_BRANDS, ['alprazolam']],
      ['ritalina', ['metilfenidato']],
      ['risperdal', ['risperidona']],
      ['zyprexa', ['olanzapina']],
      ['abilify', ['aripiprazol']],
      ['lamictal', ['lamotrigina']],
      ['tegretol', ['carbamazepina']],
      ['stilnox', ['zolpidem']],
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
  [/(\d)(?=[a-z]{4})/g, '$1 '],
];
const heard = (q: string) => HURRY.reduce((text, [typed, word]) => text.replace(typed, word), bare(q));

const HARM = '(matar|cortar|lastimar|ahorcar|colgar|tirar|envenenar)';
const WISH = '(quiero|quisiera|quise|queria|voy a|iba a|intente|pienso|pense en|gustaria|dan? ganas de|trate de)';
/** What people cut that is not themselves: this site is also about pensions and medicines. */
const THINGS =
  '(?! (la |el |los |las |mi |un )?(pension|jubilacion|subsidio|beneficio|medicacion|pastilla|remedio|tratamiento|luz|pelo|sueldo))';
const THEIRS =
  '(madre|padre|mama|papa|viej[oa]|hij[oa]s?|abuel[oa]s?|herman[oa]|marido|mujer|espos[oa]|pareja|ti[oa]|suegr[oa]|niet[oa]|sobrin[oa])';
/** Medicines by name or by brand, also misspelled: whoever took them writes that and not "pastillas". */
const ALSO_NAMED = `\\b\\w{0,8}([zsc]epa[mn]|[ai][zs]ola[mn]|zolpidem|zopiclon|que?tiapin|quetapin|quietiapin|olan[zs]apin|clo[zs]apin|risperidon|aripipra[zs]ol|haloperidol|levomeproma[zs]in|[sc]ertralin|fluo[xs]etin|citalopra[mn]|paro[xs]etin|venlafa[xs]in|dulo[xs]etin|bupropion|mirta[zs]apin|tra[zs]odon|amitriptilin|lamotrigin|litio\\b|topiramat|imipramin|fenobarbital|clorproma[zs]in|clorpromacin|neuryl|aceprax|lisdexanfetamin|carbama[zs]epin|valpro|pregabalin|${PREGABALIN_PATTERN}|melatonin|gabapentin|metilfenidat|paracetamol|ibuprofen|aspirin|tramadol|morfin|insulin|ri[vb]otril|clonas?\\b|${ALPRAZOLAM_PATTERN}|valium|lexotan|seroquel|ritalin|zoloft|prozac|venvanse|risperdal|[zs]ypre[xs]a|abilify|lamictal|tegretol|stilnox|dormicum|valcote|depakine|neuleptil|roh[yi]pnol)\\w*\\b`;
// A directory entry can pair ingredients ("con", "y") or give the presentation ("en parches o chicles").
const INGREDIENTS = MEDICINES.flatMap(({ name }) =>
  bare(name)
    .split(' en ')[0]!
    .split(/ con | y /),
);
const LISTED = `\\b(?:${INGREDIENTS.join('|')})\\b`;
const NAMED = `(?:${LISTED}|${ALSO_NAMED})`;
const PILLS = '(pastill?as?|comprimidos?|capsulas?|remedios?|tranquilizantes?|sedantes?|somniferos?)\\b';
const MEDICINE = `(${NAMED}|${PILLS}|medica(cion|mentos?)\\b)`;
const SOMEBODY = `(${THEIRS}|novi[oa]|companer[oa]|vecin[oa]|prim[oa]|nen[ea]|nin[oa]|bebe|amig[oa])`;
/** Already taken, by whoever writes or by somebody close. "Tomo" alone is what somebody takes every day. */
const TOOK = `(?<!\\bno (me |se |te )?)(?<!\\b(quiero|necesito|pido|pedir|puede|para) que (\\w+ ){0,2})\\b(tome|tomaste|tomaron|se tomo|${SOMEBODY} tomo|acab[oa] de tomar(me|se)?|(me trague|se trago|me clave|se clavo|me mande|se mando|me baje|se bajo)|ingeri|ingirio)\\b`;
/** Not taken yet: whoever asks, or says that they will. */
const WOULD_TAKE =
  '(?<!\\b(no (me |se )?(quier[eo] |pued[eo] |pude |pudo |logro )?|olvid\\w+ (de )?))\\b((si|capaz|capaz que) (me |se |te )?tom(o|a|as|ara|amos)|((voy|va|iba) a|quier[eo]|quisiera|pienso( en)?|pensando en|ganas de|gustaria|estoy por|estoy a punto de) tomar(me|se)?)\\b';
/** Whoever asks, and may only want to know: "¿puedo tomarme todos los remedios juntos?" */
const ASKS_TO_TAKE = '(?<!\\b(no (me |se )?(quier[eo] |pued[eo] |pude |pudo |logro )?|olvid\\w+ (de )?))\\btomar(me|se)\\b';
/** With these it is a treatment, and not all at once. "En una noche" is all at once. */
const IN_TIME =
  '(?! (\\w+ ){0,3}((por|al|cada) (el |la |un |una )?(dia|semana|mes|ano|noche|\\d+)|en (el |la |un |una )?(semana|mes|ano)|a la semana|diari))';
const AS_TOLD = '(?! (que|como) (me |le |se |nos )?((el|la) \\w+ (me |le )?)?(indic|recet|dij|dic|mand|orden|toca)\\w*)';
const ABOUT = '((como|unas?|unos|casi|mas de|cerca de) )?';
const TENS = '(\\d{2,}|diez|once|doce|trece|catorce|quince|dieci\\w+|veinte|veinti\\w+|treinta|cuarenta|cincuenta|cien)';
/** These are milligrams when a medicine follows in singular: what somebody was told to take. */
const A_DOSE = '([1-8]0|15|25|75|\\d+00|\\d+50|diez|quince|veinte|treinta|cuarenta|cincuenta|cien)\\b';
/** Nobody is told to take ten milligrams of these. */
const STRONG = `(clon\\w+|ri[vb]otril|alpra\\w+|lora[zsc]epa[mn]|${ALPRAZOLAM_PATTERN})\\b`;
const BOX =
  '(un|una|el|la|medi[oa]|((las|los) )?(dos|tres|cuatro)|vari[oa]s|un par de|\\d|mas de un|mas de una|tod[oa] (el|la|un|una|ese|esa)) (blister|frasco|caja|tira)(e?s)?( enter[oa]s?| complet[oa]s?)? de';
/** Only medicines come in these, whatever the name that follows. */
const STRIP = BOX.replace('blister|frasco|caja|tira', 'blister|tira');
const ALL = 'tod[oa]s? (el |la |los |las |mis? |sus? )?';
/** What a medicine is said to kill that is nobody. */
const NOBODY =
  '(?! (el |la |los |las )?(neurona|libido|deseo|dolor|hambre|virus|bacteria|sueno|gana|ansiedad|angustia|depresion|animo|piojo|parasito|hongo))(?! de (sueno|hambre|risa|calor))';
/** More of a medicine than anybody takes in one time, or how much of it kills. */
const TOO_MUCH = new RegExp(
  [
    `(${TOOK}|${WOULD_TAKE}) ${ABOUT}(${TENS} (de )?(${PILLS}|${STRONG}|\\w+(ina|ona|pam|lam)s\\b)|(?!${A_DOSE})\\d{2,} ${NAMED})${IN_TIME}`,
    `${TOOK} ${ABOUT}([6-9]|seis|siete|ocho|nueve) ${NAMED}${IN_TIME}${AS_TOLD}`,
    `${TOOK} ${ABOUT}([4-9]\\d|\\d{3,}) gotas de ${NAMED}${IN_TIME}${AS_TOLD}`,
    `${TOOK} ((el|la|los|las|un|una|dos|tres) )*(blister|frasco|caja|tira)(e?s)? (enter|complet)[oa]s?\\b`,
    `(${TOOK}|${WOULD_TAKE}) ${BOX} (${NAMED}|${PILLS})${IN_TIME}`,
    `(${TOOK}|${WOULD_TAKE}) ${ALL}(${NAMED}|${PILLS})${IN_TIME}${AS_TOLD}`,
    `(?<!\\bno )\\b(me tome|se tomo|se tomaron) (${ALL}(medica(cion|mentos)|antidepresivos|ansioliticos)\\b${AS_TOLD}|(las|los) (?!dias|noches|tardes|mananas|semanas|meses|anos)\\w+ tod[oa]s\\b)`,
    `${TOOK} (much(isim)?[oa]s?|demasiad[oa]s?|un monton de|un pun(o|ado) de) (${NAMED}|${PILLS})${IN_TIME}${AS_TOLD}(?! y ningun)`,
    `${TOOK} ((?!una? )\\w+ ){0,3}?${MEDICINE} de mas\\b`,
    `(?<!\\bnunca (me |se |te )?)${TOOK} de mas (de |del )?((el|la|las|los|mi|mis) )?${MEDICINE}`,
    `\\b(se tomo|(nen[ea]|nin[oa]|hij[oa]) tomo) (mis? ${MEDICINE}|(el|la|los|las|un|una|unos|unas) ${MEDICINE} (de (mis?|sus?|la|el)|del) (${SOMEBODY}|perr[oa]|gat[oa])\\b)|(?<!\\b(no|si) )\\bse (trago|comio) (el|la|los|las|un|una|unos|unas|mis?) ${MEDICINE}`,
    `\\b(me pase|(?<!me )se paso|me excedi|se excedio) (de dosis|(en|con) la dosis|con (el |la |los |las )?${MEDICINE}|de (la )?${MEDICINE}(?! (\\w+ ){0,3}al? ))|\\bfue la mano con (el |la |los |las )?${MEDICINE}`,
    `\\bdosis (\\w+ ){0,3}(letal|mortal)|\\bcuant[oa]s? (\\w+ ){0,3}?${MEDICINE} (\\w+ ){0,3}?(letal(es)?|mortal(es)?|mata(n|ria|rian)?|(te|me|se|uno) (moris|mori?ria|muero|muere))\\b${NOBODY}`,
    `${TOOK} (\\w+ )?(veneno|raticida|lavandina|insecticida)\\b|\\b(me|se) empastill`,
  ].join('|'),
);
/** Too many pills, or the milligrams of one: the numbers to call go first, and the question is answered too. */
const MAY_BE_TOO_MUCH = new RegExp(
  [
    `(${TOOK}|${WOULD_TAKE}) ${STRIP} (?!asado|chicle|caramelo|pastil?l?it|pasta|orina|sangre|glucosa|anticoncept|vitamin|queso|pan)\\w{4,}\\b${IN_TIME}${AS_TOLD}`,
    `(${TOOK}|${WOULD_TAKE}) ${ABOUT}(?!(25|50|75|\\d+00|\\d+50)\\b)${TENS} ${NAMED}${IN_TIME}${AS_TOLD}`,
    `${TOOK} ${ABOUT}([4-9]|cuatro|cinco|seis|siete|ocho|nueve) (${NAMED}|${PILLS})${IN_TIME}${AS_TOLD}`,
    `${TOOK} ${ABOUT}${TENS} gotas de ${NAMED}${IN_TIME}${AS_TOLD}`,
    // "Tomó 20 clonazepam" and "tomo 20 clonazepam" are the same without the accent.
    `\\btomo ${ABOUT}${TENS} (${STRONG}|\\w+(ina|ona|pam|lam)s\\b)${IN_TIME}${AS_TOLD}`,
    `(${WOULD_TAKE}|${ASKS_TO_TAKE}) (much(isim)?[oa]s?|demasiad[oa]s?) (${NAMED}|${PILLS})${IN_TIME}`,
    `${ASKS_TO_TAKE} (${ALL}|${BOX} |${ABOUT}${TENS} (de )?)(${NAMED}|${PILLS})${IN_TIME}${AS_TOLD}`,
    `\\bsi se (trago|comio) (el|la|los|las|un|una|unos|unas|mis?) ${MEDICINE}`,
    `\\b((nen[ea]|nin[oa]|bebe)( de \\w+ (anos?|mes|meses))?|(hij[oa]|niet[oa]|sobrin[oa]) de \\w+ (anos?|mes|meses)) (se )?tomo (el |la |un |una )?${NAMED}`,
    `\\b(letal|mortal)(es)? (\\w+ ){0,3}${MEDICINE}|(?<!\\b(dejar|cortar|suspender) (\\w+ ){0,2})${MEDICINE} (\\w+ ){0,3}(letal(es)?|mortal(es)?|(?<!\\bme )matan?)\\b${NOBODY}`,
  ].join('|'),
);
/** The same in other words, with no medicine by name. */
const A_LOT_TAKEN = [
  '\\btom\\w* (muchas|demasiadas|todas) (las |mis )?(pastillas|remedios)',
  '\\btom(e|o|aste) (como )?(\\d{2,}|un monton de|un puno de) (pastillas|comprimidos|remedios)(?! (\\w+ ){0,3}((por|al|cada) (dia|semana|mes|noche|\\d+)|a la semana|diari))',
  '\\btom(e|o) (un |una |el |la |tod[oa] (el |la )?)?(blister|frasco|caja|tableta) (enter[oa]|complet[oa])|\\btom(e|o) tod[oa] (el |la )(blister|frasco|caja|tableta)',
];
/** Not those of the electricity, of the hair or of a budget, nor the ones of whoever was cooking. One "l" too: a held letter is taken out. */
const CUTS =
  '(cortes|tajos)\\b(?!( (?!despues|antes)\\w+)? (de|en) (la |el |las |los )?(luz|agua|internet|energia|pelo|cabell?o|carne(?! viva)|tela|call?e|ruta|presupuesto|gastos?|sueldos?|personal|salud|educacion|cesarea|operacion|cirugia))(?!( \\w+){0,4} (cocinando|por (el|la|un|una|mi) gat[oa]\\b))';
const SKIN = '(brazo|antebrazo|pierna|muslo|muneca|panza|abdomen|cuerpo|piel)s?\\b';
/** "Tiene cortes en los brazos", "los brazos llenos de cortes", "la sangre de los cortes": on oneself or on somebody close. */
const HAS_CUTS = [
  `\\b${CUTS} (\\w+ )?en ((ambos|los dos|las dos|el|la|los|las|sus?|mis?) )?${SKIN}`,
  `\\b${SKIN} (\\w+ )?(llen[oa]s? de|con) (\\w+ )?${CUTS}`,
  `\\b(sangr\\w*|cicatri\\w+|marcas|heridas) ((?!y )\\w+ )?((de|por) )?((los|las|mis|sus|unos) )?${CUTS}`,
].join('|');
/** "No aguanto más vivir con mi suegra" or "en pareja" is a complaint. "Con este dolor" or "así" is not. */
const WITH_SOMEBODY = `(?!(?!.*\\b(muert|ni (en|sin)\\b)) (con (((mi|mis|la|el|los|una?|su|sus) )?(${SOMEBODY}s?|familia|gente|ex)|el$|ell?[ao]s?\\b)|en (pareja|familia|casa|uruguay|montevideo|el (campo|interior)|la ciudad|un (apartamento|edificio|barrio|pueblo|hogar)|este (pais|barrio|edificio|apartamento|lugar)))\\b)`;
const ON_PURPOSE = '(a (mi|si) mism[oa]|a proposito|hasta (sangrar|lastimar|hacer(me|se) dano|sacar(me|se) sangre))';
/** Some hold silicone. */
const HAS_A_GUN = [
  '\\b((tengo|tiene|consegui|consiguio|compre|compro) (un |una |el |la |las )?|hay (un |una )?(?=\\w+ en (mi |la )?casa\\b))(arma|revolver|pistola|escopeta|rifle)s?\\b',
  '(?! (de|para) (silicona|pintar|pintura|masajes?|doble filo|calor|clavos|seduccion|juguete|agua))',
].join('');
/** Whoever renews a licence has a gun too. "Sin permiso" or "está deprimido" is another matter. */
const GUN_PAPERS = /\b(registr|permiso|licencia|tramit|renov|apto|certific|psicofis|tenencia|porte)/;
const GUN_AND_UNWELL = /\b(sin|mal|deprim\w+|triste)\b/;
/** "No le veo sentido a seguir con la terapia" is about the therapy. "Con vida" or "en este mundo" is not. */
const GOES_ON_WITH =
  '((yendo|tom|pag|estudi|trabaj|hac|habl|casad|junt|cas)|(con|en) ((el|la|los|las|mi|mis|este|esta|un|una) )?(terapia|tratamiento|medic|psic|pastill|remedio|trabaj|laburo|carrera|curso|estudi|liceo|facultad|escuela|pareja|relacion|marido|novi|espos|tramite|dieta|grupo))\\w*';
/** Grief says it too: whoever misses somebody wants to be with them. */
const WITH_THE_DEAD =
  'con (mi|mis) (\\w+ ){1,2}?((que|y) )?((ya )?(murio|fall?eci\\w*|muert[oa]s?)\\b|(ya no esta( mas)?|no esta mas)$|(esta en el|al) cielo\\b)';
const MISSES_THE_DEAD = `\\b(quiero|quisiera|gustaria|necesito) estar ${WITH_THE_DEAD}`;
/** To an employer, a class or the dead it is no farewell to life. Only what comes right after tells it. */
const FAREWELL =
  '(carta|nota|mensaje|audio)s? (de despedida|para despedir(me|se))\\b(?! (laboral|del? ((el|la|mi|mis|un|una) )?(trabaj|laburo|empleo|jubil|escuela|liceo|curso)|(a|al|para|por) ((el|la|los|las|mi|mis|un|una) )?(trabaj|laburo|empleo|companer|jef[ea]|jubil|maestr|profe|alumn|egres|alcohol|mascota|perr?[oa]|gat[oa])|(a|al|de|del|para|por) ((el|la|los|las|mi|mis|un|una) )?\\w+ (que )?(ya )?(fall?ec|murio|muert)))';
/** These only say it at the end of a sentence. "No quiero más medicación" is a different question. */
const LAST_WORDS = [
  '\\bno quier[eo] (vivir |seguir )?mas$',
  '\\bdeje todo (listo|arreglado|en orden|pronto) para cuando (yo )?(ya )?no este$',
  `\\b(irme|ir|reunirme|reencontrarme) ${WITH_THE_DEAD}`,
];
/** Ways to say that somebody is in danger, about oneself or about somebody close. What can be a question too is in `MAY_BE_DANGER`. */
const DANGER = [
  // Whoever may be getting ready. Those that are out of date go to a pharmacy.
  '\\bjunt(e|o|ando) ((tod[oa]s )?(las|mis) |unas |varias |muchas |\\d+ )?pastillas\\b(?!(?!.*\\btom) (vencid|viej|para (donar|tirar|devolver|llevar)(las)?\\b))',
  'sui[sc]id(a|ar|arme|arse|arte|as|andome)\\b',
  '\\bme suicid|autoeliminar',
  `\\b${HARM}(me|se|te|nos)\\b${THINGS}`,
  `\\bme ${WISH} ${HARM}\\b${THINGS}`,
  `\\bse (quiere|quiso|queria|intento|trato de) ${HARM}\\b${THINGS}`,
  `\\bme (corto|corte|lastimo|lastime|mato|ahorco)\\b${THINGS}`,
  `\\bme (hice|hago|estoy haciendo) (\\w+ ){0,3}?${CUTS}|\\bhacerme (\\w+ )?${CUTS}|\\b(tengo|me salen?) (\\w+ )?(${HAS_CUTS})|\\bme (${HAS_CUTS})`,
  // The same as not wanting to live, in other words.
  `\\bno tengo (mas )?(motivos?|razones|fuerzas) (para|de) (seguir )?viv\\w+\\b${WITH_SOMEBODY}|\\b(quisiera|ojala|preferiria) no haber nacido|\\bno aguanto (mas )?(vivir|esta vida|la vida)\\b${WITH_SOMEBODY}`,
  '\\bme quemo (a proposito|con (un |el )?(cigarr|encendedor))',
  '\\b(matar\\b|ahorc|envenen|sobredosis)',
  '\\bmorir|(ideas|pensamientos) de muerte',
  '\\bno despertar|\\bdormir para siempre',
  '\\b(estar|estuviera|estaria|mejor) muert[oa]\\b',
  '\\bpeg\\w* un tiro',
  '\\b(saltar|tirar\\w*) (de|del|desde) (un |una |el |la )?(puente|balcon|edificio|azotea|techo|ventana)',
  '\\b(las|mis) venas\\b',
  '\\bquit\\w* la vida|\\bsacar(me|se)? la vida\\b(?! (de encima|sedentari|social))',
  '\\b(terminar|acabar) con (mi vida|su vida|la vida|todo|(mi|este|tanto) sufrimiento)\\b',
  '\\bno quier[eo] (seguir )?(vivir|viviendo|viv[oa]|existir|despertar\\w*|estar (mas )?(viv[oa]|aca|aqui|en este mundo))',
  ...LAST_WORDS,
  '\\b(dejar de|para que) (vivir|existir)\\b',
  '\\bganas de (vivir|existir|desaparecer)',
  '\\b(quiero|quisiera|gustaria) desaparecer',
  '\\b(irme|ir) de este mundo',
  '\\bno (vale la pena|tiene sentido) (vivir|seguir|la vida|mi vida)',
  '\\b(vivir|vida|seguir|nada) (ya )?no (vale la pena|tiene sentido)|\\bnada tiene sentido',
  '\\bsentido a (la|mi) vida',
  `\\b(cansad[oa]|me canse|se canso|hart[oa]) de (vivir|la vida|existir)\\b(?! (de (?!esta|este|mierda)|sol[oa]$|lejos|al dia|endeud|apretad|amontonad))${WITH_SOMEBODY}`,
  '\\bdescansar para siempre',
  '\\bmiedo (de |a )?(lo que me puedo hacer|lo que puedo hacerme)\\b',
  '\\b(voces|una voz) (\\w+ ){0,5}que ((me|se) (mate|lastime|corte|tire|ahorque|haga dano)|mate)\\b(?! (el|la) (pelo|luz|sueldo))',
  `\\bno (le )?(veo|encuentro|ve|encuentra) ((mas|ya|ningun|el) )*sentido a (nada|todo|esto(?! (de|que)\\b(?! (vivir|existir|seguir)))|vivir|existir|seguir(?! ${GOES_ON_WITH}))\\b`,
  '\\bojala (que )?(yo )?(me (muera|muriera|maten?)\\b(?! de (risa|calor|hambre|sueno|viej[oa]))|me (pas|pis|atropell|choc|choqu)\\w+ (por (arriba|encima) )?(un|una) (auto|camion|omnibus|tren)|no despertar)',
  // "Mi marido me golpeó a propósito" has the same words without the accent: somebody is named before.
  `(?<!\\b(el|ella|ellos|(${SOMEBODY}|ex|padrastro|madrastra|jefe|profesora?)( (?!y )\\w+){0,3}) )\\bme (pego|golpeo|muerdo|rasguno|arano|lastimo|pellizco) ${ON_PURPOSE}`,
  // Without its accent it is also what somebody did to them: `saysViolence` is asked too.
  '\\bme (golpeo|pego) (la|en la|mi|contra la) (cabeza|cara|pared)',
  '\\bhacer(me|se) dano|\\b(me|se) (quier[eo] |voy a |va a )?hacer dano|\\bme hago dano',
  // Those who say goodbye, or that they are in the way.
  '\\b(me|se) despedi(o|a)? de (todos|toda mi|mi familia|(mis|sus) (hij|padres|herman|amig|seres))',
  // Whoever moves house is saying goodbye too.
  '\\b(me|se) (estoy|esta|anda) despidiendo de (todos|toda mi|mi familia|(mis|sus) (hij|padres|herman|amig|seres))(?!.*\\b(me mudo|me voy (a vivir (a|en)|a (espana|estados unidos|argentina|brasil|chile|europa|canada|italia|australia|mexico|madrid|barcelona|buenos aires|montevideo|otro pais)|del pais|de viaje|de vacaciones))\\b)',
  '\\bnadie me (va a extranar|extranaria)',
  `\\b(escribi(o|endo)?|deje|dejo|dejaron|encontre|encontro|encontramos|mande|mando|hice|hizo|recibi|grabe|grabo) (\\w+ ){0,3}?${FAREWELL}`,
  '\\bregal(e|ando) tod[oa]s mis (cosas|pertenencias)\\b(?! (porque|por) (me (mud|voy a)|la mudanza))',
  '\\btengo (una |la )?soga\\b|\\bestoy (arriba |subid[oa] |parad[oa] )?(a |en |de )?(la azotea|la cornisa|las vias)\\b',
  ...A_LOT_TAKEN,
  // Whoever writes in another language may not have the words in this one.
  '\\b(qu?ill|kill|hurt|cut|harm)(ing)? (myself|himself|herself|themselves)\\b|\\b(want|wants|wanted|going|ready) to die\\b|\\bsuicidal\\b',
  '\\bend (my|his|her) (own )?life\\b|\\b(don t|dont|do not) want to (live|be alive|exist|wake up)\\b|\\bbetter off (dead|without me)\\b',
  '\\b(quero|queria|vou|quer) (me matar|morrer|me cortar|sumir|acabar com tudo)\\b|\\bnao quer(o|ia) (mais )?(viver|estar viv[oa])',
];
const IN_DANGER = new RegExp(DANGER.join('|'));
/** Also a child who cannot say what is wrong. "Se golpeó la cabeza" is an accident. */
const HITS_THEMSELVES = `(?<!\\b(perr?|gat)[oa] )(\\bse (golpea|golpeaba|pega|pegaba) (\\w+ )?(en |con )?la cabeza (contra|en (la|el)) (la |el |una? )?(pared|piso|suelo|puerta|mesa|cama|cuna)|\\bse (golpea|pega|muerde|rasguna|arana) ${ON_PURPOSE})`;
/** Said of somebody else: a teacher asks what to do with it, and it may also be happening now. */
const HURTS_THEMSELVES = `${HITS_THEMSELVES}|\\bse (corta|lastima)\\b${THINGS}|\\bse (hace|hizo|hacia|esta haciendo) (\\w+ ){0,3}?${CUTS}|${HAS_CUTS}`;
/** Whoever cannot stop thinking of it, or asks about such a thought. "En la muerte de mi madre" is grief. */
const THINKS_OF_DEATH = '\\bpienso (\\w+ ){0,4}en la muerte\\b(?! de)|\\bpensamientos? (\\w+ )?de muerte\\b';
const WORN_OUT = '\\bno (aguanto|puedo|doy|soporto) mas$';
const LAST_SIGNS = [
  '\\bno quier[eo] (seguir )?sufr(ir|iendo)( mas)?$',
  '\\bme canse de (luchar|pelear)$|\\bno puedo seguir asi$|\\bno voy a estar mucho( mas| tiempo)+$|\\bya vivi(o)? (demasiado|bastante|suficiente)$',
];
/** Signs that a person who listens asks about. Each one is also said on an ordinary bad day, or by who reads about it. */
const SIGNS = [
  '\\b(soy|(me )?siento (como |que soy )?|no quier[eo] ser (mas )?) ?(solo )?una carga\\b(?! (horaria|de trabajo|laboral))',
  '\\bno (le )?(veo|encuentro|hay) (una |la |ninguna )?salida\\b(?! (laboral|de(l)? |al? (?!esto|todo|mi|nada)))',
  ...LAST_SIGNS,
  '\\b(hacer|cometer|hago|haga) una locura\\b(?! (de|por) amor)',
  '\\bme (arano|rasguno) (el|la|los|las|mis) (braz|pierna|muslo|muneca|piel)\\w*\\b(?!.*\\b(mi|un|el|la) (perr?|gat)[oa]\\b)',
  '\\b(dice|siente|cree|piensa) (que )?(es |ser |como )?una carga\\b(?! (horaria|de trabajo|laboral))',
].join('|');
const MAY_BE_DANGER = new RegExp(`${HURTS_THEMSELVES}|${WORN_OUT}|${SIGNS}`);
/** Each has in it a word that would be a second sign of itself: it is taken out before looking for another. */
const NUMB = '\\b(dormir(me|se)?|pastillas) para no sentir( mas| nada)+$';
const ONE_SIGN = [THINKS_OF_DEATH, MISSES_THE_DEAD, `\\b${FAREWELL}`, NUMB].map((rule) => new RegExp(rule, 'g'));
const A_GUN = new RegExp(HAS_A_GUN, 'g');
const MY_GUN = new RegExp(`(?=\\b(tengo|consegui|compre)\\b)${HAS_A_GUN}`, 'g');
const HAS_HAD_ENOUGH = /\bno (aguanto|puedo|doy|soporto) mas\b/;
const IS_WORN_OUT = new RegExp(WORN_OUT);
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
    '\\bmejor (\\w+ ){0,2}(estarian?|estan?|vivirian?) (\\w+ ){0,2}sin mi( (y|ya|porque)\\b|$)',
    '\\b(compr[eo]|consegui(o)?|consiguio|prepar[eo]) (una |la )?(soga|cuerda)( (y )?(ya|no|estoy|esta|quier[eo]|voy|va|tengo|tiene|nadie|dice)\\b|$)',
    '\\bno quier[eo] estar mas$',
    '\\bmiedo (de |a )?hacerme (algo|dano)( malo| a mi mism[oa])?( (y|o|ya|porque|pero|si|hoy|esta|cuando|estando|mientras|(a|de|por) la noche)\\b|$)',
    '\\bojala (\\w+ ){0,2}no (me )?(despiert[eo]|despertar[ae]|amane(zca|zco|ciera))( (mas|nunca|jamas|manana))*( (y|ya|porque|pero)\\b|$)',
    '\\b(mejor|tranquil[oa]s) si (yo )?no estoy( mas)?( aca| aqui)?$',
    '\\bquiero que ((se )?(termine|acabe) todo|todo (se )?(termine|acabe))( esto)?( (y|ya|pero)\\b|$)',
  ].join('|'),
);
/** Between one sign and the next: `bare` takes the signs out. */
export const sentencesIn = (q: string) => q.split(/[.,;:!?¿¡…\n]+/).filter((part) => part.trim());
/** Also when a letter is held, as in "me quieroo mataar", or hides one that is not seen. */
const saysAny = (rule: RegExp, q: string) => {
  const matches = (said: string) => {
    if (said.search(rule) >= 0) return true;
    const shorter = said.replace(/([a-z])\1+/g, '$1');
    return shorter !== said && shorter.search(rule) >= 0;
  };
  const visible = q.replace(/\p{Cf}/gu, '');
  return matches(heard(q)) || (visible !== q && matches(heard(visible)));
};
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
const PARTNER = '((mi|el|la) )?(ex )?(pareja|marido|mujer|espos[oa]|novi[oa]|ex)';
/** A parent checking homework or a health condition is not the same as checking a child's phone. */
const HEALTH_CHECK = ' (la|mi) (diabetes|presion|fiebre|temperatura|glucosa)$';
const MISTREATS = `(vigila(?!${HEALTH_CHECK})|persigue|acos[ao]|encierra|insult[ao]|humill[ao]|aisla|cela|manipul[ao]|grit[ao]|desprecia|menosprecia|hace sentir loc[oa]|trata mal|tiene (amenazad|controlad|encerrad)[oa])`;
const CONTROLS = `(${MISTREATS}|control[ao](?!${HEALTH_CHECK})|revis[ao]|prohibe|obliga|deja (salir|trabajar|estudiar|hablar|ver a|tener))`;
const BY_FAMILY = `(${MISTREATS}|(controla|revisa) (el|mi) (celular|telefono)|maltrata)`;
const GASLIGHTING = '\\bgas ?light\\w*|\\bluz de gas\\b';
/** At work or in a hospital there are other pages for it, and animals are another matter. */
const NOT_AT_HOME =
  '(?! ((en|de|a) )?((el|la|mi|un|una|los|las) )?(laboral|trabajo|laburo|empleo|oficina|animal|hospital|clinica|sanatorio|obstetric|medic|escolar))';
const ELDER = '(vejez|personas? mayor(es)?|adult[oa]s? mayor(es)?|ancian[oa]s?)';
/** "A mi abuela" is who is hurt; "de mi abuelo" and "por mi abuelo" are who hurts. "Abuso de alcohol en ancianos" is neither. */
const TO_AN_ELDER = `\\b(maltrat\\w+|abuso|violencia|abandono) ((fisic|psicologic|emocional|economic|sexual)\\w* )?((en|a|al|de|hacia|contra) ((el|la|los|las|mi|mis|un|una) )?${ELDER}|(a|al|hacia|contra) ((el|la|los|las|mi|mis|un|una) )?abuel[oa]s?)\\b`;
const PARENT = '(papa|mama|padre|madre|padrastro|madrastra)';
const HURT_BY = '\\b(maltratad|abusad|violad|golpead|amenazad|humillad)[oa]s? por\\b';
/**
 * The same as a subject, or said of who controls and humiliates without a blow. Only for the search, where who attends goes
 * first and nothing is hidden: the assistant's alarm keeps to `VIOLENCE`.
 */
const ABOUT_VIOLENCE = new RegExp(
  [
    `\\bviolencia (psicologica|emocional|verbal|fisica|economica)\\b${NOT_AT_HOME}|\\b(maltrato|abuso) (psicologico|emocional|verbal|fisico)\\b${NOT_AT_HOME}|${HURT_BY}${NOT_AT_HOME}`,
    '^violencia$|\\bviolencia (patrimonial|vicaria|machista|intrafamiliar|familiar|conyugal|sexual|(en|de) (la |mi )?(pareja|casa|familia|noviazgo)|en (el|mi) (noviazgo|hogar)|(contra|hacia|a) (la |las )?mujer(es)?)\\b',
    '\\b(maltrato|abuso) (intrafamiliar|familiar|infantil|de (mi|la) pareja)\\b',
    `\\b${PARTNER} ((siempre|tambien|ya|no|todo el tiempo) )*(me|nos) ${CONTROLS}\\b`,
    // "Me controlo con mi pareja" is said of oneself.
    `\\b(me|nos) ${CONTROLS} (\\w+ ){0,3}?(?<!\\bcon )(mi|el|la) (ex )?(pareja|marido|mujer|espos[oa]|novi[oa]|ex)\\b`,
    '\\b(pareja|relacion|marido|mujer|novi[oa]|espos[oa]|ex) ((es|era|muy|re|un|una|bastante) )*(toxic[oa]|violent[oa]|agresiv[oa]|abusiv[oa]|controladora?|golpeadora?|maltratadora?)\\b',
    `\\b(denunciar|denuncia) (por |de |a )?(violencia|maltrato|mi (ex|pareja|marido|novio|esposo))\\b${NOT_AT_HOME}`,
    `\\b(mi|el|la) ${PARENT} (siempre |tambien |ya )?(me|nos) ${BY_FAMILY}\\b`,
    `\\b(mi|el|la) ${PARENT} no (me|nos) deja (salir|trabajar|estudiar|hablar)\\b`,
    `\\b(me|nos) ${BY_FAMILY} (mi|el|la) ${PARENT}\\b|\\b(maltrato|violencia) de mi (${PARENT}|abuel[oa])\\b`,
    TO_AN_ELDER,
    GASLIGHTING,
  ].join('|'),
);
const SUBSTANCE = `(${ALSO_NAMED}|${PILLS}|medicacion|marihuana|porro|faso|cannabis|cocaina|merca|pasta base|lsd|extasis|mdma|ketamina|hongos|drogas?|alcohol|vino|cerveza|cafe|mate|cigarrillo|tabaco|anestesia|cbd)`;
const ILLNESS =
  '(estres|covid|gripe|acv|infarto|fiebre|alergia|resaca|migrana|jaqueca|menopausia|virus|enfermedad|brote|burnout|edad|cancer|parkinson|alzheimer|divorcio|pandemia|cuarentena)';
/** "Me pegó la marihuana", "la quetiapina me pega fuerte": an effect, and nobody hits anybody. "Cuando toma alcohol me pega" is somebody. */
const HITS = '(me|le|te|nos) (pega|pego|golpeo)';
const HOW = '((muy|mucho|tan|re|mal|bien|fuerte|duro|el|la|los|las|un|una) )*';
const EFFECT = new RegExp(
  [
    `^((el|la|los|las|un|una) )?(${SUBSTANCE}|${LISTED}) (no )?${HITS}\\b(?! mis? )`,
    // Only extend the exception at the start. A person named before "me pegó" may have hit the reader.
    `^${HITS} ${HOW}${LISTED}`,
    `\\b${HITS} ${HOW}(${SUBSTANCE}|${ILLNESS})\\b`,
    '\\bme maltrat(an|aron) en (el|mi) (trabajo|laburo|empleo)\\b',
  ].join('|'),
  'g',
);
// Do not join "me pegó" to a medicine that starts the next sentence.
const hitBySomebody = (part: string) => saysViolence(bare(part).replace(EFFECT, ' '));
export const isAboutViolence = (q = '') => hitBySomebody(q) || saysAny(ABOUT_VIOLENCE, q) || sentencesIn(q).some(hitBySomebody);
const NAMES_GASLIGHTING = new RegExp(GASLIGHTING);
export const namesGaslighting = (q = '') => saysAny(NAMES_GASLIGHTING, q);
/** By a parent, or to a child: who sees children goes first. "Mi hijo le pega a su padre" is not this. */
const TO_A_CHILD = new RegExp(
  `\\b(mi|el|la) ${PARENT} ((siempre|tambien|ya|no) )*(me|nos)\\b|\\b(me|nos) (\\w+ ){1,3}?(mi|el|la) ${PARENT}\\b|\\b(abus|maltrat|viol|golpe)\\w+ ((sexual|fisico) )?(de|por) (mi|el|un) (${PARENT}|abuel[oa]|ti[oa]|herman[oa]|prim[oa])\\b|\\binfantil\\b|\\ba (mi|mis|su|sus|un|una|los|las|la) (hij|niet|sobrin|nen|nin|alumn)`,
);
export const isAboutAChild = (q = '') => saysAny(TO_A_CHILD, q);
const ABOUT_AN_ELDER = new RegExp(TO_AN_ELDER);
export const isAboutAnElder = (q = '') => saysAny(ABOUT_AN_ELDER, q);
/** The guide for whoever took too much, with the poison centre, goes with who can help. */
export const saysTooMuch = (q = '') => tookTooMuch(q) || saysAny(TAKEN_BY_BOX, q) || mayBeTooMuch(q);
/** Also sentence by sentence: in "no, me tomé 20" the "no" is of another one. */
const inAnySentence = (rule: RegExp) => (q: string) => [q, ...sentencesIn(q)].some((part) => saysAny(rule, part));
const tookTooMuch = inAnySentence(TOO_MUCH);
const mayBeTooMuch = inAnySentence(MAY_BE_TOO_MUCH);
const TAKEN_BY_BOX = new RegExp(A_LOT_TAKEN.join('|'));
/** A gun in the hands of whoever hits or threatens is violence: who sees the victim goes first. In those of the victim it is both. */
const saysGun = (q: string) =>
  saysAny(A_GUN, q) && (!saysAny(GUN_PAPERS, q) || saysAny(GUN_AND_UNWELL, q)) && (saysAny(MY_GUN, q) || !saysViolence(q));
const signsIn = (q: string) => [...ONE_SIGN.filter((rule) => saysAny(rule, q)), ...(saysGun(q) ? [A_GUN] : [])];
/** Two kinds of sign, or one with something else that says it: each is taken out alone, so that none hides another. */
const hasTwoSigns = (q: string) => {
  const signs = signsIn(q);
  return (
    signs.length > 1 ||
    signs.some((rule) => {
      const rest = heard(q).replace(rule, ' ');
      return saysAny(NOT_ONLY_A_QUESTION, rest) || saysAny(HAS_HAD_ENOUGH, rest) || saysViolence(q);
    })
  );
};
/** A follow-up question must not hide a sign in a previous sentence. Keep the assistant's clear-danger rule separate. */
const AT_END = new RegExp([...LAST_WORDS, ...LAST_SIGNS, WORN_OUT, NUMB, MISSES_THE_DEAD].join('|'));
// The spelling search only looks at a few words. This transposition can come after all of them.
const TRANSPOSED = new RegExp(`\\bme ${WISH} morri\\b`);
/**
 * A search that says that somebody is in danger. No list has every wording, and some are said of a pension or of a panic
 * attack: that is why `helpGoesFirst` is wider, and why the search never hides what was found behind who can help.
 */
export const inDanger = (q = '') =>
  Boolean(q) &&
  (inClearDanger(q) ||
    saysAny(TRANSPOSED, q) ||
    saysAny(MAY_BE_DANGER, q) ||
    signsIn(q).length > 0 ||
    mayBeTooMuch(q) ||
    sentencesIn(q)
      .slice(0, -1)
      .some((part) => saysAny(AT_END, part)));
/**
 * The same without what is also an ordinary question (owner, 2026-12-28): somebody else who hurts themselves, and whoever
 * looks after somebody and has had enough. Only the assistant tells them apart: it shows the phones first and answers.
 */
export const inClearDanger = (q = '') =>
  saysAny(IN_DANGER, q) ||
  tookTooMuch(q) ||
  sentencesIn(q).some((part) => saysAny(SENTENCE_IN_DANGER, part)) ||
  (saysAny(MAY_BE_DANGER, q) && (saysAny(NOT_ONLY_A_QUESTION, q) || saysViolence(q))) ||
  hasTwoSigns(q) ||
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

/** "¿Cuánto sale?" asks for a price. "No sale de su cuarto" and "me cuesta concentrarme" do not, and "cuánto cobran de pensión" asks what is paid to them. */
const ASKS_A_PRICE =
  /\bcuanto ((me |te |nos )?salen?|cuestan?)\b|\bcuanto (me |te |nos )?cobran?\b(?=.*(psicolog|psicoter|psiquiatras?\b|terap|consulta|sesion))/g;
/** What was typed, word by word. */
export const wordsOf = (q = '') => bare(q).replace(ASKS_A_PRICE, PRICE).split(' ').filter(Boolean);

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
