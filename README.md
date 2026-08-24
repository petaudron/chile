# @petaudron/chile

Utilidades chilenas compartidas: **CLP, IVA, RUT, comunas y fechas en `America/Santiago`**.
Cero dependencias.

Nace de la decisión D12 de la auditoría de estándares: antes existía escrito cuatro veces,
en `terrax`, `farmbase`, `medicolofy` y `preuntados`. Un bug en el dígito verificador del
RUT había que arreglarlo cuatro veces.

## Uso

```ts
import { formatCLP, withIva, formatRut, formatDate, findComunaByName } from '@petaudron/chile';

formatCLP(1250000); // '$1.250.000'
withIva(1000000); // { net: 1000000, iva: 190000, total: 1190000 }
formatRut('76.123.456-0'); // '76123456-0'   (lanza si el dígito no cuadra)
formatDate(new Date()); // '23/08/2026'   (siempre en hora de Chile)
findComunaByName('ñuñoa'); // { name: 'Ñuñoa', slug: 'nunoa', regionCode: '13', ... }
```

## Qué trae

| Módulo    | Para qué                                                                                                           |
| --------- | ------------------------------------------------------------------------------------------------------------------ |
| `rut`     | `validateRut` · `formatRut` · `formatRutForDisplay` · `calculateRutCheckDigit` · `parseRut`                        |
| `money`   | `formatCLP` · `calculateIva` · `withIva` · `netFromGross` · `sumCLP` · `assertCLP`                                 |
| `dates`   | `formatDate` · `formatDateTime` · `formatDateLong` · `startOfDayInChile` · `addDaysInChile` · `daysBetweenInChile` |
| `comunas` | `REGIONES` (16) · `COMUNAS` (346) · `findComuna` · `findComunaByName` · `isValidComuna`                            |

## Tres cosas que conviene saber

**El CLP es entero, siempre.** `assertCLP` lanza con un decimal en vez de dejarlo pasar.
Un peso no se divide, y un float acá termina en un total que no cuadra con la factura.

**`formatCLP` no usa `Intl` con `style: "currency"`.** En algunos entornos eso antepone
`CLP` o mete un espacio no separable que rompe el layout. El símbolo se arma a mano.

**`startOfDayInChile` no siempre devuelve medianoche.** El día en que empieza el horario de
verano —el 6 de septiembre de 2026, por ejemplo— el reloj salta de 23:59 a 01:00 y la
medianoche no existe. La función devuelve la primera hora que sí existe. Sin ese ajuste, un
rango «desde el inicio del día» se corre al día anterior una vez al año.

## Desarrollo

```bash
pnpm install
pnpm test        # 78 tests
pnpm typecheck
pnpm lint
pnpm build
```

La cuenta oficial de comunas por región está duplicada en `src/__tests__/comunas.test.ts`
a propósito: si alguien edita el listado y no la cuenta, el test falla. Esa duplicación es
la red que detecta una comuna faltante.

## Documentos

- `CLAUDE.md` — cómo comportarse en este repo
- `PLAN.md` — qué falta: publicar y migrar los cuatro consumidores
- Las convenciones generales están en `~/dev-standards/standards/`
