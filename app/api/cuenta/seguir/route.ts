import { done, own } from '../own';
import { follow, followOnly, isFollowable } from '@/lib/account';
import { cameFrom, field } from '@/lib/requests';
import { isTopic } from '@/lib/site';

/** One subject from its own page, or the whole list from the account. */
export const POST = own((form, reader, request) => {
  if (form.has('lista')) {
    const chosen = (kind: string) => form.getAll(kind).filter((key): key is string => typeof key === 'string' && isFollowable(kind, key));
    followOnly(reader.id, { tema: chosen('tema').filter(isTopic), proceso: chosen('proceso') });
    return done(request, '/cuenta?estado=seguidos');
  }
  const kind = field(form, 'clase', 10);
  const key = field(form, 'clave', 80);
  if (!isFollowable(kind, key)) return new Response('Falta qué seguir', { status: 400 });
  follow(reader.id, kind, key, field(form, 'poner', 2) === 'si');
  return done(request, cameFrom(request));
});
