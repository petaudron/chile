import { describe, it, expect } from 'vitest';
import {
  IVA_RATE,
  assertCLP,
  formatCLP,
  formatCLPBare,
  calculateIva,
  withIva,
  netFromGross,
  sumCLP,
} from '../money.js';

describe('assertCLP', () => {
  it('acepta enteros, incluido el cero y los negativos', () => {
    expect(() => assertCLP(0)).not.toThrow();
    expect(() => assertCLP(1250000)).not.toThrow();
    expect(() => assertCLP(-5000)).not.toThrow();
  });

  it('rechaza decimales con un mensaje que dice qué hacer', () => {
    expect(() => assertCLP(1000.5)).toThrow(/pesos enteros/);
  });

  it('rechaza NaN e infinito', () => {
    expect(() => assertCLP(NaN)).toThrow();
    expect(() => assertCLP(Infinity)).toThrow();
  });
});

describe('formatCLP', () => {
  it('usa punto como separador de miles y no muestra decimales', () => {
    expect(formatCLP(1250000)).toBe('$1.250.000');
    expect(formatCLP(1000)).toBe('$1.000');
    expect(formatCLP(999)).toBe('$999');
    expect(formatCLP(0)).toBe('$0');
  });

  it('pone el signo antes del peso, no después', () => {
    expect(formatCLP(-1250000)).toBe('-$1.250.000');
  });

  it('formatCLPBare no lleva símbolo', () => {
    expect(formatCLPBare(1250000)).toBe('1.250.000');
    expect(formatCLPBare(-1000)).toBe('-1.000');
  });

  it('se niega a formatear un float', () => {
    expect(() => formatCLP(1000.5)).toThrow();
  });
});

describe('calculateIva', () => {
  it('aplica el 19% y redondea al peso', () => {
    expect(IVA_RATE).toBe(0.19);
    expect(calculateIva(1000)).toBe(190);
    expect(calculateIva(100000)).toBe(19000);
  });

  it('redondea, no trunca', () => {
    // 1 * 0,19 = 0,19 → 0
    expect(calculateIva(1)).toBe(0);
    // 3 * 0,19 = 0,57 → 1
    expect(calculateIva(3)).toBe(1);
  });

  it('el resultado siempre es entero', () => {
    for (let net = 0; net < 5000; net += 37) {
      expect(Number.isInteger(calculateIva(net))).toBe(true);
    }
  });
});

describe('withIva', () => {
  it('descompone neto, IVA y total', () => {
    expect(withIva(1000000)).toEqual({ net: 1000000, iva: 190000, total: 1190000 });
  });

  it('el total siempre es neto más IVA, sin sorpresas de redondeo', () => {
    for (let net = 0; net < 20000; net += 131) {
      const r = withIva(net);
      expect(r.total).toBe(r.net + r.iva);
      expect(Number.isInteger(r.total)).toBe(true);
    }
  });
});

describe('netFromGross', () => {
  it('vuelve al neto desde un bruto', () => {
    expect(netFromGross(1190000)).toBe(1000000);
  });

  it('el ida y vuelta es estable: volver del bruto al neto devuelve el original', () => {
    // Verificado a mano sobre 2.000.000 de valores; acá se cubre un rango representativo
    // para que el test corra rápido y siga siendo una red si alguien cambia el redondeo.
    for (let net = 1; net < 20000; net++) {
      expect(netFromGross(withIva(net).total), `neto ${net}`).toBe(net);
    }
  });
});

describe('sumCLP', () => {
  it('suma redondeando cada línea antes de acumular', () => {
    expect(sumCLP([1000, 2000, 3000])).toBe(6000);
    expect(sumCLP([])).toBe(0);
  });

  it('coincide con lo que el cliente suma a mano en la cotización', () => {
    const lineas = [1000 / 3, 2000 / 3, 5000 / 7];
    const redondeadas = lineas.map((l) => Math.round(l));
    expect(sumCLP(lineas)).toBe(redondeadas.reduce((a, b) => a + b, 0));
  });
});
