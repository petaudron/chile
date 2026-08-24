import { describe, it, expect } from 'vitest';
import {
  calculateRutCheckDigit,
  parseRut,
  validateRut,
  formatRut,
  formatRutForDisplay,
} from '../rut.js';

describe('calculateRutCheckDigit', () => {
  it('calcula el dígito de RUTs conocidos', () => {
    expect(calculateRutCheckDigit('76123456')).toBe('0');
    expect(calculateRutCheckDigit('11111111')).toBe('1');
    expect(calculateRutCheckDigit('12345678')).toBe('5');
    expect(calculateRutCheckDigit('1')).toBe('9');
  });

  it('devuelve K cuando el resto da 10', () => {
    // El resto 10 se escribe K.
    expect(calculateRutCheckDigit('20347878')).toBe('K');
  });

  it('devuelve 0 cuando el resto da 11', () => {
    expect(calculateRutCheckDigit('10000004')).toBe('0');
  });

  it('falla con cuerpo vacío', () => {
    expect(() => calculateRutCheckDigit('')).toThrow();
  });
});

describe('parseRut', () => {
  it('acepta cualquier formato de entrada', () => {
    const esperado = { body: '76123456', checkDigit: '0' };
    expect(parseRut('76.123.456-0')).toEqual(esperado);
    expect(parseRut('761234560')).toEqual(esperado);
    expect(parseRut('76123456-0')).toEqual(esperado);
    expect(parseRut(' 76 123 456 - 0 ')).toEqual(esperado);
  });

  it('normaliza la k minúscula a mayúscula', () => {
    expect(parseRut('20347878-k')?.checkDigit).toBe('K');
  });

  it('descarta los ceros a la izquierda del cuerpo', () => {
    expect(parseRut('0076123456-0')?.body).toBe('76123456');
  });

  it('devuelve null con basura', () => {
    expect(parseRut('')).toBeNull();
    expect(parseRut('7')).toBeNull();
    expect(parseRut('abc-d')).toBeNull();
    expect(parseRut('-0')).toBeNull();
  });
});

describe('validateRut', () => {
  it('valida RUTs correctos', () => {
    expect(validateRut('76.123.456-0')).toBe(true);
    expect(validateRut('11.111.111-1')).toBe(true);
    expect(validateRut('20347878-K')).toBe(true);
  });

  it('rechaza el dígito verificador equivocado', () => {
    expect(validateRut('76.123.456-7')).toBe(false);
    expect(validateRut('11.111.111-2')).toBe(false);
  });

  it('rechaza entradas irreconocibles sin lanzar', () => {
    expect(validateRut('')).toBe(false);
    expect(validateRut('no es un rut')).toBe(false);
  });

  it('es consistente con calculateRutCheckDigit para cualquier cuerpo', () => {
    for (let body = 1; body <= 3000; body += 7) {
      const dv = calculateRutCheckDigit(String(body));
      expect(validateRut(`${body}-${dv}`)).toBe(true);
    }
  });
});

describe('formatRut', () => {
  it('normaliza al formato de almacenamiento', () => {
    expect(formatRut('76.123.456-0')).toBe('76123456-0');
    expect(formatRut('761234560')).toBe('76123456-0');
    expect(formatRut('20347878k')).toBe('20347878-K');
  });

  it('lanza si el RUT no es válido, en vez de guardar basura', () => {
    expect(() => formatRut('76.123.456-7')).toThrow(/dígito verificador/);
  });

  it('lanza si el formato es irreconocible', () => {
    expect(() => formatRut('hola')).toThrow(/irreconocible/);
  });

  it('es idempotente', () => {
    const once = formatRut('76.123.456-0');
    expect(formatRut(once)).toBe(once);
  });
});

describe('formatRutForDisplay', () => {
  it('agrega los puntos', () => {
    expect(formatRutForDisplay('761234560')).toBe('76.123.456-0');
    expect(formatRutForDisplay('1-9')).toBe('1-9');
    expect(formatRutForDisplay('12345678-5')).toBe('12.345.678-5');
  });
});
