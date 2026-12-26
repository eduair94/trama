/** What the running site has been given to work with. */

export const mailReady = () => Boolean(process.env.SMTP_URL && process.env.MAIL_FROM);

/**
 * The postal address every mail shows, as providers ask of whoever writes to a list. It comes in the mail secret
 * (`SMTP_URL` ending in `?postal=`), not in a file: the repository is public and the address belongs to a person.
 */
export const postalAddress = () => URL.parse(process.env.SMTP_URL ?? '')?.searchParams.get('postal') ?? '';

/** The assistant writes answers (`lib/assistant.ts`). Without it, it shows what the search finds, and no page offers it. */
export const assistantReady = () => Boolean(process.env.OPENAI_API_KEY);
/** Whether a list of the pages of the site has this one. */
export const isOffered = (path: string) => path !== '/asistente' || assistantReady();
