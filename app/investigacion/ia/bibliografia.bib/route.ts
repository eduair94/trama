import { bibtex } from '@/lib/ai-references';

export const GET = () =>
  new Response(bibtex(), {
    headers: {
      'Content-Type': 'application/x-bibtex; charset=utf-8',
      'Content-Disposition': 'attachment; filename="ia-en-salud-mental.bib"',
    },
  });
