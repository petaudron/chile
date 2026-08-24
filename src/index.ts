/**
 * @petaudron/chile — utilidades chilenas compartidas.
 *
 * Reemplaza las cuatro implementaciones paralelas que había en terrax, farmbase,
 * medicolofy y preuntados. Un bug en el dígito verificador del RUT se arregla acá y
 * llega a todos, en vez de arreglarse cuatro veces.
 *
 * Cero dependencias a propósito: entra en un backend, en un Next y en un Expo sin
 * arrastrar nada.
 */

export {
  type Rut,
  type RutParts,
  calculateRutCheckDigit,
  parseRut,
  validateRut,
  formatRut,
  formatRutForDisplay,
} from './rut.js';

export {
  type CLP,
  type AmountWithIva,
  IVA_RATE,
  assertCLP,
  formatCLP,
  formatCLPBare,
  calculateIva,
  withIva,
  netFromGross,
  sumCLP,
} from './money.js';

export {
  CHILE_TIMEZONE,
  chileOffsetMinutes,
  fromChileTime,
  nowInChile,
  startOfDayInChile,
  endOfDayInChile,
  addDaysInChile,
  formatDate,
  formatDateTime,
  formatDateLong,
  monthName,
  isSameDayInChile,
  daysBetweenInChile,
} from './dates.js';

export {
  type Region,
  type Comuna,
  REGIONES,
  COMUNAS,
  slugify,
  findComuna,
  findComunaByName,
  comunasOfRegion,
  findRegion,
  isValidComuna,
} from './comunas.js';
