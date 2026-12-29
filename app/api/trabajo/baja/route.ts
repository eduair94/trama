import { deleteAlert } from '@/lib/job-alerts';
import { leaving } from '@/lib/requests';

export const POST = (request: Request) => leaving(request, deleteAlert, '/trabajo?estado=baja');
