import { bibFile, bibtex } from '@/lib/ai-references';
import { citedPatterns } from '@/lib/schizophrenia-studies';

export const GET = () => bibFile('esquizofrenia-camaras-voz-ia', bibtex(citedPatterns()));
