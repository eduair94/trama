/** Numbers with enough digits to be nothing but a phone. Short ones (1997, 1934) could be a year, so they stay as text, but for the emergency (911), the poison centre (1722) and the ambulance, which is "al 105" in a sentence. */
export const DIALLED =
  /((?:\*|\b)(?:0800 \d{4,5}|1950 \d{4}|(?:2|4)\d{3} \d{4}|09\d \d{3} \d{3})\b|\*\d{4}\b|\b911\b|\b1722\b|(?<=\bal )105\b)/;
