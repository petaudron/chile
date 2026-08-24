/**
 * Regiones y comunas de Chile.
 *
 * Regla del estándar: la comuna sale de este listado cerrado, **nunca de un campo de
 * texto libre**. Un formulario abierto produce «Ñuñoa», «Nunoa», «ñuñoa» y «Ñuñoa,
 * Santiago» en la misma tabla, y después no hay forma de agrupar por comuna.
 *
 * Orden: las regiones van de norte a sur, como se ordenan en Chile — no por código.
 *
 * Los códigos de región son los oficiales de SUBDERE. Los códigos de comuna (5 dígitos)
 * no están acá: si algún proyecto los necesita para cruzar con datos del INE o del SII,
 * se agregan desde la fuente oficial, no de memoria.
 */

export interface Region {
  /** Código oficial SUBDERE, con cero a la izquierda donde corresponde. */
  code: string;
  /** Nombre corto de uso diario. */
  name: string;
  /** Nombre oficial completo. */
  officialName: string;
  /** Comunas de la región, en el orden en que las agrupa SUBDERE por provincia. */
  comunas: readonly string[];
}

export const REGIONES: readonly Region[] = [
  {
    code: '15',
    name: 'Arica y Parinacota',
    officialName: 'Región de Arica y Parinacota',
    comunas: ['Arica', 'Camarones', 'Putre', 'General Lagos'],
  },
  {
    code: '01',
    name: 'Tarapacá',
    officialName: 'Región de Tarapacá',
    comunas: ['Iquique', 'Alto Hospicio', 'Pozo Almonte', 'Camiña', 'Colchane', 'Huara', 'Pica'],
  },
  {
    code: '02',
    name: 'Antofagasta',
    officialName: 'Región de Antofagasta',
    comunas: [
      'Antofagasta',
      'Mejillones',
      'Sierra Gorda',
      'Taltal',
      'Calama',
      'Ollagüe',
      'San Pedro de Atacama',
      'Tocopilla',
      'María Elena',
    ],
  },
  {
    code: '03',
    name: 'Atacama',
    officialName: 'Región de Atacama',
    comunas: [
      'Copiapó',
      'Caldera',
      'Tierra Amarilla',
      'Chañaral',
      'Diego de Almagro',
      'Vallenar',
      'Alto del Carmen',
      'Freirina',
      'Huasco',
    ],
  },
  {
    code: '04',
    name: 'Coquimbo',
    officialName: 'Región de Coquimbo',
    comunas: [
      'La Serena',
      'Coquimbo',
      'Andacollo',
      'La Higuera',
      'Paihuano',
      'Vicuña',
      'Illapel',
      'Canela',
      'Los Vilos',
      'Salamanca',
      'Ovalle',
      'Combarbalá',
      'Monte Patria',
      'Punitaqui',
      'Río Hurtado',
    ],
  },
  {
    code: '05',
    name: 'Valparaíso',
    officialName: 'Región de Valparaíso',
    comunas: [
      'Valparaíso',
      'Casablanca',
      'Concón',
      'Juan Fernández',
      'Puchuncaví',
      'Quintero',
      'Viña del Mar',
      'Isla de Pascua',
      'Los Andes',
      'Calle Larga',
      'Rinconada',
      'San Esteban',
      'La Ligua',
      'Cabildo',
      'Papudo',
      'Petorca',
      'Zapallar',
      'Quillota',
      'Calera',
      'Hijuelas',
      'La Cruz',
      'Nogales',
      'San Antonio',
      'Algarrobo',
      'Cartagena',
      'El Quisco',
      'El Tabo',
      'Santo Domingo',
      'San Felipe',
      'Catemu',
      'Llaillay',
      'Panquehue',
      'Putaendo',
      'Santa María',
      'Quilpué',
      'Limache',
      'Olmué',
      'Villa Alemana',
    ],
  },
  {
    code: '13',
    name: 'Metropolitana',
    officialName: 'Región Metropolitana de Santiago',
    comunas: [
      'Santiago',
      'Cerrillos',
      'Cerro Navia',
      'Conchalí',
      'El Bosque',
      'Estación Central',
      'Huechuraba',
      'Independencia',
      'La Cisterna',
      'La Florida',
      'La Granja',
      'La Pintana',
      'La Reina',
      'Las Condes',
      'Lo Barnechea',
      'Lo Espejo',
      'Lo Prado',
      'Macul',
      'Maipú',
      'Ñuñoa',
      'Pedro Aguirre Cerda',
      'Peñalolén',
      'Providencia',
      'Pudahuel',
      'Quilicura',
      'Quinta Normal',
      'Recoleta',
      'Renca',
      'San Joaquín',
      'San Miguel',
      'San Ramón',
      'Vitacura',
      'Puente Alto',
      'Pirque',
      'San José de Maipo',
      'Colina',
      'Lampa',
      'Tiltil',
      'San Bernardo',
      'Buin',
      'Calera de Tango',
      'Paine',
      'Melipilla',
      'Alhué',
      'Curacaví',
      'María Pinto',
      'San Pedro',
      'Talagante',
      'El Monte',
      'Isla de Maipo',
      'Padre Hurtado',
      'Peñaflor',
    ],
  },
  {
    code: '06',
    name: "O'Higgins",
    officialName: "Región del Libertador General Bernardo O'Higgins",
    comunas: [
      'Rancagua',
      'Codegua',
      'Coinco',
      'Coltauco',
      'Doñihue',
      'Graneros',
      'Las Cabras',
      'Machalí',
      'Malloa',
      'Mostazal',
      'Olivar',
      'Peumo',
      'Pichidegua',
      'Quinta de Tilcoco',
      'Rengo',
      'Requínoa',
      'San Vicente',
      'Pichilemu',
      'La Estrella',
      'Litueche',
      'Marchihue',
      'Navidad',
      'Paredones',
      'San Fernando',
      'Chépica',
      'Chimbarongo',
      'Lolol',
      'Nancagua',
      'Palmilla',
      'Peralillo',
      'Placilla',
      'Pumanque',
      'Santa Cruz',
    ],
  },
  {
    code: '07',
    name: 'Maule',
    officialName: 'Región del Maule',
    comunas: [
      'Talca',
      'Constitución',
      'Curepto',
      'Empedrado',
      'Maule',
      'Pelarco',
      'Pencahue',
      'Río Claro',
      'San Clemente',
      'San Rafael',
      'Cauquenes',
      'Chanco',
      'Pelluhue',
      'Curicó',
      'Hualañé',
      'Licantén',
      'Molina',
      'Rauco',
      'Romeral',
      'Sagrada Familia',
      'Teno',
      'Vichuquén',
      'Linares',
      'Colbún',
      'Longaví',
      'Parral',
      'Retiro',
      'San Javier',
      'Villa Alegre',
      'Yerbas Buenas',
    ],
  },
  {
    code: '16',
    name: 'Ñuble',
    officialName: 'Región de Ñuble',
    comunas: [
      'Chillán',
      'Bulnes',
      'Chillán Viejo',
      'El Carmen',
      'Pemuco',
      'Pinto',
      'Quillón',
      'San Ignacio',
      'Yungay',
      'Quirihue',
      'Cobquecura',
      'Coelemu',
      'Ninhue',
      'Portezuelo',
      'Ránquil',
      'Treguaco',
      'San Carlos',
      'Coihueco',
      'Ñiquén',
      'San Fabián',
      'San Nicolás',
    ],
  },
  {
    code: '08',
    name: 'Biobío',
    officialName: 'Región del Biobío',
    comunas: [
      'Concepción',
      'Coronel',
      'Chiguayante',
      'Florida',
      'Hualqui',
      'Lota',
      'Penco',
      'San Pedro de la Paz',
      'Santa Juana',
      'Talcahuano',
      'Tomé',
      'Hualpén',
      'Lebu',
      'Arauco',
      'Cañete',
      'Contulmo',
      'Curanilahue',
      'Los Álamos',
      'Tirúa',
      'Los Ángeles',
      'Antuco',
      'Cabrero',
      'Laja',
      'Mulchén',
      'Nacimiento',
      'Negrete',
      'Quilaco',
      'Quilleco',
      'San Rosendo',
      'Santa Bárbara',
      'Tucapel',
      'Yumbel',
      'Alto Biobío',
    ],
  },
  {
    code: '09',
    name: 'La Araucanía',
    officialName: 'Región de La Araucanía',
    comunas: [
      'Temuco',
      'Carahue',
      'Cunco',
      'Curarrehue',
      'Freire',
      'Galvarino',
      'Gorbea',
      'Lautaro',
      'Loncoche',
      'Melipeuco',
      'Nueva Imperial',
      'Padre Las Casas',
      'Perquenco',
      'Pitrufquén',
      'Pucón',
      'Saavedra',
      'Teodoro Schmidt',
      'Toltén',
      'Vilcún',
      'Villarrica',
      'Cholchol',
      'Angol',
      'Collipulli',
      'Curacautín',
      'Ercilla',
      'Lonquimay',
      'Los Sauces',
      'Lumaco',
      'Purén',
      'Renaico',
      'Traiguén',
      'Victoria',
    ],
  },
  {
    code: '14',
    name: 'Los Ríos',
    officialName: 'Región de Los Ríos',
    comunas: [
      'Valdivia',
      'Corral',
      'Lanco',
      'Los Lagos',
      'Máfil',
      'Mariquina',
      'Paillaco',
      'Panguipulli',
      'La Unión',
      'Futrono',
      'Lago Ranco',
      'Río Bueno',
    ],
  },
  {
    code: '10',
    name: 'Los Lagos',
    officialName: 'Región de Los Lagos',
    comunas: [
      'Puerto Montt',
      'Calbuco',
      'Cochamó',
      'Fresia',
      'Frutillar',
      'Los Muermos',
      'Llanquihue',
      'Maullín',
      'Puerto Varas',
      'Castro',
      'Ancud',
      'Chonchi',
      'Curaco de Vélez',
      'Dalcahue',
      'Puqueldón',
      'Queilén',
      'Quellón',
      'Quemchi',
      'Quinchao',
      'Osorno',
      'Puerto Octay',
      'Purranque',
      'Puyehue',
      'Río Negro',
      'San Juan de la Costa',
      'San Pablo',
      'Chaitén',
      'Futaleufú',
      'Hualaihué',
      'Palena',
    ],
  },
  {
    code: '11',
    name: 'Aysén',
    officialName: 'Región de Aysén del General Carlos Ibáñez del Campo',
    comunas: [
      'Coyhaique',
      'Lago Verde',
      'Aysén',
      'Cisnes',
      'Guaitecas',
      'Cochrane',
      "O'Higgins",
      'Tortel',
      'Chile Chico',
      'Río Ibáñez',
    ],
  },
  {
    code: '12',
    name: 'Magallanes',
    officialName: 'Región de Magallanes y de la Antártica Chilena',
    comunas: [
      'Punta Arenas',
      'Laguna Blanca',
      'Río Verde',
      'San Gregorio',
      'Cabo de Hornos',
      'Antártica',
      'Porvenir',
      'Primavera',
      'Timaukel',
      'Natales',
      'Torres del Paine',
    ],
  },
] as const;

