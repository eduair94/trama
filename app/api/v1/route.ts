import { answer, preflight } from '@/lib/api';
import { absolute, SITE } from '@/lib/site';
import { TOOLS } from '@/lib/tools';

/** What there is, for whoever opens the address of the API. */
export const GET = () =>
  answer({
    name: `${SITE.name} API`,
    docs: absolute('/desarrolladores'),
    openapi: absolute('/api/openapi.json'),
    mcp: absolute('/mcp'),
    license: 'CC BY 4.0',
    endpoints: TOOLS.map(({ path, title, description }) => ({ url: absolute(`/api/v1/${path}`), title, description })),
  });
export { preflight as OPTIONS };

/** The address of the site is not known when it is built. */
export const dynamic = 'force-dynamic';
