import { own } from '../own';
import { addDevice, removeDevice, subscription } from '@/lib/notices';
import { field } from '@/lib/requests';

/** The notices of one browser. It comes from a script: without one there are no notices. */
export const POST = own((form, reader) => {
  const given = field(form, 'navegador', 2000);
  if (field(form, 'poner', 2) !== 'si') {
    removeDevice(reader.id, given);
    return Response.json({ on: false });
  }
  let sent: unknown;
  try {
    sent = JSON.parse(given);
  } catch {
    sent = undefined;
  }
  const { data } = subscription.safeParse(sent);
  if (!data) return new Response('Este navegador usa un servicio de avisos que no conocemos', { status: 400 });
  addDevice(reader.id, reader.session, data);
  return Response.json({ on: true });
});
