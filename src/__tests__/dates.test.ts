import { describe, it, expect } from 'vitest';
import {
  CHILE_TIMEZONE,
  chileOffsetMinutes,
  fromChileTime,
  startOfDayInChile,
  endOfDayInChile,
  addDaysInChile,
  formatDate,
  formatDateTime,
  formatDateLong,
  monthName,
  isSameDayInChile,
  daysBetweenInChile,
} from '../dates.js';

describe('CHILE_TIMEZONE', () => {
  it('es la zona continental', () => {
    expect(CHILE_TIMEZONE).toBe('America/Santiago');
  });
});

describe('chileOffsetMinutes', () => {
  it('Chile está al oeste de UTC todo el año', () => {
    const enero = new Date('2026-01-15T12:00:00Z');
    const julio = new Date('2026-07-15T12:00:00Z');
    expect(chileOffsetMinutes(enero)).toBeLessThan(0);
    expect(chileOffsetMinutes(julio)).toBeLessThan(0);
  });

  it('el desfase cambia entre verano e invierno', () => {
    const enero = new Date('2026-01-15T12:00:00Z');
    const julio = new Date('2026-07-15T12:00:00Z');
    expect(chileOffsetMinutes(enero)).not.toBe(chileOffsetMinutes(julio));
  });
});

describe('formatDate', () => {
  it('usa dd/mm/aaaa', () => {
    // 2026-03-12 15:00 UTC es el 12 de marzo en Chile.
    expect(formatDate(new Date('2026-03-12T15:00:00Z'))).toBe('12/03/2026');
  });

  it('rellena con cero a la izquierda', () => {
    expect(formatDate(new Date('2026-01-05T15:00:00Z'))).toBe('05/01/2026');
  });

  it('usa el día de Chile, no el de UTC', () => {
    // 03:00 UTC del día 2 es todavía el día 1 en Chile.
    const d = new Date('2026-06-02T02:00:00Z');
    expect(formatDate(d)).toBe('01/06/2026');
  });
});

describe('formatDateTime y formatDateLong', () => {
  it('formatDateTime agrega HH:MM en hora de Chile', () => {
    const d = new Date('2026-06-15T18:30:00Z');
    expect(formatDateTime(d)).toMatch(/^15\/06\/2026 \d{2}:30$/);
  });

  it('formatDateLong escribe el mes en palabras', () => {
    expect(formatDateLong(new Date('2026-03-12T15:00:00Z'))).toBe('12 de marzo de 2026');
  });

  it('monthName cubre los doce meses', () => {
    expect(monthName(1)).toBe('enero');
    expect(monthName(12)).toBe('diciembre');
    expect(() => monthName(0)).toThrow();
    expect(() => monthName(13)).toThrow();
  });
});

describe('startOfDayInChile', () => {
  it('es el primer instante del día: un minuto antes ya es el día anterior', () => {
    // Recorre un año entero, así que pasa por los dos cambios de horario.
    // Esta es la propiedad verdadera. Decir "siempre cae a las 00:00" sería falso: el día
    // en que empieza el horario de verano, la medianoche no existe.
    for (let dia = 0; dia < 365; dia += 1) {
      const d = new Date(Date.UTC(2026, 0, 1, 12, 0, 0) + dia * 86_400_000);
      const inicio = startOfDayInChile(d);

      expect(formatDate(inicio), `día ${dia}`).toBe(formatDate(d));

      const unMinutoAntes = new Date(inicio.getTime() - 60_000);
      expect(formatDate(unMinutoAntes), `día ${dia}`).not.toBe(formatDate(d));
    }
  });

  it('cae a medianoche los 364 días en que la medianoche existe', () => {
    let excepciones = 0;
    for (let dia = 0; dia < 365; dia += 1) {
      const d = new Date(Date.UTC(2026, 0, 1, 12, 0, 0) + dia * 86_400_000);
      if (!formatDateTime(startOfDayInChile(d)).endsWith('00:00')) excepciones++;
    }
    // La única es el 6 de septiembre de 2026, cuando parte el horario de verano.
    expect(excepciones).toBe(1);
  });

  it('es idempotente', () => {
    const d = new Date('2026-09-15T04:00:00Z');
    const once = startOfDayInChile(d);
    expect(startOfDayInChile(once).getTime()).toBe(once.getTime());
  });

  it('el día en que empieza el horario de verano devuelve 01:00, porque la medianoche no existe', () => {
    // 2026-09-06: el reloj salta de 23:59 a 01:00. No hay 00:00 ese día en Chile.
    const d = new Date('2026-09-06T12:00:00Z');
    expect(formatDateTime(startOfDayInChile(d))).toBe('06/09/2026 01:00');
  });
});

describe('endOfDayInChile', () => {
  it('cae a las 23:59 del mismo día chileno', () => {
    for (let dia = 0; dia < 365; dia += 7) {
      const d = new Date(Date.UTC(2026, 0, 1, 12, 0, 0) + dia * 86_400_000);
      const fin = endOfDayInChile(d);
      expect(formatDateTime(fin)).toBe(`${formatDate(d)} 23:59`);
    }
  });

  it('el fin del día es posterior al inicio', () => {
    const d = new Date('2026-09-06T12:00:00Z');
    expect(endOfDayInChile(d).getTime()).toBeGreaterThan(startOfDayInChile(d).getTime());
  });
});

describe('fromChileTime', () => {
  it('construye el instante correcto a partir de hora chilena', () => {
    const d = fromChileTime(2026, 3, 12, 9, 30, 0);
    expect(formatDateTime(d)).toBe('12/03/2026 09:30');
  });

  it('cruza el cambio de mes y de año', () => {
    expect(formatDate(fromChileTime(2026, 12, 31, 23, 0, 0))).toBe('31/12/2026');
    expect(formatDate(fromChileTime(2027, 1, 1, 0, 30, 0))).toBe('01/01/2027');
  });
});

describe('addDaysInChile', () => {
  it('mantiene la hora local aunque haya cambio de horario en medio', () => {
    // Toma cualquier día y suma uno: la hora local no debe moverse.
    for (let dia = 0; dia < 365; dia += 11) {
      const d = new Date(Date.UTC(2026, 0, 1, 15, 0, 0) + dia * 86_400_000);
      const hora = formatDateTime(d).slice(-5);
      expect(formatDateTime(addDaysInChile(d, 1)).slice(-5)).toBe(hora);
    }
  });

  it('acepta días negativos', () => {
    const d = fromChileTime(2026, 3, 12, 10, 0, 0);
    expect(formatDate(addDaysInChile(d, -1))).toBe('11/03/2026');
  });
});

describe('isSameDayInChile y daysBetweenInChile', () => {
  it('dos instantes del mismo día chileno son el mismo día', () => {
    const a = fromChileTime(2026, 5, 10, 0, 5, 0);
    const b = fromChileTime(2026, 5, 10, 23, 55, 0);
    expect(isSameDayInChile(a, b)).toBe(true);
  });

  it('cuenta días calendario, no bloques de 24 horas', () => {
    const a = fromChileTime(2026, 5, 10, 23, 0, 0);
    const b = fromChileTime(2026, 5, 11, 1, 0, 0);
    expect(daysBetweenInChile(a, b)).toBe(1);
  });

  it('cuenta correcto aunque el tramo cruce el cambio de horario', () => {
    const a = fromChileTime(2026, 3, 20, 12, 0, 0);
    const b = fromChileTime(2026, 4, 20, 12, 0, 0);
    expect(daysBetweenInChile(a, b)).toBe(31);
  });
});
