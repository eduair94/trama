import { leaving } from '@/lib/requests';
import { deleteSubscriber } from '@/lib/subscribers';

export const POST = (request: Request) => leaving(request, deleteSubscriber, '/boletin?estado=baja');
