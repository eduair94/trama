/** What the running site has been given to work with. */

export const mailReady = () => Boolean(process.env.SMTP_URL && process.env.MAIL_FROM);

/**
 * The postal address every mail shows, as providers ask of whoever writes to a list. It comes in the mail secret
 * (`SMTP_URL` ending in `?postal=`), not in a file: the repository is public and the address belongs to a person.
 */
export const postalAddress = () => URL.parse(process.env.SMTP_URL ?? '')?.searchParams.get('postal') ?? '';

/** Trama pays for a model that answers (`lib/assistant.ts`). Without it, the reader brings one: Puter or a key of their own. */
export const paysForAnswers = () => Boolean(process.env.OPENAI_API_KEY);
