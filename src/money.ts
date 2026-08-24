/**
 * Dinero en pesos chilenos.
 *
 * Regla del estándar: el CLP es **entero, nunca float**. Un peso no se divide.
 * Trabajar con decimales acá termina en totales que no cuadran con la factura.
 */

/** IVA chileno. Se aplica al final, sobre el neto. */
export const IVA_RATE = 0.19;

/** Un monto en pesos chilenos. Siempre entero. */
export type CLP = number;

export interface AmountWithIva {
  /** Monto neto, sin IVA. */
  net: CLP;
  /** IVA calculado sobre el neto. */
  iva: CLP;
  /** Neto + IVA. */
  total: CLP;
}

/**
 * Falla si el monto no es un entero finito.
 * Se usa en los bordes: al recibir un monto desde un formulario o desde la BD.
 */
export function assertCLP(amount: number): asserts amount is CLP {
  if (!Number.isFinite(amount)) {
    throw new Error(`Monto en CLP inválido: ${amount}`);
  }
  if (!Number.isInteger(amount)) {
    throw new Error(
      `El CLP se maneja en pesos enteros, sin decimales. Llegó ${amount}. ` +
        'Redondea antes de guardar, no al mostrar.',
    );
  }
}

const NUMBER_FORMAT = new Intl.NumberFormat('es-CL');

/**
 * Formato de despliegue: `$1.250.000`. Punto como separador de miles, sin decimales.
 *
 * No se usa `Intl.NumberFormat` con `style: "currency"` a propósito: en algunos entornos
 * antepone `CLP` o mete un espacio no separable que rompe el layout. Este helper arma el
 * símbolo a mano y es estable en todas partes.
 */
export function formatCLP(amount: number): string {
  assertCLP(amount);
  const sign = amount < 0 ? '-' : '';
  return `${sign}$${NUMBER_FORMAT.format(Math.abs(amount))}`;
}

/** Igual que `formatCLP` pero sin el símbolo: `1.250.000`. Para tablas con encabezado en $. */
export function formatCLPBare(amount: number): string {
  assertCLP(amount);
  const sign = amount < 0 ? '-' : '';
  return `${sign}${NUMBER_FORMAT.format(Math.abs(amount))}`;
}

/** Calcula el IVA sobre un neto. Redondea al peso. */
export function calculateIva(net: number): CLP {
  assertCLP(net);
  return Math.round(net * IVA_RATE);
}

/** Descompone un neto en neto + IVA + total. El IVA se calcula al final, sobre el neto. */
export function withIva(net: number): AmountWithIva {
  const iva = calculateIva(net);
  return { net, iva, total: net + iva };
}

/**
 * Extrae el neto de un monto que ya trae IVA incluido.
 *
 * Con redondeo al peso en las dos direcciones el ida y vuelta es estable:
 * `netFromGross(withIva(n).total) === n` para todo n de 1 a 2.000.000 — está verificado
 * en los tests. Aun así el estándar guarda el **neto**, porque el bruto depende de la
 * tasa vigente y el neto no.
 */
export function netFromGross(gross: number): CLP {
  assertCLP(gross);
  return Math.round(gross / (1 + IVA_RATE));
}

/**
 * Suma una lista de montos redondeando cada línea antes de acumular.
 *
 * Redondear al final en vez de por línea produce totales que no coinciden con lo que el
 * cliente ve sumando la cotización a mano.
 */
export function sumCLP(amounts: readonly number[]): CLP {
  return amounts.reduce<CLP>((acc, amount) => {
    const rounded = Math.round(amount);
    assertCLP(rounded);
    return acc + rounded;
  }, 0);
}
