/**
 * RUT chileno: validación, formato y dígito verificador.
 *
 * Formato canónico del estándar: sin puntos y con guion — `76123456-0`.
 * El dígito verificador se escribe en mayúscula cuando es K.
 */

/** Un RUT ya normalizado: cuerpo sin puntos, guion, dígito verificador. */
export type Rut = string;

/** Cuerpo y dígito verificador por separado. */
export interface RutParts {
  /** Cuerpo sin puntos ni guion, sin ceros a la izquierda. */
  body: string;
  /** Dígito verificador: '0'–'9' o 'K'. */
  checkDigit: string;
}

const CLEAN = /[^0-9kK]/g;

/**
 * Calcula el dígito verificador de un cuerpo de RUT (módulo 11).
 *
 * Los multiplicadores van de 2 a 7 y se repiten, aplicados de derecha a izquierda.
 */
export function calculateRutCheckDigit(body: string): string {
  const digits = body.replace(/\D/g, '');
  if (digits.length === 0) {
    throw new Error('El cuerpo del RUT no puede estar vacío.');
  }

  let sum = 0;
  let multiplier = 2;

  for (let i = digits.length - 1; i >= 0; i--) {
    // digits está validado como solo dígitos, así que el índice siempre existe.
    sum += Number(digits[i]) * multiplier;
    multiplier = multiplier === 7 ? 2 : multiplier + 1;
  }

  const remainder = 11 - (sum % 11);
  if (remainder === 11) return '0';
  if (remainder === 10) return 'K';
  return String(remainder);
}

/**
 * Separa un RUT en cuerpo y dígito verificador, sin validar.
 * Acepta cualquier formato de entrada: `76.123.456-0`, `761234567`, `76123456 7`.
 */
export function parseRut(input: string): RutParts | null {
  const clean = input.replace(CLEAN, '').toUpperCase();
  if (clean.length < 2) return null;

  const checkDigit = clean.slice(-1);
  const body = clean.slice(0, -1).replace(/^0+/, '');

  if (body.length === 0) return null;
  if (/\D/.test(body)) return null;
  if (!/^[0-9K]$/.test(checkDigit)) return null;

  return { body, checkDigit };
}

/**
 * Valida un RUT contra su dígito verificador.
 * Acepta cualquier formato de entrada.
 */
export function validateRut(input: string): boolean {
  const parts = parseRut(input);
  if (!parts) return false;
  return calculateRutCheckDigit(parts.body) === parts.checkDigit;
}

/**
 * Normaliza un RUT al formato de almacenamiento del estándar: `76123456-0`.
 * Lanza si el RUT no es válido — no se guarda un RUT que no cuadra.
 */
export function formatRut(input: string): Rut {
  const parts = parseRut(input);
  if (!parts) {
    throw new Error(`RUT con formato irreconocible: ${input}`);
  }
  if (calculateRutCheckDigit(parts.body) !== parts.checkDigit) {
    throw new Error(
      `El RUT ${parts.body}-${parts.checkDigit} no es válido. Revisa el dígito verificador.`,
    );
  }
  return `${parts.body}-${parts.checkDigit}`;
}

/**
 * Formato de presentación con puntos: `76.123.456-0`.
 * Solo para mostrar. Lo que se guarda es siempre `formatRut`.
 */
export function formatRutForDisplay(input: string): string {
  const canonical = formatRut(input);
  const [body, checkDigit] = canonical.split('-') as [string, string];
  const withDots = body.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `${withDots}-${checkDigit}`;
}
