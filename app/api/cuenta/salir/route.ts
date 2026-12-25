import { done, own } from '../own';
import { signOut, signOutEverywhere } from '@/lib/account';
import { noSession } from '@/lib/visitor';

export const POST = own((form, reader, request) => {
  if (form.has('todas')) signOutEverywhere(reader.id);
  else signOut(reader.session);
  return done(request, '/cuenta?estado=salida', [noSession]);
});
