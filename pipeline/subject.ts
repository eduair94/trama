import { clip, plain } from '@/lib/text';

/** A first, free filter: only what names the subject goes on to be read by the model. */
const SUBJECT =
  /salud mental|salas? de internacion|psiqui|psicolog|psicoter|psicosoc|suicid|autoelimin|autoles|vilardebo|depresi|ansiedad|esquizofren|bipolar|adiccion|consumo problematico|desmanicomial|manicomi|19[.,]?529|neurodiver|\bautis|trastorno|bienestar emocional|\bmusto\b|etchepare/;

/** Treatments that a norm can name without naming the subject. */
const TREATMENT =
  /p?sicofarmac|p?sicotrop|antidepresiv|antipsicotic|ansiolitic|benzodiaz|benzodiac|(?:zep|zol)am\b|zolpidem|zopiclon|hipnotic|\btdah\b|lisdexanfetamin|metilfenidat|atomoxetin|sertralin|fluoxetin|citalopram|trazodon|lamotrigin|paroxetin|venlafaxin|duloxetin|bupropion|mirtazapin|vortioxetin|agomelatin|ketamina|escetamina|psilocibin|carbonato de litio|clozapin|olanzapin|quetiapin|risperidon|paliperidon|aripiprazol|haloperidol|lurasidon|cariprazin|brexpiprazol|ziprasidon|amisulprid|levomepromazin|clorpromazin|buspiron|fluvoxamin|clomipramin|amitriptilin|imipramin|disulfiram|acamprosat|naltrexon|metadona|buprenorfin|nicotinic|parches de nicotina|vareniclin|(?:cesacion|dependencia) (?:del )?taba|electroconvuls|estimulacion magnetica/;
const EVERY_MENTION = new RegExp(SUBJECT, 'g');
const ANY = new RegExp(`${SUBJECT.source}|${TREATMENT.source}`);

export const namesTreatment = (text: string) => TREATMENT.test(plain(text));
export const mentionsSubject = (found: { title: string; excerpt: string }) => ANY.test(plain(`${found.title} ${found.excerpt}`));

/** The part of a long text where it first names the subject, with some of what comes before. */
export function aroundSubject(text: string, max: number) {
  // Taking accents and quotes away moves the place by a few letters, which the margin covers.
  const start = Math.max(0, plain(text).search(ANY) - Math.floor(max / 3));
  return `${start ? '…' : ''}${clip(text.slice(start), max)}`;
}

/** Where `plainText` (already through `plain`) names the subject. */
export const mentionsIn = (plainText: string) => [...plainText.matchAll(EVERY_MENTION)].map((match) => match.index);
