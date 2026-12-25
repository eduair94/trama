/* What more than one test file needs. */

export const DEPARTMENTS =
  'Artigas,Canelones,Cerro Largo,Colonia,Durazno,Flores,Florida,Lavalleja,Maldonado,Montevideo,Paysandú,Río Negro,Rivera,Rocha,Salto,San José,Soriano,Tacuarembó,Treinta y Tres'.split(
    ',',
  );
/** What a phone dials: a short line (*1020, 1934), or eight or nine digits, or 0800. */
export const DIALLABLE = /^(\*?\d{3,4}|0800 \d{4,5}|1950 \d{4}|2\d{3} \d{4}|4\d{3} \d{4}|09\d \d{3} \d{3}|\*\d{4})$/;
