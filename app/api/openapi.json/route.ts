import { answer, openApi, preflight } from '@/lib/api';

export const GET = () => answer(openApi());
export { preflight as OPTIONS };

/** The address of the site is not known when it is built. */
export const dynamic = 'force-dynamic';
