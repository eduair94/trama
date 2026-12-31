/**
 * Works of the catalog signed by a psychiatrist of the directory: the address of the person there, the id of the work, the
 * name as it is signed and the words of the document that say who signs. The register of the Ministry has every
 * psychiatrist of the country, so a signature is linked when the document says that who signs is a psychiatrist, or works
 * in a psychiatry service of Uruguay, and a single person of the register fits the name. `''`: the document does not say,
 * but the name is signed with three words or more and another work of the list proves it. A name that only looks alike stays out.
 * Read on 2026-12-31. How to add one is in AGENTS.md.
 */
export const SIGNED: Record<string, Record<string, [name: string, says: string]>> = {
  'adriana-martinez': {
    'openalex:W3196308149': ['Adriana Martínez-Schiavo', ''],
    'openalex:W7223294521': [
      'Adriana Martínez',
      'Adriana Martínez3, Gabriela Garrido3 1. Pediatra. Unidad Académica Pediatría B. Facultad de Medicina. UDELAR. 2. Médico. Facultad de Medicina. UDELAR. 3. Psiquiatra. Unidad Académica Psiquiatría',
    ],
  },
  'alejandra-moreira': {
    'openalex:W2905718169': [
      'Alejandra Moreira',
      'Doctora especializada en Psiquiatría. Docente e investigadora de la Clínica Psiquiátrica, Facultad de Medicina.',
    ],
    'openalex:W7214958564': [
      'Alejandra Moreira',
      'ALEJANDRA MOREIRA(1), VANESSA EMS(1) (1) Unidad Académica de Psiquiatría. Facultad de Medicina, Universidad de la República.',
    ],
    'spu:2024-prevalencia-de-depresion-en-estudiantes-de-facultad-de': [
      'Alejandra Moreira',
      'Alejandra Moreira Grado 4 Clínica de Psiquiatría, Facultad de Medicina, Universidad de la República (Udelar), Uruguay.',
    ],
  },
  'alicia-miriam-canetti-wasser': {
    'spu:2017-conducta-suicida-en-adolescentes-y-jovenes-en-uruguay': [
      'Alicia Canetti',
      'Alicia Canetti Médica psiquiatra. Prof. Agda. Unidad de Salud Mental en Comunidad, Clínica Psiquiátrica, Facultad de Medicina, Udelar.',
    ],
    UY_78bb108d053605234bad6b7062360edb: ['Alicia Canetti', 'la Dra. Alicia Canetti, desde la perspectiva de la psiquiatría'],
    UY_9a68818092f12f5ebf95a2927a129fd1: [
      'Alicia Canetti',
      'Alicia Canetti. Unidad Salud Mental en Comunidad, Clínica Psiquiátrica, Facultad de Medicina',
    ],
    UY_b3cb7b121fd7db0a6d3d93d8b73d7ca0: ['Alicia Canetti Wasser', ''],
  },
  'alvaro-cardozo-politi': {
    'spu:2011-evolucion-en-cuatro-anos-de-los-trastornos-del-movimiento-en': [
      'Álvaro Cardozo',
      'Álvaro Cardozo Ex Asistente de la Clínica Psiquiátrica, Facultad de Medicina, Universidad de la República. Psiquiatra de la Colonia de Asistencia Psiquiátrica Dr. Bernardo Etchepare.',
    ],
  },
  'ana-ines-ruiz': {
    'openalex:W2172252048': [
      'Ana Inés Ruiz',
      'Residente de Clínica Psiquiátrica - Hospital de Clínicas - Facultad de Medicina - Universidad de la República.',
    ],
  },
  'ana-karina-caraballo-perez': {
    'spu:2016-embarazo-en-pacientes-con-esquizofrenia': ['Karina Caraballo', 'Karina Caraballo Médica psiquiatra'],
  },
  'ana-laura-araujo-chagas': {
    'spu:2009-discusion-acerca-del-proyecto-terapeutico-en-patologia-dual': ['Ana Laura Araújo', ''],
    'spu:2012-implicancias-de-la-medicion-del-intervalo-qtc-como-estudio': ['Ana Araújo', 'Ana Araújo Médico Psiquiatra'],
  },
  'ana-maria-cocco-rodriguez': {
    'spu:2007-el-trabajo-en-equipo-una-mirada-desde-la-experiencia-en': [
      'Ana Mª Cocco',
      'Ana Mª Cocco Médica Psiquiatra. Coordinadora del ECSM Ciudad de la Costa.',
    ],
  },
  'antonieta-sandra-romano-fuzul': {
    'spu:2007-aportes-a-un-debate-sobre-la-organizacion-de-la-atencion-en': [
      'Sandra Romano',
      'Sandra Romano Médica Psiquiatra. Prof. Agda. de Clínica Psiquiátrica, Facultad de Medicina, UDELAR.',
    ],
    'spu:2007-el-trabajo-en-equipo-una-mirada-desde-la-experiencia-en': [
      'Sandra Romano',
      'Sandra Romano Médica Psiquiatra. Prof. Agda. de Clínica Psiquiátrica, Facultad de Medicina, UDELAR.',
    ],
    'spu:2009-estudio-de-los-pacientes-que-recibieron-ect-en-el-hospital': [
      'Sandra Romano',
      'Sandra Romano Médico Psiquiatra. Prof. Agda. de Clínica Psiquiátrica, Facultad de Medicina, Universidad de la República.',
    ],
    'spu:2010-violencia-de-genero-en-la-pareja-aportes-para-su-evaluacion': [
      'Sandra Romano',
      'Sandra Romano Médico Psiquiatra. Profesora Agregada de Clínica Psiquiátrica, Facultad de Medicina, Universidad de la República.',
    ],
    'spu:2011-problemas-relacionados-con-medicamentos-en-pacientes': [
      'Sandra Romano',
      'Sandra Romano Prof. Agda. de la Clínica Psiquiátrica de la Facultad de Medicina, Universidad de la República.',
    ],
    'spu:2012-implicancias-de-la-medicion-del-intervalo-qtc-como-estudio': [
      'Sandra Romano',
      'Sandra Romano Médico Psiquiatra. Prof. Agda. de Clínica Psiquiátrica, Facultad de Medicina, UDELAR.',
    ],
    'spu:2018-atencion-a-la-salud-mental-de-la-poblacion-usuaria-de-la': [
      'Sandra Romano',
      'Sandra Romano Fuzul Médica psiquiatra. Prof. directora de Clínica Psiquiátrica Facultad de Medicina, Udelar.',
    ],
    UY_2d10bdd83a121559aec504492c4f89e4: ['Sandra Romano Fuzul', 'Dra. Sandra Romano Fuzul (Prof. Agda. Clinica Psiquiátrica)'],
  },
  'ariel-montalban-artecona': {
    'spu:2005-el-plan-de-salud-mental-veinte-anos-despues-evolucion': [
      'Ariel Montalbán',
      'Ariel Montalbán Médico Psiquiatra. Profesor Agregado de Clínica Psiquiátrica. Facultad de Medicina. Universidad de la República.',
    ],
  },
  'artigas-pouy-aguilera': {
    'openalex:W2112060735': [
      'Artigas Pouy',
      'Médico psiquiatra. Servicio de Farmacodependencia, Hospital Maciel, Ministerio de Salud Pública. Uruguay.',
    ],
  },
  'beatriz-rita-de-leon-castro': {
    'spu:2007-el-trabajo-en-equipo-una-mirada-desde-la-experiencia-en': [
      'Beatriz De León',
      'Beatriz De León Médica Psiquiatra Pediátrica. Unidad de Salud Mental Hospital Maciel.',
    ],
  },
  'bethania-beyhaut': {
    'researchgate:377398132': [
      'Bethania Beyhaut',
      'Perfil de Egreso de Usuarios en Sala de la Unidad Docente Asistencial del Hospital Vilardebó de la Unidad Académica de Psiquiatría',
    ],
    'researchgate:381468359': [
      'Bethania Beyhaut',
      'Monografía de postgrado en Psiquiatría Montevideo, abril de 2024 Dra. Ilana Goldman Kozloviz Dra. Bethania Beyhaut Bernadá',
    ],
  },
  'camila-tomasina-origuela': {
    'spu:2023-desarrollo-infantil-y-sus-principales-desafios-en-los': [
      'Camila Tomasina',
      'Camila Tomasina Unidad Académica de Psiquiatría Pediátrica, Facultad de Medicina, Udelar.',
    ],
  },
  'carina-aquines': {
    'spu:2011-pacientes-judiciales-en-el-hospital-vilardebo-en-el-ano-2010': [
      'Carina Aquines',
      'Carina Aquines Médica Psiquiatra. Prof. Adjunta de Clínica Psiquiátrica, Facultad de Medicina, Universidad de la República.',
    ],
  },
  'carina-ricciardi-mazza': {
    'openalex:W4313210629': ['Carina Ricciardi', 'Ex Profesora Adjunta de Clínica Psiquiátrica, Facultad de Medicina, UDELAR.'],
    'spu:2017-correlacion-de-las-concentraciones-plasmaticas-de-clozapina': [
      'Carina Ricciardi',
      'Carina Ricciardi Médica psiquiatra. Hospital Vilardebó. Ex Prof. Adj. de Clínica Psiquiátrica, Facultad de Medicina, Udelar.',
    ],
    'spu:2021-estudio-de-utilizacion-de-psicofarmacos-en-usuarios-de-la': [
      'Carina Ricciardi',
      'Carina Ricciardi Médica psiquiatra. Policlínica Hospital Vilardebó, ASSE.',
    ],
  },
  'carolina-caffarelli': {
    'spu:2022-bienestar-y-burnout-en-psiquiatras-de-uruguay-estudio': [
      'Carolina Caffarelli',
      'Carolina Caffarelli Médico psiquiatra. Asistente de Clínica Psiquiátrica. Facultad de Medicina, Universidad de la República.',
    ],
    'spu:2022-prescripcion-de-antipsicoticos-de-deposito-en-la-policlinica': [
      'Carolina Caffarelli',
      'Carolina Caffarelli Médica psiquiatra. Asistente de la Clínica Psiquiátrica, Facultad de Medicina, Udelar.',
    ],
  },
  'estefania-mariana-galli-fuentes': {
    'researchgate:377398132': [
      'Estefanía Galli',
      'Perfil de Egreso de Usuarios en Sala de la Unidad Docente Asistencial del Hospital Vilardebó de la Unidad Académica de Psiquiatría',
    ],
  },
  'fernando-jose-paladino-martinez': {
    'spu:2014-evaluacion-de-resultados-de-un-programa-de-rehabilitacion': [
      'Fernando Paladino',
      'Fernando Paladino Médico psiquiatra, Universidad de la República.',
    ],
  },
  'freddy-wilder-cardozo-barreto': {
    'spu:2005-homicidios-en-la-colonia-bernardo-etchepare': [
      'Freddy Cardozo',
      'Freddy Cardozo Médico Psiquiatra. Colonia Bernardo Etchepare.',
    ],
    'spu:2006-homicidio-y-enfermedad-mental': ['Freddy Cardozo', 'Freddy Cardozo Médico Psiquiatra.'],
  },
  'gabriela-garrido-candela': {
    'openalex:W7223294521': [
      'Gabriela Garrido',
      'Gabriela Garrido3 1. Pediatra. Unidad Académica Pediatría B. Facultad de Medicina. UDELAR. 2. Médico. Facultad de Medicina. UDELAR. 3. Psiquiatra. Unidad Académica Psiquiatría Pediátrica.',
    ],
    'spu:2008-caracteristicas-epidemiologicas-de-la-salud-mental-de-los': [
      'Gabriela Garrido',
      'Gabriela Garrido Prof. Agda. de Clínica de Psiquiatría Pediátrica, Centro Hospitalario Pereira Rossell. Facultad de Medicina, Universidad de la República, Uruguay.',
    ],
    'spu:2009-caracteristicas-epidemiologicas-del-trastorno-por-deficit': [
      'Gabriela Garrido',
      'Gabriela Garrido Prof. Agregada de Psiquiatría Pediátrica. Cátedra de Psiquiatría Pediátrica. Facultad de Medicina, UDELAR.',
    ],
    'spu:2021-covid-19-y-autismo-impacto-en-las-personas-con-autismo-y-sus': [
      'Gabriela Garrido',
      'Gabriela Garrido Prof. titular de la Clínica de Psiquiatría Pediátrica, Facultad de Medicina, Universidad de la República (Udelar).',
    ],
    'spu:2023-aportes-del-hospital-de-dia-para-la-atencion-de-ninos-as-y': [
      'Gabriela Garrido',
      'Gabriela Garrido Médica pisquiatra. Profesora de Unidad Académica de Psiquiatría Pediátrica. Facultad de Medicina, Udelar.',
    ],
    'spu:2023-desarrollo-infantil-y-sus-principales-desafios-en-los': [
      'Gabriela Garrido',
      'Gabriela Garrido Unidad Académica de Psiquiatría Pediátrica, Facultad de Medicina, Udelar.',
    ],
    UY_6c6fc2d3e8379ae9773c0f282f26be85: ['Gabriela Garrido Candela', ''],
    UY_8d93070f7e975c9c5fa4371b4d23216c: ['Gabriela Garrido Candela', ''],
  },
  'gabriela-virginia-lopez-rega': {
    'openalex:W1970015643': ['Gabriela López-Rega', ''],
    'spu:2009-estudio-de-los-pacientes-que-recibieron-ect-en-el-hospital': [
      'Gabriela López Rega',
      'Gabriela López Rega Médico Psiquiatra Asistente de Clínica Psiquiátrica, Facultad de Medicina, Universidad de la República.',
    ],
    'spu:2016-embarazo-en-pacientes-con-esquizofrenia': [
      'Gabriela López Rega',
      'Gabriela López Rega Médica psiquiatra. Profesora adjunta de Clínica Psiquiátrica, Facultad de Medicina, Udelar.',
    ],
    UY_61973b18248821a183b6959b04762625: ['Gabriela López-Rega', ''],
  },
  'george-lewis-albert-cean': {
    'spu:2009-consumo-de-sustancias-psicoactivas-en-pacientes-de': [
      'George Albert',
      'George Albert Médico Psiquiatra. Director de Salud Mental del Hospital Pasteur, Ministerio de Salud Pública.',
    ],
  },
  'gimena-alvarez-balcon': {
    'spu:2022-prescripcion-de-antipsicoticos-de-deposito-en-la-policlinica': ['Gimena Álvarez', 'Gimena Álvarez Médica psiquiatra'],
  },
  'ilana-goldman-kozloviz': {
    'researchgate:381468359': [
      'Ilana Goldman',
      'Monografía de postgrado en Psiquiatría Montevideo, abril de 2024 Dra. Ilana Goldman Kozloviz',
    ],
  },
  'ines-aramendi-epstein': {
    'spu:2011-problemas-relacionados-con-medicamentos-en-pacientes': [
      'Inés Aramendi',
      'Inés Aramendi Médico Residente de Psiquiatría, Clínica Psiquiátrica de la Facultad de Medicina, Universidad de la República.',
    ],
  },
  'irene-rosa-garcia-maggi': {
    'openalex:W1948952269': [
      'Irene García Maggi',
      'Doctora en Medicina. Especialista en Psiquiatría Pediátrica. Ex Asistente de la Clínica de Psiquiatría Pediátrica. Facultad de Medicina. Universidad de la República.',
    ],
    'spu:2010-la-violencia-en-la-pericia-psiquiatrica-de-ninos-y': [
      'Irene García Maggi',
      'Irene García Maggi Médico Psiquiatra Pediátrico. Perito Psiquiatra Forense. Instituto Técnico Forense.',
    ],
  },
  'juan-carlos-antonio-tutte-galli': {
    'spu:2004-guia-clinica-para-la-psicoterapia': [
      'Juan Carlos Tutté',
      'Juan Carlos Tutté Médico Psiquiatra. Ex-Profesor Adjunto de la Clínica Psiquiátrica de la Facultad de Medicina. Universidad de la República.',
    ],
  },
  'juan-irigoyen-tellechea': {
    'openalex:W7154065824': [
      'Juan P Irigoyen',
      'Universidad de la República, Facultad de Medicina, Unidad Académica de Psiquiatría Pediátrica. Montevideo, Uruguay.',
    ],
  },
  'juan-jose-dapueto-prieto': {
    UY_c478f62344642c786d25e24a14687349: [
      'Juan Dapueto',
      'Dr. Juan Dapueto Editor en jefe AnFaMed Fundación Bienestar de Profesionales de la Salud - Bienestar en Salud Especialista en medicina interna y psiquiatría.',
    ],
  },
  'laura-canessa': {
    'spu:2023-desarrollo-infantil-y-sus-principales-desafios-en-los': [
      'Laura Canessa',
      'Laura Canessa Unidad Académica de Psiquiatría Pediátrica, Facultad de Medicina, Universidad de la República (Udelar).',
    ],
  },
  'laura-mabel-viola-marchisio': {
    'openalex:W3196308149': ['Laura Viola', 'Asociación Española, Departamento de Psiquiatría Infantil, Montevideo, Uruguay.'],
    'spu:2008-caracteristicas-epidemiologicas-de-la-salud-mental-de-los': [
      'Laura Viola',
      'Laura Viola Prof. Titular de Clínica de Psiquiatría Pediátrica, Centro Hospitalario Pereira Rossell, Facultad de Medicina, Universidad de la República, Uruguay.',
    ],
    'spu:2009-caracteristicas-epidemiologicas-del-trastorno-por-deficit': [
      'Laura Viola',
      'Laura Viola Prof. Titular de Psiquiatría Pediátrica. Cátedra de Psiquiatría Pediátrica. Facultad de Medicina, UDELAR.',
    ],
    'spu:2010-repercusion-de-la-violencia-domestica-en-la-salud-mental': [
      'Laura Viola',
      'Laura Viola Prof. titular de Psiquiatría Pediátrica. Clínica de Psiquiatría Pediátrica. Facultad de Medicina.',
    ],
  },
  'laura-montero': {
    'spu:2012-estudio-de-consumo-de-benzodiacepinas-en-la-policlinica': [
      'Laura Montero',
      'Laura Montero Psiquiatra de la Policlínica del Hospital Vilardebó, ASSE.',
    ],
  },
  'lia-esther-escobar-mas': {
    'researchgate:377398132': [
      'Lia Escobar',
      'Perfil de Egreso de Usuarios en Sala de la Unidad Docente Asistencial del Hospital Vilardebó de la Unidad Académica de Psiquiatría',
    ],
  },
  'lucia-lamberti-nowinski': {
    'spu:2023-desarrollo-infantil-y-sus-principales-desafios-en-los': [
      'Lucía Lamberti',
      'Lucía Lamberti Unidad Académica de Psiquiatría Pediátrica, Facultad de Medicina, Udelar.',
    ],
  },
  'luciana-machin-bada': {
    'researchgate:377398132': [
      'Luciana Machin',
      'Perfil de Egreso de Usuarios en Sala de la Unidad Docente Asistencial del Hospital Vilardebó de la Unidad Académica de Psiquiatría',
    ],
  },
  'luis-eduardo-villalba-almbarri': {
    'spu:2004-guia-clinica-para-la-psicoterapia': [
      'Luis Villalba',
      'Luis Villalba Médico Psiquiatra. Asistente de Psicoterapia de la Clínica Psiquiátrica de la Facultad de Medicina. Universidad de la República.',
    ],
    UY_be6f250de8dfb199d12874f106742d8c: [
      'Luis Villalba',
      'Prof. Adjunto Especializado en Psicoterapia Cátedra de Psiquiatría - Facultad de Medicina a partir de 2007.',
    ],
  },
  'marcelo-javier-escobal-lossio': {
    'spu:2011-evolucion-en-cuatro-anos-de-los-trastornos-del-movimiento-en': [
      'Marcelo Escobal',
      'Marcelo Escobal Profesor Adjunto de la Clínica Psiquiátrica, Facultad de Medicina, Universidad de la República. Psiquiatra de la Colonia de Asistencia Psiquiátrica Dr. Bernardo Etchepare.',
    ],
  },
  'margarita-amelia-arduino-garcia': {
    'spu:2013-cien-anos-de-la-colonia-etchepare': [
      'Margarita Arduino',
      'Margarita Arduino Médico psiquiatra. Exdirectora de la Colonia de Asistencia Psiquiátrica Dr. Bernardo Etchepare.',
    ],
  },
  'margarita-wschebor': {
    'spu:2009-consumo-de-sustancias-psicoactivas-en-pacientes-de': [
      'Margarita Wschebor',
      'Margarita Wschebor Residente de Clínica Psiquiátrica, Facultad de Medicina, UDELAR.',
    ],
    'spu:2009-estudio-de-los-pacientes-que-recibieron-ect-en-el-hospital': ['Margarita Wschebor', 'Margarita Wschebor Médico Psiquiatra'],
    'spu:2022-prescripcion-de-antipsicoticos-de-deposito-en-la-policlinica': [
      'Margarita Wschebor',
      'Margarita Wschebor Médica psiquiatra. Prof. Agda. de la Clínica Psiquiátrica, Hospital Vilardebó, Facultad de Medicina, Udelar.',
    ],
    'spu:2023-revision-narrativa-de-escalas-para-cribado-de-trastorno': [
      'Margarita Wschebor',
      'Margarita Wschebor Médica psiquiatra. Magíster en Investigación en Ciencias Médicas, ProInBio, Udelar. Ex profesora agregada de la Clínica de Psiquiatría.',
    ],
    UY_1ee8d1588a288823f66be83686bdc974: [
      'Margarita Wschebor',
      'Profesora Agregada de la Clínica Psiquiátrica. Facultad de Medicina. Universidad de la República. Montevideo, Uruguay.',
    ],
    UY_2d10bdd83a121559aec504492c4f89e4: ['Margarita Wschebor', 'Dra. Margarita Wschebor (Prof. Adjta. Clínica Psiquiátrica)'],
  },
  'maria-alcira-frontini-luvizio': {
    'openalex:W1970015643': ['María Alcira Frontini', ''],
    'researchgate:378265466': ['Maria Alcira Frontini', ''],
    'spu:2009-consumo-de-sustancias-psicoactivas-en-pacientes-de': [
      'María Frontini',
      'María Frontini Médico Psiquiatra. Asistente de Clínica Psiquiátrica, Facultad de Medicina, UDELAR.',
    ],
    'spu:2011-problemas-relacionados-con-medicamentos-en-pacientes': [
      'María Alcira Frontini',
      'María Alcira Frontini Médico. Ex Asistente de la Clínica Psiquiátrica de la Facultad de Medicina, Universidad de la República.',
    ],
    'spu:2012-estudio-de-consumo-de-benzodiacepinas-en-la-policlinica': [
      'María Alcira Frontini',
      'María Alcira Frontini Psiquiatra de la Policlínica del Hospital Vilardebó, ASSE.',
    ],
    'spu:2017-experiencia-de-cambio-de-marcas-comerciales-de-lamotrigina': ['María Alcira Frontini', ''],
    'spu:2021-estudio-de-utilizacion-de-psicofarmacos-en-usuarios-de-la': [
      'María Alcira Frontini',
      'María Alcira Frontini Médica psiquiatra. Policlínica Hospital Vilardebó, ASSE.',
    ],
    UY_18e5317da9321ed7891077122a690017: [
      'MARÍA ALCIRA FRONTINI',
      'Policlínica Trastorno Bipolar Hospital Vilardebó, ASSE. Ex Asistente de Clínica psiquiátrica UDELAR. Montevideo, Uruguay.',
    ],
  },
  'maria-ardao': {
    'spu:2011-problemas-relacionados-con-medicamentos-en-pacientes': [
      'Lucía Ardao',
      'Lucía Ardao Ex Médico Residente de Psiquiatría, Clínica Psiquiátrica de la Facultad de Medicina, Universidad de la República.',
    ],
  },
  'maria-cecilia-amigo-fernandez': {
    'spu:2021-covid-19-y-autismo-impacto-en-las-personas-con-autismo-y-sus': [
      'Cecilia Amigo',
      'Cecilia Amigo Asistente de Clínica de Psiquiatría Pediátrica, Facultad de Medicina, Udelar.',
    ],
    'spu:2023-desarrollo-infantil-y-sus-principales-desafios-en-los': [
      'Cecilia Amigo',
      'Cecilia Amigo Unidad Académica de Psiquiatría Pediátrica, Facultad de Medicina, Udelar.',
    ],
  },
  'maria-del-rosario-allegue-stombellini': {
    'openalex:W4398207778': ['Rosario Allegue', 'Médica Psiquiatra por la Universidad de la República Oriental del Uruguay (UDELAR)'],
  },
  'maria-fernanda-porteiro-garcia': {
    'spu:2018-atencion-a-la-salud-mental-de-la-poblacion-usuaria-de-la': [
      'María Fernanda Porteiro',
      'María Fernanda Porteiro Médica psiquiatra Área Programática para la Atención en Salud Mental, Ministerio de Salud Pública.',
    ],
  },
  'maria-florencia-pardinas-boivin': {
    'spu:2012-implicancias-de-la-medicion-del-intervalo-qtc-como-estudio': ['Florencia Pardiñas', 'Florencia Pardiñas Médico Psiquiatra'],
  },
  'maria-lia-redes-salud-mental-perinatal': {
    UY_1ee8d1588a288823f66be83686bdc974: [
      'María Lía Redes',
      'Profesora Adjunta de la Clínica Psiquiátrica. Facultad de Medicina. Universidad de la República. Montevideo, Uruguay.',
    ],
    UY_2d10bdd83a121559aec504492c4f89e4: ['Lía Redes', 'Dra. Lía Redes (Asis. Clínica Psiquiátrica)'],
  },
  'maria-magdalena-garcia-trovero': {
    'spu:2018-atencion-a-la-salud-mental-de-la-poblacion-usuaria-de-la': [
      'Magdalena García Trovero',
      'Magdalena García Trovero Psiquiatra pediátrica. Adjunta Dirección de Salud Mental y Poblaciones Vulnerables, Administración de los Servicios de Salud del Estado.',
    ],
  },
  'maria-soledad-brescia-tedesco': {
    'spu:2009-consumo-de-sustancias-psicoactivas-en-pacientes-de': [
      'Soledad Brescia',
      'Soledad Brescia Residente de Clínica Psiquiátrica, Facultad de Medicina, UDELAR.',
    ],
    'spu:2009-estudio-de-los-pacientes-que-recibieron-ect-en-el-hospital': ['Soledad Brescia', 'Soledad Brescia Médico Psiquiatra'],
    UY_1ee8d1588a288823f66be83686bdc974: [
      'María Soledad Brescia',
      'Profesora Adjunta de la Clínica Psiquiátrica. Facultad de Medicina. Universidad de la República. Montevideo, Uruguay.',
    ],
  },
  'martin-bouissa': {
    'spu:2009-consumo-de-sustancias-psicoactivas-en-pacientes-de': [
      'Martín Bouissa',
      'Martín Bouissa Médico Psiquiatra. Asistente de Clínica Psiquiátrica, Facultad de Medicina, UDELAR.',
    ],
  },
  'matilde-di-lorenzo': {
    'spu:2010-la-violencia-en-la-pericia-psiquiatrica-de-ninos-y': [
      'Matilde di Lorenzo',
      'Matilde di Lorenzo Prof. Adjunta de la Clínica de Psiquiatría Pediátrica, Facultad de Medicina, Universidad de la República. Perito Psiquiatra Forense.',
    ],
  },
  'mauricio-federico-toledo-nunez': {
    'openalex:W4313210629': ['Mauricio Toledo', 'Médico psiquiatra. Equipo Farmacología, Facultad de Medicina, UCLAEH.'],
    'spu:2012-estudio-de-consumo-de-benzodiacepinas-en-la-policlinica': [
      'Mauricio Toledo',
      'Mauricio Toledo Psiquiatra de la Policlínica del Hospital Vilardebó.',
    ],
    'spu:2017-evolucion-del-consumo-de-antipsicoticos-en-la-policlinica': [
      'Mauricio Toledo',
      'Mauricio Toledo Médico psiquiatra. Mgtr. en Farmacología, Universitat Autònoma de Barcelona. Unidad de Farmacología Clínica, Hospital Vilardebó, asse.',
    ],
    'spu:2021-estudio-de-utilizacion-de-psicofarmacos-en-usuarios-de-la': [
      'Mauricio Toledo',
      'Mauricio Toledo Médico psiquiatra. Unidad de Farmacología Clínica, Hospital Vilardebó, ASSE.',
    ],
    'spu:2022-prescripcion-de-antipsicoticos-de-deposito-en-la-policlinica': [
      'Mauricio Toledo',
      'Mauricio Toledo Médico psiquiatra. Magíster en Farmacología, Universitat Autònoma de Barcelona.',
    ],
    'spu:2024-geografias-de-prescripcion-y-consumo-de-antidepresivos-en': [
      'Mauricio Toledo',
      'Mauricio Toledo Médico psiquiatra, Udelar. Mag. en Farmacología, Universidad Autónoma de Barcelona, España. Profesor asociado Área Farmacología, Facultad de Medicina Universidad Claeh, Uruguay.',
    ],
    UY_8df81f7c854202e44b37825f0360f4d6: ['Mauricio Federico Toledo Nunez', ''],
    UY_a3d7a0385be959539a6353d95f08d4b4: [
      'Mauricio Toledo',
      'Psiquiatra. Hospital Vilardebó. Administración de los Servicios de Salud del Estado. Uruguay.',
    ],
  },
  'mikael-cabarro': {
    'researchgate:377398132': [
      'Mikael Cabarro',
      'Perfil de Egreso de Usuarios en Sala de la Unidad Docente Asistencial del Hospital Vilardebó de la Unidad Académica de Psiquiatría',
    ],
  },
  'mireille-haydee-oyarzun-secondo': {
    'spu:2011-problemas-relacionados-con-medicamentos-en-pacientes': [
      'Mireille Oyarzun',
      'Mireille Oyarzun Médico Residente de Psiquiatría, Clínica Psiquiátrica de la Facultad de Medicina, Universidad de la República.',
    ],
  },
  'natalia-aurrecochea-duval': {
    UY_2d10bdd83a121559aec504492c4f89e4: ['Natalia Aurrecochea', 'Dra. Natalia Aurrecochea (Asistente contratado Clínica Psiquiátrica)'],
  },
  'natalia-diaz-romero': {
    'openalex:W2172252048': [
      'Natalia Díaz',
      'Asistente de Clínica Psiquiátrica - Hospital de Clínicas - Facultad de Medicina - Universidad de la República.',
    ],
    'openalex:W3183070280': ['Natalia Díaz Romero', ''],
  },
  'natalia-estefania-andrade-urgiles': {
    'spu:2023-aportes-del-hospital-de-dia-para-la-atencion-de-ninos-as-y': [
      'Natalia Andrade',
      'Natalia Andrade Médica. Posgrado de Psiquiatría Pediátrica. Facultad de Medicina, Udelar.',
    ],
    'spu:2023-desarrollo-infantil-y-sus-principales-desafios-en-los': [
      'Natalia Andrade',
      'Natalia Andrade Unidad Académica de Psiquiatría Pediátrica, Facultad de Medicina, Udelar.',
    ],
  },
  'natalia-morales-bonfrisco': {
    'spu:2022-prescripcion-de-antipsicoticos-de-deposito-en-la-policlinica': [
      'Natalia Morales',
      'Natalia Morales Médica psiquiatra. Asistente de la Clínica Psiquiátrica, Facultad de Medicina, Udelar.',
    ],
  },
  'osvaldo-do-campo-coronato': {
    'spu:2009-consumo-de-sustancias-psicoactivas-en-pacientes-de': [
      'Osvaldo Do Campo',
      'Osvaldo Do Campo Médico Psiquiatra. Profesor Agregado de Clínica Psiquiátrica, Facultad de Medicina, UDELAR.',
    ],
  },
  'pablo-curbelo': {
    'spu:2012-implicancias-de-la-medicion-del-intervalo-qtc-como-estudio': ['Adrián Curbelo', 'Adrián Curbelo Médico Psiquiatra'],
  },
  'pablo-federico-fielitz-gentili': {
    'spu:2005-homicidios-en-la-colonia-bernardo-etchepare': [
      'Pablo Fielitz',
      'Pablo Fielitz Médico Psiquiatra. Ex Asistente de Clínica Psiquiátrica.',
    ],
    'spu:2006-homicidio-y-enfermedad-mental': [
      'Pablo Fielitz',
      'Pablo Fielitz Médico Psiquiatra. Prof. Adj. Clínica Psiquiátrica. Facultad de Medicina Universidad de la República.',
    ],
    'spu:2009-consumo-de-sustancias-psicoactivas-en-pacientes-de': [
      'Pablo Fielitz',
      'Pablo Fielitz Médico Psiquiatra. Profesor Adjunto de Clínica Psiquiátrica, Facultad de Medicina, UDELAR.',
    ],
  },
  'patricia-labraga-sbarbaro': {
    'spu:2017-correlacion-de-las-concentraciones-plasmaticas-de-clozapina': [
      'Patricia Labraga',
      'Patricia Labraga Médica psiquiatra. Hospital Vilardebó. Ex Prof. Adj. de Clínica Psiquiátrica, Facultad de Medicina, Udelar.',
    ],
  },
  'patricia-muniz': {
    'openalex:W1491861257': [
      'Patricia Muñiz Prechac',
      'Médico psiquiatra. UMIC, Hospital de Clínicas, Facultad de Medicina, Universidad de la',
    ],
    'openalex:W2132526177': ['Patricia Muñiz Prechac', ''],
  },
  'ricardo-acuna-pomies': {
    'spu:2004-servicio-de-emergencia-del-hospital-vilardebo': ['Ricardo Acuña', 'Ricardo Acuña Médico Psiquiatra.'],
  },
  'romina-aguerre': {
    UY_2d10bdd83a121559aec504492c4f89e4: ['Romina Aguerre', 'Dra. Romina Aguerre (Asistente contratado Clínica Psiquiátrica)'],
  },
  'rosario-perez': {
    'spu:2011-problemas-relacionados-con-medicamentos-en-pacientes': [
      'María del Rosario Pérez',
      'María del Rosario Pérez Ex Médico Residente de Psiquiatría, Clínica Psiquiátrica de la Facultad de Medicina, Universidad de la República.',
    ],
  },
  'santiago-del-priore': {
    'researchgate:377398132': [
      'Santiago del Priore',
      'Perfil de Egreso de Usuarios en Sala de la Unidad Docente Asistencial del Hospital Vilardebó de la Unidad Académica de Psiquiatría',
    ],
  },
  'sebastian-lema': {
    'researchgate:377398132': [
      'Sebastián Lema Spinelli',
      'Unidad Docente Asistencial del Hospital Vilardebó de la Unidad Académica de Psiquiatría Sebastián Lema',
    ],
    'researchgate:381468359': ['Sebastián Lema Spinelli', ''],
    'spu:2024-recomendaciones-clinicas-para-la-solicitud-de-evaluacion-de': [
      'Sebastián Lema',
      'Sebastián Lema Médico psiquiatra. Prof. Agdo. Unidad Académica de Psiquiatría, Facultad de Medicina, Udelar.',
    ],
    'spu:2026-asociacion-entre-cognicion-social-y-sintomatologia-depresiva': [
      'Sebastián Lema Spinelli',
      'Sebastián Lema Spinelli Unidad Académica de Psiquiatría, Facultad de Medicina (Udelar).',
    ],
    UY_dda2a018cbb4561369dce10e3cc9c530: [
      'Sebastián Lema Spinelli',
      'Unidad Académica de Psiquiatría Facultad de Medicina - Facultad de Ciencias Universidad de la República',
    ],
  },
  'silena-correa-pintos': {
    'spu:2023-revision-narrativa-de-escalas-para-cribado-de-trastorno': [
      'Silena Correa',
      'Silena Correa Médica psiquiatra. Maestranda en Investigación en Ciencias Médicas, ProInBio, Universidad de la Republica (Udelar).',
    ],
  },
  'soledad-garcia': {
    'spu:2011-pacientes-judiciales-en-el-hospital-vilardebo-en-el-ano-2010': [
      'Soledad García',
      'Soledad García Médica Psiquiatra. Asistente de Clínica Psiquiátrica, Facultad de Medicina, Universidad de la República.',
    ],
  },
  'susana-luisa-grunbaum-fagembaum': {
    'openalex:W7250215425': [
      'Susana Grunbaum',
      'Médica Psiquiatra. Montevideo, Uruguay. Alejandra López-Gómez(a) Manuela Costa(b) Rossana Trucillo(c) Susana Grunbaum(d)',
    ],
  },
  'sylvana-de-mattos': {
    UY_1ee8d1588a288823f66be83686bdc974: [
      'Sylvana Noel De Mattos',
      'Profesora Adjunta de la Clínica Psiquiátrica. Facultad de Medicina. Universidad de la República. Montevideo, Uruguay.',
    ],
  },
  'tamara-diaz-sanz-fernandez': {
    'researchgate:377398132': [
      'Tamara Díaz-Sanz',
      'Perfil de Egreso de Usuarios en Sala de la Unidad Docente Asistencial del Hospital Vilardebó de la Unidad Académica de Psiquiatría',
    ],
  },
  'vanessa-ems': {
    'openalex:W7214958564': [
      'Vanessa Ems',
      'ALEJANDRA MOREIRA(1), VANESSA EMS(1) (1) Unidad Académica de Psiquiatría. Facultad de Medicina, Universidad de la República.',
    ],
  },
  'vanessa-torowsky': {
    'researchgate:377398132': [
      'Vanessa Torowsky',
      'Perfil de Egreso de Usuarios en Sala de la Unidad Docente Asistencial del Hospital Vilardebó de la Unidad Académica de Psiquiatría',
    ],
  },
  'veronica-andrea-sosa-pisano': {
    'spu:2022-bienestar-y-burnout-en-psiquiatras-de-uruguay-estudio': ['Verónica Sosa Pisano', 'Verónica Sosa Pisano Médico psiquiatra.'],
  },
  'veronica-cintyha-cardeillac-curto': {
    'spu:2006-trastornos-siquiatricos-en-usuarios-de-un-refugio-del-plan': [
      'Verónica Cardeillac',
      'Verónica Cardeillac Médica Psiquiatra.',
    ],
  },
  'veronica-graziella-santos-spagnuolo': {
    'spu:2009-estudio-de-los-pacientes-que-recibieron-ect-en-el-hospital': ['Verónica Santos', 'Verónica Santos Médico Psiquiatra'],
  },
  'vicente-pardo-martinez': {
    'spu:2005-descripcion-y-evaluacion-de-un-programa-de-rehabilitacion': [
      'Vicente Pardo',
      'Vicente Pardo Médico Psiquiatra. Ex Profesor Adjunto de Clínica Psiquiátrica. Facultad de Medicina. Universidad de la República.',
    ],
    'spu:2014-evaluacion-de-resultados-de-un-programa-de-rehabilitacion': [
      'Vicente Pardo',
      'Vicente Pardo Médico psiquiatra. Ex Profesor Adjunto de Clínica Psiquiátrica. Facultad de Medicina, Universidad de la República.',
    ],
  },
  'viviana-porto': {
    UY_1ee8d1588a288823f66be83686bdc974: [
      'Viviana María Porto',
      'Asistente de la Clínica Psiquiátrica. Facultad de Medicina. Universidad de la República. Montevideo, Uruguay.',
    ],
  },
  'yamila-birriel': {
    'spu:2016-embarazo-en-pacientes-con-esquizofrenia': ['Yamila Birriel', 'Yamila Birriel Médica psiquiatra. Exresidente de psiquiatría.'],
  },
};
