import { SIGNALS } from '@/content/schizophrenia';
import { csvFile } from '@/lib/csv';
import {
  DEVICES,
  GOALS,
  isOfProgram,
  languagesOf,
  latinNames,
  PATTERN_STUDIES,
  sourceOf,
  STAGES,
  TRIALS,
  wholeText,
  WORK_KINDS,
} from '@/lib/schizophrenia-studies';
import { UNSAID } from '@/lib/ai-studies';

const HEAD =
  'anio,titulo,autores,revista,pubmed,doi,texto_completo,senales,tipo,para_que,etapa,pacientes,controles,personas,acierto_pct,sensibilidad,especificidad,auc,como_se_probo,idioma_del_habla,equipo,habla_de_los_remedios,que_encontro,paises_de_america_latina,retirado';

export const GET = () =>
  csvFile(
    'esquizofrenia-camaras-voz-ia.csv',
    HEAD.split(','),
    PATTERN_STUDIES.map((study) => [
      study.year,
      study.title,
      study.authors.join('; '),
      study.journal,
      sourceOf(study),
      study.doi ?? '',
      wholeText(study) ?? '',
      study.signal.map((key) => SIGNALS[key]).join('; '),
      WORK_KINDS[study.kind],
      GOALS[study.goal],
      (study.stage ?? []).map((key) => STAGES[key]).join('; '),
      study.patients ?? '',
      study.controls ?? '',
      study.people ?? '',
      study.accuracy ?? '',
      study.sens ?? '',
      study.spec ?? '',
      study.auc ?? '',
      isOfProgram(study) ? TRIALS[study.validation ?? UNSAID] : '',
      languagesOf(study).join('; '),
      study.device ? DEVICES[study.device] : '',
      study.medication ? 'sí' : 'no dice',
      study.found ?? '',
      latinNames(study).join('; '),
      study.retracted ? 'sí' : 'no',
    ]),
  );
