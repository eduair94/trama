/**
 * Works whose address in the catalogs no longer opens, by the id the catalog gives them, and the page where the journal
 * or the book has them today. Each one was opened and shows the title of its work. SciELO Uruguay dropped the addresses
 * of its old PDF files, and the Revista Médica del Uruguay moved without telling whoever resolves its DOIs.
 */
export const MOVED: Record<string, string> = {
  // A chapter that ResearchGate alone lists: the page of its book in Colibrí. Its file is not linked (`NOT_LINKED`).
  'researchgate:346057495': 'https://hdl.handle.net/20.500.12008/24204',
  // Revista Médica del Uruguay
  // The catalog gives its file, which is not linked (`NOT_LINKED`).
  'openalex:W2112060735': 'https://revista.rmu.org.uy/index.php/rmu/article/view/598',
  'openalex:W4293175805': 'https://revista.rmu.org.uy/index.php/rmu/article/view/886',
  'openalex:W4205584550': 'https://revista.rmu.org.uy/index.php/rmu/article/view/842',
  'openalex:W4293175816': 'https://revista.rmu.org.uy/index.php/rmu/article/view/882',
  'openalex:W4313210629': 'https://revista.rmu.org.uy/index.php/rmu/article/view/980',
  'openalex:W3193452402': 'https://revista.rmu.org.uy/index.php/rmu/article/view/741',
  'openalex:W3109458863': 'https://revista.rmu.org.uy/index.php/rmu/article/view/558',
  'openalex:W2973378848': 'https://revista.rmu.org.uy/index.php/rmu/article/view/115',
  'openalex:W2959220219': 'https://revista.rmu.org.uy/index.php/rmu/article/view/70',
  'openalex:W2205351008': 'https://revista.rmu.org.uy/index.php/rmu/article/view/21',
  'openalex:W2899750322': 'https://www.scielo.edu.uy/j/rmu/a/LqCQXWPNS4sB8gmm7mryhJx/?lang=es',
  'openalex:W3207086832': 'https://www.scielo.edu.uy/j/rmu/a/w5PLVpMGWnvbNrB7q5LwWTB/?lang=es',
  'openalex:W2738986146': 'https://www.scielo.edu.uy/j/rmu/a/DpMgXxC7Hqd3HcLWZkBXg3D/?lang=es',
  'openalex:W1491861257': 'https://www.scielo.edu.uy/j/rmu/a/rX79mbC87cTRvhn7XcZHSjD/?lang=es',
  'openalex:W1495233278': 'https://www.scielo.edu.uy/j/rmu/a/nLv5p4nfkPyQqWDkB7ccsfd/?lang=es',
  'openalex:W1486114327': 'https://www.scielo.edu.uy/j/rmu/a/YkNbDzn3rwFHP73YB6xjN4t/?lang=es',
  'openalex:W1576801270': 'https://www.scielo.edu.uy/j/rmu/a/CPWdTqSJ47s7L6f4TkBBBHS/?lang=es',
  'openalex:W1907411450': 'https://www.scielo.edu.uy/j/rmu/a/v8dqhS7QwXnwCr3CgbNrC8f/?lang=es',
  'openalex:W1958776281': 'https://www.scielo.edu.uy/j/rmu/a/ymKdyM7zWjVtWwNDDnHRxHk/?lang=es',
  'openalex:W2172252048': 'https://www.scielo.edu.uy/j/rmu/a/GjsSPT6jmLhHnw7PRh9nm3h/?lang=es',
  // Archivos de Pediatría del Uruguay
  'openalex:W3138657064': 'https://www.scielo.edu.uy/j/adp/a/dv53CvLxQcRkGBvFJFG3wxb/?lang=es',
  'openalex:W2955962029': 'https://www.scielo.edu.uy/j/adp/a/StwGMfZKwLNYk4vbFz6wM3M/?lang=es',
  'openalex:W2415721957': 'https://www.scielo.edu.uy/j/adp/a/XHvwcVj9RWhvqGswnM5nRKK/?lang=es',
  'openalex:W1827668550': 'https://www.scielo.edu.uy/j/adp/a/4DCg6YBYZxhgJPyfpXFr7gg/?lang=es',
  'openalex:W1591665809': 'https://www.scielo.edu.uy/j/adp/a/QqVJc74nQXzW6mmRKhd9ktP/?lang=es',
  'openalex:W1849693100': 'https://www.scielo.edu.uy/j/adp/a/9hjZnrZ6bzKHMrcVk6PgczQ/?lang=es',
  'openalex:W1527225989': 'https://www.scielo.edu.uy/j/adp/a/BmCpMW3vpRP4tVFmwshG8ck/?lang=es',
  'openalex:W877507929': 'https://www.scielo.edu.uy/j/adp/a/gcFHnYvDX3CRTGyMcxnNt7H/?lang=es',
  'openalex:W2105839169': 'https://www.scielo.edu.uy/j/adp/a/RzVKZjr36V4Qn3GzmD4qstq/?lang=es',
  'openalex:W1566987052': 'https://www.scielo.edu.uy/j/adp/a/nL7k9DGDKRFGTN5LXTRcTXP/?lang=es',
  // Archivos de Medicina Interna, Odontoestomatología, Revista Uruguaya de Cardiología and of Medicina Interna
  'openalex:W1518111789': 'https://www.scielo.edu.uy/j/ami/a/mB4575LYmWJws695y9p9JCv/?lang=es',
  'openalex:W1714277034': 'https://www.scielo.edu.uy/j/ami/a/xDTg3bKvYLVBdCmHFyyYgPB/?lang=es',
  'openalex:W2341394586': 'https://www.scielo.edu.uy/j/ode/a/gXfdzKDNvsCjzSrVLyFhZhv/?lang=es',
  'openalex:W1485712387': 'https://www.scielo.edu.uy/j/ruc/a/q45LcRPvPhCjc9Gs63vrsNj/?lang=es',
  'openalex:W2530443533': 'https://www.scielo.edu.uy/j/rumi/a/9KggvPsFJHJmJQ4JcYM3JdK/?lang=es',
  // Its repository only answers on a port without https: its record in the national library of theses of Brazil.
  BR_40ffedad96d6d0417d33e470458ba874: 'https://bdtd.ibict.br/vufind/Record/UCPe_40ffedad96d6d0417d33e470458ba874',
  // Its DOI was printed and never registered.
  'openalex:W7239435717': 'https://ojs.kaunokolegija.lt/index.php/HESDIA/article/view/807',
};

/**
 * Addresses that stopped working for every work that has one: a new work with one of these needs its line above. The DOIs of
 * the Revista Médica del Uruguay from volume 34 to 38 open a page that is not found, or one about courses.
 */
export const DROPPED = /scielo\.edu\.uy\/pdf\/|\/\/(www\d?\.)?rmu\.org\.uy\/|10\.29193\/rmu\.3[4-8]\./;
