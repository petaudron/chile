# PLAN.md — CHILE

> **Repo:** `chile` · **Paquete:** `@petaudron/chile` · **Familia:** ninguna — es una librería
> **Producto:** las utilidades chilenas compartidas por mis repos: CLP, IVA, RUT, comunas y
> fechas en `America/Santiago`.
> **Alcance de este corte:** los cuatro módulos, con tests, y consumido por al menos un repo.
> **Fuera del MVP:** todo lo del §7.

---

## 0. Cómo leer este documento

Las convenciones no están acá: están en `~/dev-standards/standards/base-*.md`.
`CLAUDE.md` dice cómo comportarse; este documento, qué construir.

---

## 1. Identidad

| Campo        | Valor                                            |
| ------------ | ------------------------------------------------ |
| Nombre       | `@petaudron/chile`                               |
| Repo         | `chile`                                          |
| Familia      | ninguna: es un paquete que consumen las tres     |
| Consumidores | `terrax`, `farmbase`, `medicolofy`, `preuntados` |
| Origen       | decisión **D12** de la auditoría del 23 ago 2026 |

---

## 2. El corazón técnico

**Es la fuente de verdad de cuatro proyectos con dinero real de por medio.** Eso cambia el
estándar de calidad: no basta con que funcione, tiene que ser imposible de usar mal.

De ahí las tres decisiones de diseño que lo definen:

- **Cero dependencias.** Entra en Node, en Next y en Expo sin arrastrar nada.
- **Falla ruidosamente.** `formatRut` lanza con un RUT inválido; `assertCLP` lanza con un
  decimal. Un dato malo que pasa silencioso termina en una factura.
- **Funciones puras.** Sin variables de entorno, sin `Date.now()` escondido. Si necesita
  «ahora», lo recibe como argumento.

---

## 3. Los cuatro módulos

### `rut.ts`

Dígito verificador módulo 11, validación, y los dos formatos: almacenamiento
(`76123456-0`) y despliegue (`76.123.456-0`). Acepta cualquier basura de entrada y la
normaliza; lanza si no cuadra.

### `money.ts`

CLP entero, nunca float. `formatCLP` arma el símbolo a mano en vez de usar
`Intl` con `style: "currency"`, porque en algunos entornos ese antepone `CLP` o mete un
espacio no separable que rompe el layout. IVA 19% calculado al final sobre el neto.
`sumCLP` redondea cada línea antes de acumular, para que el total coincida con lo que el
cliente suma a mano en la cotización.

### `dates.ts`

Todo en `America/Santiago`, explícito. Formato de UI `dd/mm/aaaa`. `fromChileTime`
resuelve en dos pasadas porque el desfase depende del instante que se está buscando.

### `comunas.ts`

Las 16 regiones y las 346 comunas, de norte a sur. Slug derivado en tiempo de carga, no
escrito a mano. `findComunaByName` tolera cómo lo escribió el usuario, para migrar datos
que venían de un campo de texto libre.

---

## 4. Estados y datos

No hay modelo de datos ni seeds: es una librería sin persistencia.

El único **dato** es el listado de comunas, y su fuente de verdad es SUBDERE. La cuenta
oficial por región vive duplicada en el test a propósito: si alguien edita el listado y no
la cuenta, el test falla. Esa duplicación es la red.

---

## 5. Fases

### Fase 0 — Scaffold e infraestructura ✅

`src/` con los cuatro módulos, tsconfig estricto con `noUncheckedIndexedAccess` y
`exactOptionalPropertyTypes`, ESLint flat con `recommendedTypeChecked`, Prettier canónico,
husky, CI con pnpm y Node 22.
**Done:** lint, typecheck, test y build pasan.

### Fase 1 — Los cuatro módulos con tests ✅

**Done:** 78 tests verdes. Cubren dígito verificador K y 0, redondeo del IVA, los dos
cambios de horario, y la cuenta oficial de comunas por región.

### Fase 2 — Publicar y consumir

**Objetivo:** que al menos un repo lo use de verdad. Hasta que eso pase, esto es teoría.
**Entregables:** publicar en npm como paquete **público**; reemplazar en
`farmbase` sus reimplementaciones de `formatearCLP`, `formatearRut` y `calcularIva` por
importaciones de este paquete; verificar que los tests de `farmbase` siguen verdes.
**Done:** `farmbase` no tiene código chileno propio y su suite pasa.

### Fase 3 — Migrar los otros tres

