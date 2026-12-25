import { done, own } from '../own';
import { deleteAccount } from '@/lib/account';
import { noSession } from '@/lib/visitor';

/** What is here goes at once. What Firebase has needs whoever it is to sign in once more: we keep no key to act for them. */
export const POST = own((_, reader, request) => {
  deleteAccount(reader);
  return done(request, '/cuenta?estado=borrada', [noSession]);
});
