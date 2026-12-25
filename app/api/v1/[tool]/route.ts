import { call, preflight } from '@/lib/api';
import { toolAt } from '@/lib/tools';

type Context = { params: Promise<{ tool: string }> };
const handle = async (request: Request, { params }: Context) => call(toolAt((await params).tool), request);

export { handle as GET, handle as POST, preflight as OPTIONS };
