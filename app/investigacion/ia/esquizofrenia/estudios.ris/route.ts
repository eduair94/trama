import { ris, risFile } from '@/lib/ai-references';
import { citedPatterns } from '@/lib/schizophrenia-studies';

export const GET = () => risFile('esquizofrenia-camaras-voz-ia', ris(citedPatterns()));
