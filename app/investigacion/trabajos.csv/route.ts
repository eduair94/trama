import { AGES, CONTRIBUTIONS, FORMATS, GROUPS, METHODS, THEMES } from '@/content/research-vocabulary';
import { NO_ACTION } from '@/content/practice';
import { csvFile } from '@/lib/csv';
import { actionsOf } from '@/lib/practice';
import { inResearchGate, kindsOf, reasonOf, workPath, WORKS } from '@/lib/research';
import { absolute } from '@/lib/site';

const HEAD =
  'anio,tipo,titulo,autores,publicado_en,enlace,que_estudia,temas,edades,grupos,metodos,departamentos,varios_paises,pagina,que_encontro,que_aporta,documento_abierto,researchgate,que_se_puede_hacer,por_que_ninguna';
export function GET() {
  return csvFile(
    'investigacion-salud-mental-uruguay.csv',
    HEAD.split(','),
    WORKS.map((work) => [
      work.year,
      FORMATS[work.format],
      work.title,
      work.authors.join('; '),
      work.where,
      work.url,
      work.about,
      work.themes.map((key) => THEMES[key].label).join('; '),
      work.ages.map((key) => AGES[key]).join('; '),
      work.groups.map((key) => GROUPS[key]).join('; '),
      work.methods.map((key) => METHODS[key]).join('; '),
      work.departments.join('; '),
      work.shared ? 'sí' : 'no',
      absolute(workPath(work)),
      work.digest?.answer ?? '',
      kindsOf(work)
        .map((key) => CONTRIBUTIONS[key].label)
        .join('; '),
      work.file ?? '',
      inResearchGate(work) ?? '',
      actionsOf(work)
        .map(({ title }) => title)
        .join('; '),
      NO_ACTION[reasonOf(work)!]?.label ?? '',
    ]),
  );
}
