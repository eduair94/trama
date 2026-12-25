import { done, own } from '../own';
import { isEdition } from '@/lib/newsletter';
import { field } from '@/lib/requests';
import { deleteSubscription, subscribeProved } from '@/lib/subscribers';

export const POST = own((form, reader, request) => {
  const edition = field(form, 'edicion', 20);
  if (isEdition(edition)) subscribeProved(reader.email, edition);
  else deleteSubscription(reader.email);
  return done(request, `/cuenta?estado=${isEdition(edition) ? 'boletin' : 'sin-boletin'}`);
});
