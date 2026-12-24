import { plain } from '@/lib/text';

/** A first, free filter: only what names the subject goes on to be read by the model. */
const SUBJECT =
  /salud mental|salas? de internacion|psiqui|psicolog|psicoter|psicosoc|suicid|autoelimin|autoles|vilardebo|depresi|ansiedad|esquizofren|bipolar|adiccion|consumo problematico|desmanicomial|manicomi|19[.,]?529|neurodiver|\bautis|trastorno|bienestar emocional|\bmusto\b|etchepare/;
const EVERY_MENTION = new RegExp(SUBJECT, 'g');

export const mentionsSubject = (found: { title: string; excerpt: string }) => SUBJECT.test(plain(`${found.title} ${found.excerpt}`));

/** Where `plainText` (already through `plain`) names the subject. */
export const mentionsIn = (plainText: string) => [...plainText.matchAll(EVERY_MENTION)].map((match) => match.index);
