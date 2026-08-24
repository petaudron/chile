import { describe, it, expect } from 'vitest';
import {
  REGIONES,
  COMUNAS,
  slugify,
  findComuna,
  findComunaByName,
  comunasOfRegion,
  findRegion,
  isValidComuna,
} from '../comunas.js';

/**
 * Cuentas oficiales de comunas por región. Si alguna no cuadra, el listado está
 * incompleto o le sobra una — y este test es lo único que lo pilla.
 */
const CUENTA_OFICIAL: Record<string, number> = {
  '15': 4, // Arica y Parinacota
  '01': 7, // Tarapacá
  '02': 9, // Antofagasta
  '03': 9, // Atacama
  '04': 15, // Coquimbo
  '05': 38, // Valparaíso
  '13': 52, // Metropolitana
  '06': 33, // O'Higgins
  '07': 30, // Maule
  '16': 21, // Ñuble
  '08': 33, // Biobío
  '09': 32, // La Araucanía
  '14': 12, // Los Ríos
  '10': 30, // Los Lagos
  '11': 10, // Aysén
  '12': 11, // Magallanes
};

describe('REGIONES', () => {
  it('son las 16', () => {
    expect(REGIONES).toHaveLength(16);
  });

  it('cada región tiene la cantidad oficial de comunas', () => {
    for (const region of REGIONES) {
      expect(
        region.comunas.length,
        `${region.name} (${region.code}) debería tener ${CUENTA_OFICIAL[region.code]} comunas`,
      ).toBe(CUENTA_OFICIAL[region.code]);
    }
  });

  it('no hay códigos de región repetidos', () => {
    const codes = REGIONES.map((r) => r.code);
    expect(new Set(codes).size).toBe(codes.length);
  });

  it('van de norte a sur: Arica primero, Magallanes último', () => {
    expect(REGIONES[0]?.code).toBe('15');
    expect(REGIONES[REGIONES.length - 1]?.code).toBe('12');
  });
});

describe('COMUNAS', () => {
  it('son 346', () => {
    expect(COMUNAS).toHaveLength(346);
  });

  it('el total cuadra con la suma de las cuentas por región', () => {
    const suma = Object.values(CUENTA_OFICIAL).reduce((a, b) => a + b, 0);
    expect(COMUNAS).toHaveLength(suma);
  });

  it('no hay slugs repetidos', () => {
    const slugs = COMUNAS.map((c) => c.slug);
    const repetidos = slugs.filter((s, i) => slugs.indexOf(s) !== i);
    expect(repetidos).toEqual([]);
  });

  it('cada comuna apunta a una región que existe', () => {
    for (const comuna of COMUNAS) {
      expect(findRegion(comuna.regionCode), comuna.name).toBeDefined();
    }
  });

  it('ninguna comuna tiene el nombre vacío ni espacios de más', () => {
    for (const comuna of COMUNAS) {
      expect(comuna.name).toBe(comuna.name.trim());
      expect(comuna.name.length).toBeGreaterThan(2);
    }
  });
});

describe('slugify', () => {
  it('saca las tildes y la eñe', () => {
    expect(slugify('Ñuñoa')).toBe('nunoa');
    expect(slugify('Peñalolén')).toBe('penalolen');
    expect(slugify('Valparaíso')).toBe('valparaiso');
  });

  it('convierte los espacios en guiones', () => {
    expect(slugify('Villa Alemana')).toBe('villa-alemana');
    expect(slugify('San Pedro de la Paz')).toBe('san-pedro-de-la-paz');
  });

  it('saca el apóstrofo', () => {
    expect(slugify("O'Higgins")).toBe('ohiggins');
  });

  it('es idempotente', () => {
    for (const comuna of COMUNAS) {
      expect(slugify(comuna.slug)).toBe(comuna.slug);
    }
  });
});

describe('findComuna', () => {
  it('encuentra por slug', () => {
    expect(findComuna('colina')?.name).toBe('Colina');
    expect(findComuna('nunoa')?.regionName).toBe('Metropolitana');
  });

  it('devuelve undefined si no existe', () => {
    expect(findComuna('narnia')).toBeUndefined();
  });
});

describe('findComunaByName', () => {
  it('tolera cómo lo escribió el usuario en un campo libre', () => {
    expect(findComunaByName('ñuñoa')?.slug).toBe('nunoa');
    expect(findComunaByName('NUNOA')?.slug).toBe('nunoa');
    expect(findComunaByName('  Villa Alemana  ')?.slug).toBe('villa-alemana');
  });

  it('encuentra todas las comunas por su propio nombre', () => {
    for (const comuna of COMUNAS) {
      expect(findComunaByName(comuna.name)?.slug, comuna.name).toBe(comuna.slug);
    }
  });
});

describe('comunasOfRegion', () => {
  it('devuelve las comunas de la región', () => {
    expect(comunasOfRegion('13')).toHaveLength(52);
    expect(comunasOfRegion('15').map((c) => c.name)).toContain('Arica');
  });

  it('devuelve vacío para un código que no existe', () => {
    expect(comunasOfRegion('99')).toEqual([]);
  });
});

describe('isValidComuna', () => {
  it('es el guardia del borde', () => {
    expect(isValidComuna('colina')).toBe(true);
    expect(isValidComuna('Colina')).toBe(false);
    expect(isValidComuna('')).toBe(false);
  });
});

describe('casos que aparecen en mis proyectos', () => {
  it('la zona de operación de terrax existe completa', () => {
    for (const slug of ['colina', 'lampa', 'tiltil', 'quilicura', 'batuco']) {
      const encontrada = findComuna(slug);
      if (slug === 'batuco') {
        // Batuco es una localidad de Lampa, no una comuna. Que no esté es correcto.
        expect(encontrada).toBeUndefined();
      } else {
        expect(encontrada, slug).toBeDefined();
      }
    }
  });

  it('Combarbalá existe — es la piedra de Feigora', () => {
    expect(findComunaByName('Combarbalá')?.regionName).toBe('Coquimbo');
  });

  it('las regiones productoras del seed de farmbase existen', () => {
    const nombres = REGIONES.map((r) => r.name);
    for (const r of ['Coquimbo', 'Valparaíso', 'Metropolitana', "O'Higgins", 'Maule', 'Ñuble']) {
      expect(nombres, r).toContain(r);
    }
  });
});
