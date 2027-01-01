import { ris } from '@/lib/ai-references';

export const GET = () =>
  new Response(ris(), {
    headers: {
      'Content-Type': 'application/x-research-info-systems; charset=utf-8',
      'Content-Disposition': 'attachment; filename="ia-en-salud-mental.ris"',
    },
  });
