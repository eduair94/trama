import type { Said } from './ai-uses';

/*
 * What to ask before a tool with artificial intelligence or a camera is used with patients, and what the rules of Uruguay
 * say. Each `why` is in the sources it cites. What the rules say is what their text says: how they apply to one case is for
 * a lawyer, and the page says so.
 */
export interface Check {
  ask: string;
  why: Said;
  /** What a good answer looks like. */
  good: string;
}
export const CHECKS: Check[] = [
  {
    ask: '¿Con quiénes se probó?',
    why: {
      text: 'Un equipo de Brasil probó su propio programa con niños y video nuevos. El AUC cayó a 0,56, casi como una moneda.',
      from: ['franco-2023'],
    },
    good: 'Una prueba con personas de otro centro, parecidas a las que atendés.',
  },
  {
    ask: '¿Cuántos avisos son correctos en un lugar como el mío?',
    why: {
      text: 'Una app de autismo publica un valor predictivo de 40,6 % frente a niños de desarrollo típico. Con la frecuencia de la población, su propia tabla da 8,8 %.',
      from: ['perochon-2023'],
    },
    good: 'La cuenta hecha con la frecuencia de tu servicio. Podés hacerla en nuestra calculadora.',
  },
  {
    ask: '¿Cuántas personas quedan sin respuesta?',
    why: {
      text: 'Un producto autorizado en Estados Unidos dejó sin resultado a 68 % de los niños de su ensayo.',
      from: ['fda-den200069-2021'],
    },
    good: 'La cifra sobre todas las personas evaluadas y no sólo sobre las que recibieron un resultado.',
  },
  {
    ask: '¿Acierta igual con todas las personas?',
    why: {
      text: 'En Estados Unidos, la especificidad de una app fue 53,6 % en 28 niños negros y 82,7 % en niños blancos.',
      from: ['perochon-2023'],
    },
    good: 'Resultados por sexo, edad, tono de piel e idioma, con la cantidad de personas de cada grupo.',
  },
  {
    ask: '¿Quién hizo y quién pagó el estudio?',
    why: {
      text: 'De nueve estudios sobre cámaras con un programa que mide a la persona, ocho declararon un conflicto de interés.',
      from: ['griffiths-revision-vigilancia-2024'],
    },
    good: 'Al menos un estudio hecho y pagado por alguien ajeno a la empresa.',
  },
  {
    ask: '¿Se retiró o se corrigió alguno de los estudios?',
    why: {
      text: 'El estudio que calculaba un ahorro con cámaras en salas fue retirado en 2026.',
      from: ['buckley-retractacion-2026'],
    },
    good: 'Una búsqueda de cada estudio en PubMed o en Retraction Watch el día de la compra.',
  },
  {
    ask: '¿Mejoró a las personas o sólo acertó?',
    why: {
      text: 'Un programa de alertas se asoció con menos intentos registrados. No hubo sorteo y no se vio una diferencia en las muertes.',
      from: ['mccarthy-reach-vet-2021'],
    },
    good: 'Un ensayo que comparó usar la herramienta con no usarla y midió la salud de las personas.',
  },
  {
    ask: '¿Cómo se pide permiso y qué pasa con quien dice que no?',
    why: {
      text: 'Cuando un hospital inglés pidió permiso para usar cámaras, aceptaron 16 de 38 pacientes.',
      from: ['leicestershire-piloto-2025'],
    },
    good: 'Permiso expreso y escrito, la misma atención para quien no acepta y un plan para quien no puede decidir.',
  },
  {
    ask: '¿Quién responde al aviso, y en cuánto tiempo?',
    why: {
      text: 'En un servicio con chatbot, un clínico logró hablar con 42,4 % de las personas que dieron una alerta.',
      from: ['glasner-alertas-2026'],
    },
    good: 'Una persona con nombre y horario, también de noche y en fin de semana.',
  },
  {
    ask: '¿Qué pasa cuando el programa cambia?',
    why: {
      text: 'El regulador de Estados Unidos aprobó por adelantado un plan de cambios. Con él, un fabricante puede volver a entrenar su modelo sin otra autorización.',
      from: ['fda-k243558-2025'],
    },
    good: 'Un aviso de cada versión nueva y una revisión del acierto con tus propios casos.',
  },
];

export interface Rule {
  name: string;
  /** What its text asks. */
  asks: string;
  from: string;
}
export const RULES: Rule[] = [
  {
    name: 'Ley 18.331, de datos personales',
    asks: 'El dato de salud es un dato sensible. Para tratarlo pide consentimiento expreso y escrito, con excepciones para quienes atienden a la persona.',
    from: 'uy-ley-18331-2008',
  },
  {
    name: 'Resolución 24/026 de la URCDP',
    asks: 'Quien usa IA con datos personales tiene que hacer una evaluación de impacto. Lo que el programa deduce de una persona puede ser un dato personal y tiene la misma protección.',
    from: 'uy-urcdp-resolucion-24-2026',
  },
  {
    name: 'Ley 19.529, de salud mental',
    asks: 'Da derecho a una atención con fundamento científico, a la intimidad y a no recibir tratamientos experimentales sin consentimiento informado.',
    from: 'uy-ley-19529-2017',
  },
  {
    name: 'Ley 18.335, de derechos de pacientes',
    asks: 'El consentimiento queda en la historia clínica y la persona puede retirarlo. Tiene derecho a saber quién interviene en su asistencia.',
    from: 'uy-ley-18335-2008',
  },
  {
    name: 'Decreto 428/022, de productos médicos',
    asks: 'Un programa con un fin médico es un producto médico y se registra. El que informa un diagnóstico o un tratamiento es de clase II o más. El que se usa sólo en una investigación está exento del registro. No se puede vender ni usar para otra cosa.',
    from: 'uy-decreto-428-2022-mercosur',
  },
  {
    name: 'Registro del MSP de salud e IA',
    asks: 'El Ministerio abrió un registro para que los servicios anoten sus sistemas con IA y clasifiquen su riesgo.',
    from: 'uy-msp-registro-salud-ia-2026',
  },
  {
    name: 'Ley 19.869, de telemedicina',
    asks: 'La telemedicina complementa la atención. Pide consentimiento expreso para cada acto médico.',
    from: 'uy-ley-19869-2020',
  },
  {
    name: 'Decreto 158/019, de investigación',
    asks: 'Todo estudio con personas necesita antes la aprobación de un comité de ética acreditado.',
    from: 'uy-decreto-158-2019',
  },
];

/** For whoever is offered a tool, or finds one. */
export const MY_QUESTIONS = [
  '¿Una IA escucha, mira o lee esta consulta?',
  '¿Qué hace con mi voz, mi imagen o lo que escribo?',
  '¿Quién lo ve y cuándo se borra?',
  '¿Puedo decir que no y recibir la misma atención?',
  'Si el programa da un resultado, ¿quién lo revisa conmigo?',
  '¿Qué hago si el resultado me preocupa?',
];
