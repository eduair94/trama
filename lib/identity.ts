import { z } from 'zod';

/**
 * Who signs in is checked by Firebase Authentication, asked from this server through its REST API. The reader's browser
 * runs nothing of Google on this site. It goes to a page of theirs and comes back: to choose the account, or for a moment
 * when they open the link of the mail (Firebase does not let a new project change where that link leads).
 * https://docs.cloud.google.com/identity-platform/docs/reference/rest/v1/accounts
 */
export const accountsOpen = () => Boolean(process.env.FIREBASE_API_KEY);

export interface Person {
  email: string;
  /** Firebase had never seen this address before. */
  isNew: boolean;
  /** Good for an hour. It is used at once or not at all, and never kept. */
  idToken: string;
}

/** `code` is the word Google answers with: `QUOTA_EXCEEDED`, `INVALID_OOB_CODE`. */
export class IdentityError extends Error {
  constructor(readonly code: string) {
    super(`Firebase: ${code}`);
    this.name = 'IdentityError';
  }
}

const TIMEOUT_MS = 10_000;
/** Another address only in tests (e2e/identity.ts). */
const service = () => process.env.IDENTITY_URL || 'https://identitytoolkit.googleapis.com';

async function ask<Answer>(method: string, body: Record<string, unknown>, answer: z.ZodType<Answer>, language?: string): Promise<Answer> {
  const response = await fetch(`${service()}/v1/accounts:${method}?key=${process.env.FIREBASE_API_KEY}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...(language && { 'X-Firebase-Locale': language }) },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(TIMEOUT_MS),
    cache: 'no-store',
  });
  const said: unknown = await response.json().catch(() => undefined);
  if (!response.ok) {
    const error = z.object({ error: z.object({ message: z.string() }) }).safeParse(said);
    // "TOO_MANY_ATTEMPTS_TRY_LATER : explanation": the word is what we act on.
    throw new IdentityError(error.success ? error.data.error.message.split(' ')[0]! : `HTTP_${response.status}`);
  }
  return answer.parse(said);
}

/** Google's page, and what proves on the way back that this browser is the one that left. */
export const startWithGoogle = (returnTo: string) =>
  ask(
    'createAuthUri',
    { providerId: 'google.com', continueUri: returnTo, authFlowType: 'CODE_FLOW', oauthScope: 'email' },
    z.object({ authUri: z.url(), sessionId: z.string().min(1) }),
  );

const signedIn = z.object({ email: z.email(), idToken: z.string().min(1), isNewUser: z.boolean().default(false) });
const personOf = ({ email, idToken, isNewUser }: z.infer<typeof signedIn>): Person => ({
  email: email.toLowerCase(),
  isNew: isNewUser,
  idToken,
});

/** `address`: the whole one Google sent the browser back to. */
export async function finishWithGoogle(address: string, sessionId: string) {
  const answer = await ask(
    'signInWithIdp',
    { requestUri: address, sessionId, returnSecureToken: true },
    signedIn.extend({ emailVerified: z.boolean().optional() }),
  );
  if (!answer.emailVerified) throw new IdentityError('UNVERIFIED_EMAIL');
  return personOf(answer);
}

/** Asks Firebase to send a mail with a link that signs in. The free plan sends five a day. */
export const sendLink = (email: string, returnTo: string) =>
  ask('sendOobCode', { requestType: 'EMAIL_SIGNIN', email, continueUrl: returnTo, canHandleCodeInApp: true }, z.looseObject({}), 'es');

export const finishWithLink = async (email: string, code: string) =>
  personOf(await ask('signInWithEmailLink', { email, oobCode: code }, signedIn));

/** Firebase forgets this person. It asks for a token of somebody who has just signed in. */
export const forgetPerson = ({ idToken }: Person) => ask('delete', { idToken }, z.looseObject({}));