**Objetivo:** que `terrax`, `medicolofy` y `preuntados` consuman el paquete.
**Orden:** `medicolofy` y `preuntados` primero, que tienen poco. `terrax` al final, porque
su `packages/chile` es el más completo y hay que revisar qué de ahí falta acá antes de
borrarlo.
**Done:** ninguno de los cuatro tiene su propia implementación de RUT, CLP o fechas.

---

## 6. Orden de ejecución

| Hito | Versión  | Contenido                                 | Señal de término                                        | Estado |
| ---- | -------- | ----------------------------------------- | ------------------------------------------------------- | ------ |
| H1   | `v0.1.0` | Los cuatro módulos con tests, CI en verde | 78 tests pasando                                        | ✅     |
| H2   | `v0.2.0` | Publicado en npm, público                 | `pnpm add @petaudron/chile` funciona desde otro repo    | ⬜     |
| H3   | `v0.3.0` | `farmbase` consumiéndolo                  | farmbase sin código chileno propio y con su suite verde | ⬜     |
| H4   | `v0.4.0` | `medicolofy` y `preuntados` migrados      | los dos sin código chileno propio                       | ⬜     |
| H5   | `v1.0.0` | `terrax` migrado                          | `terrax/packages/chile` borrado; la API quedó estable   | ⬜     |

**No avanzar de hito sin que el anterior esté funcionando de verdad.** El riesgo de un
paquete compartido es publicarlo y que nadie lo use: queda una quinta implementación en vez
de una sola.

---

## 7. Datos pendientes

| #   | Dato                                                                                                                  | Bloquea |
| --- | --------------------------------------------------------------------------------------------------------------------- | ------- |
| 1   | ~~¿Registry privado o público?~~ **Resuelto el 23 ago 2026: público en npm.** Ver §11.                                | —       |
| 2   | ¿La API de `terrax/packages/chile` tiene algo que este paquete todavía no cubre? Hay que leerla completa antes de H5. | H5      |
| 3   | ¿Algún proyecto necesita los códigos de comuna del INE o del SII? Si sí, hay que traerlos de la fuente oficial.       | —       |

---

## 8. Después — mejora continua

Más casos borde en los tests, sobre todo de fechas. Documentar en el README la tabla de
equivalencia con las funciones viejas de cada repo, para que la migración sea mecánica.

---

## 9. Futuro — fuera de este alcance

1. **Otras monedas y países.** Si algún día hay operación en LATAM, se decide entonces si
   este paquete se generaliza o nace uno hermano. No se prepara por adelantado.
2. **Cálculo tributario.** Retenciones, cambio de sujeto de IVA, boletas de honorarios.
   Vive en el proyecto que lo necesita.
3. **Zona horaria de Magallanes.** Todo asume la zona continental.
4. **Validación de patentes y folios.** Ninguno de los cuatro repos lo necesita hoy.

---

## 10. Por qué el paquete es público

Adentro no hay nada secreto: el algoritmo del RUT es módulo 11, la lista de comunas es dato
público de SUBDERE, y el IVA está en la ley. No hay lógica de negocio, ni precios, ni reglas
de ningún cliente.

Privado costaba caro y no en plata: obligaba a poner un token en **trece lugares** —el
`.npmrc` de los cuatro consumidores, el secret de sus CI, y las variables de Vercel y de
EAS— y a rotarlos todos cuando el PAT expirara, con builds cayéndose en producción hasta
acordarse por qué. Público es `pnpm add` y listo, en todas partes.

**La regla que sostiene esta decisión:** este paquete se queda con datos y algoritmos
genéricos de Chile. Una tarifa, una regla de un cliente o cualquier cosa del negocio **no
entra acá** — va en el proyecto que la necesita. Está en el alcance del `CLAUDE.md` y ahora
tiene una segunda razón para cumplirse.

Se descartó la dependencia de git (`github:petaudron/chile#v0.1.0`): parece evitar el
registry pero no lo hace. Vercel clona con un token que solo alcanza al repo que despliega,
así que igual hay que darle credenciales, y encima se pierden los rangos semver y la
deduplicación.

---

## 11. Barra de calidad

Lo general está en `~/dev-standards/standards/`. Lo propio de este paquete:

- Cero dependencias de producción. Si aparece una, hay que justificarla en un ADR.
- Toda función exportada tiene test. Sin excepción de «esto es trivial».
- Cambiar un redondeo o un formato es **breaking**, aunque el tipo no cambie.
- La cuenta oficial de comunas por región vive en el test y no se toca sin revisar la
  fuente.
