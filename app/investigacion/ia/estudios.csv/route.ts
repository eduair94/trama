import { ABOUT, CONDITIONS, KINDS, latinNames, LOOKS, sourceOf, STUDIES, TRUTHS, VALIDATIONS, type Study } from '@/lib/ai-studies';
import { csvFile } from '@/lib/csv';

const HEAD =
  'anio,titulo,primer_autor,autores,revista,pubmed,doi,que_es,tipo,que_mira,condiciones,personas,origen_del_diagnostico,acierto_pct,auc,sensibilidad,especificidad,como_se_probo,con_que_se_comparo,mira_diferencias_entre_grupos,con_grupos_sorteados,realidad_aumentada_con_ia,retirado,paises_de_america_latina';
/** What only a study that builds or tests a program can say: the cell of the rest is empty, because nobody asked them. */
const ofReading = (study: Study, said?: string) => (study.about === 'vista' && study.kind === 'modelo' ? (said ?? 'no dice') : '');
const yes = (value?: true) => (value ? 'sí' : 'no');

export const GET = () =>
  csvFile(
    'ia-que-mira-y-realidad-aumentada-en-salud-mental.csv',
    HEAD.split(','),
    STUDIES.map((study) => [
      study.year,
      study.title,
      study.first,
      study.authors,
      study.journal,
      sourceOf(study),
      study.doi ?? '',
      ABOUT[study.about],
      KINDS[study.kind],
      (study.looks ?? []).map((key) => LOOKS[key]).join('; '),
      study.condition.map((key) => CONDITIONS[key]).join('; '),
      study.people ?? '',
      ofReading(study, study.truth && TRUTHS[study.truth]),
      study.accuracy ?? '',
      study.auc ?? '',
      study.sens ?? '',
      study.spec ?? '',
      ofReading(study, study.validation && VALIDATIONS[study.validation]),
      study.compare ?? '',
      yes(study.fairness),
      yes(study.random),
      yes(study.ai),
      yes(study.retracted),
      latinNames(study).join('; '),
    ]),
  );
