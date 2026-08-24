/**
 * Fechas en hora de Chile.
 *
 * Regla del estándar: la zona horaria va **explícita en el código**, no heredada del
 * servidor. Un cron que corre en Vercel calcula en UTC si nadie le dice lo contrario, y
 * un vencimiento que cae a las 21:00 de Chile se procesa un día antes.
 *
 * Chile tiene horario de verano y además Magallanes usa una zona distinta. Todo acá
 * asume la zona continental; si algún día hay operación en Magallanes, se parametriza.
 */

export const CHILE_TIMEZONE = 'America/Santiago';

const PARTS_FORMAT = new Intl.DateTimeFormat('en-US', {
  timeZone: CHILE_TIMEZONE,
  hour12: false,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
});

interface ChileParts {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  second: number;
}

function chileParts(date: Date): ChileParts {
  const parts = PARTS_FORMAT.formatToParts(date);
  const get = (type: Intl.DateTimeFormatPartTypes): number => {
    const part = parts.find((p) => p.type === type);
    if (!part) throw new Error(`Intl no devolvió la parte ${type}`);
    return Number(part.value);
  };
  // en-US con hour12:false devuelve 24 en vez de 0 en algunas versiones de ICU.
  const hour = get('hour') % 24;
  return {
    year: get('year'),
    month: get('month'),
    day: get('day'),
    hour,
    minute: get('minute'),
    second: get('second'),
  };
}

/** Minutos que Chile está desfasado de UTC en ese instante. Negativo al oeste. */
export function chileOffsetMinutes(date: Date): number {
  const p = chileParts(date);
  const asUtc = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
  return (asUtc - Math.floor(date.getTime() / 1000) * 1000) / 60000;
}

/**
 * Construye el instante UTC que corresponde a una fecha y hora **de Chile**.
 *
 * Se resuelve en dos pasadas porque el desfase depende del instante que estamos
 * buscando: la primera pasada estima, la segunda corrige si el cambio de horario cayó
 * en medio.
 */
export function fromChileTime(
  year: number,
  month: number,
  day: number,
  hour = 0,
  minute = 0,
  second = 0,
): Date {
  const naive = Date.UTC(year, month - 1, day, hour, minute, second);
  const firstGuess = new Date(naive - chileOffsetMinutes(new Date(naive)) * 60000);
  const corrected = new Date(naive - chileOffsetMinutes(firstGuess) * 60000);
  return corrected;
}

/** Ahora, como instante. Es `new Date()`; existe para que el código lo diga explícito. */
export function nowInChile(): Date {
  return new Date();
}

/**
 * Primer instante de ese día, en Chile.
 *
 * Normalmente es la medianoche, pero el día en que empieza el horario de verano **la
 * medianoche no existe**: el reloj salta de 23:59 a 01:00. El 6 de septiembre de 2026,
 * sin ir más lejos. En ese caso devuelve la primera hora que sí existe.
 *
 * Sin este ajuste, un rango «desde el inicio del día» se corre al día anterior una vez
 * al año, y eso en un cron de pagos es un cobro con fecha equivocada.
 */
export function startOfDayInChile(date: Date): Date {
  const p = chileParts(date);
  for (let hour = 0; hour < 4; hour++) {
    const candidate = fromChileTime(p.year, p.month, p.day, hour, 0, 0);
    const c = chileParts(candidate);
    if (c.year === p.year && c.month === p.month && c.day === p.day && c.hour === hour) {
      return candidate;
    }
  }
  // No debería llegar acá con ninguna zona real; si pasa, es mejor fallar que devolver
  // un instante del día equivocado.
  throw new Error(
    `No se pudo determinar el inicio del día ${p.day}/${p.month}/${p.year} en Chile.`,
  );
}

/** Último segundo de ese día, en Chile. */
export function endOfDayInChile(date: Date): Date {
  const p = chileParts(date);
  return fromChileTime(p.year, p.month, p.day, 23, 59, 59);
}

/** Suma días respetando el cambio de horario: sumar 1 día siempre cae a la misma hora local. */
export function addDaysInChile(date: Date, days: number): Date {
  const p = chileParts(date);
  return fromChileTime(p.year, p.month, p.day + days, p.hour, p.minute, p.second);
}

const pad = (n: number): string => String(n).padStart(2, '0');

/** Formato de UI del estándar: `dd/mm/aaaa`. */
export function formatDate(date: Date): string {
  const p = chileParts(date);
  return `${pad(p.day)}/${pad(p.month)}/${p.year}`;
}

/** `dd/mm/aaaa HH:MM`, en hora de Chile. */
export function formatDateTime(date: Date): string {
  const p = chileParts(date);
  return `${formatDate(date)} ${pad(p.hour)}:${pad(p.minute)}`;
}

const MESES = [
  'enero',
  'febrero',
  'marzo',
  'abril',
  'mayo',
  'junio',
  'julio',
  'agosto',
  'septiembre',
  'octubre',
  'noviembre',
  'diciembre',
] as const;

/** `12 de marzo de 2026`. Para correos y documentos, no para tablas. */
export function formatDateLong(date: Date): string {
  const p = chileParts(date);
  const mes = MESES[p.month - 1];
  if (!mes) throw new Error(`Mes fuera de rango: ${p.month}`);
  return `${p.day} de ${mes} de ${p.year}`;
}

/** Nombre del mes en minúscula: `marzo`. 1 = enero. */
export function monthName(month: number): string {
  const mes = MESES[month - 1];
  if (!mes) throw new Error(`Mes fuera de rango: ${month}`);
  return mes;
}

/** `true` si las dos fechas caen el mismo día en Chile. */
export function isSameDayInChile(a: Date, b: Date): boolean {
  return formatDate(a) === formatDate(b);
}

/** Días completos entre dos fechas, contados por día calendario chileno. */
export function daysBetweenInChile(from: Date, to: Date): number {
  const a = startOfDayInChile(from).getTime();
  const b = startOfDayInChile(to).getTime();
  return Math.round((b - a) / 86_400_000);
}