export interface Comuna {
  /** Nombre con tildes y mayúsculas, como se escribe. */
  name: string;
  /** Identificador estable para URLs y selects: minúscula, sin tildes, con guiones. */
  slug: string;
  /** Código de la región a la que pertenece. */
  regionCode: string;
  /** Nombre corto de la región. */
  regionName: string;
}

/** Minúscula, sin tildes, con guiones. `Ñuñoa` → `nunoa`, `Villa Alemana` → `villa-alemana`. */
export function slugify(name: string): string {
  return name
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** Las 346 comunas, aplanadas, en orden norte a sur. */
export const COMUNAS: readonly Comuna[] = REGIONES.flatMap((region) =>
  region.comunas.map((name) => ({
    name,
    slug: slugify(name),
    regionCode: region.code,
    regionName: region.name,
  })),
);

const BY_SLUG = new Map(COMUNAS.map((c) => [c.slug, c]));
const REGION_BY_CODE = new Map(REGIONES.map((r) => [r.code, r]));

/** Busca una comuna por su slug. `undefined` si no existe. */
export function findComuna(slug: string): Comuna | undefined {
  return BY_SLUG.get(slug);
}

/**
 * Busca una comuna por nombre escrito a mano, tolerando tildes, mayúsculas y espacios.
 * Es el helper para migrar datos que venían de un campo de texto libre.
 */
export function findComunaByName(name: string): Comuna | undefined {
  return BY_SLUG.get(slugify(name));
}

/** Las comunas de una región, por código. */
export function comunasOfRegion(regionCode: string): readonly Comuna[] {
  return COMUNAS.filter((c) => c.regionCode === regionCode);
}

/** Una región por su código. */
export function findRegion(code: string): Region | undefined {
  return REGION_BY_CODE.get(code);
}

/** `true` si el slug corresponde a una comuna real. Para validar en el borde. */
export function isValidComuna(slug: string): boolean {
  return BY_SLUG.has(slug);
}
