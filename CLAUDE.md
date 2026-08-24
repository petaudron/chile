# CLAUDE.md — CHILE

Estas reglas aplican en **todo momento**. `PLAN.md` dice **qué** construir y en qué orden;
este archivo dice **cómo comportarte**. No hay `BRANDBOOK.md`: es una librería, no tiene cara.

---

## Antes de escribir código

Las convenciones generales **no están acá**: están en la capa de estándares, que se carga
sola vía `~/.claude/CLAUDE.md`. Léelas primero:

- `~/dev-standards/standards/base-*.md` — los diez archivos, siempre

**No aplica ninguna familia.** Esto no es landing, ni tienda, ni app: es un paquete que
esas tres consumen.

---

## Qué es esto

`@petaudron/chile` — las utilidades chilenas compartidas: CLP, IVA, RUT, comunas y fechas
en `America/Santiago`.

Nace de la decisión **D12**. Antes de este paquete, `formatearCLP`, `formatearRut` y
`calcularIva` existían escritos cuatro veces: en `terrax/packages/chile`, en `farmbase`, en
`medicolofy` y en `preuntados`. Un bug en el dígito verificador del RUT había que
arreglarlo cuatro veces, y solo se arreglaba en el repo donde apareció.

**Lo más importante que hay que entender:** este paquete es la fuente de verdad de cuatro
proyectos con dinero real de por medio. Una función mal calculada acá no rompe una pantalla:
emite una cotización con el IVA equivocado, o guarda un RUT que el SII rechaza.

---

## Reglas duras

### 1. Cero dependencias

Entra en un backend de Node, en un Next y en un Expo. Cualquier dependencia se arrastra a
los cuatro y multiplica los conflictos de versión. Si algo parece necesitar una librería,
casi siempre `Intl` ya lo hace.

### 2. Todo lo público lleva test

No hay excepción de «esto es trivial». `formatCLP` es una línea y tiene ocho casos.
Los que valen doble:

- **RUT:** dígito verificador K, dígito 0, ceros a la izquierda, formatos de entrada sucios.
- **Dinero:** redondeo, negativos, cero, y que el resultado sea siempre entero.
- **Fechas:** los dos cambios de horario, el cruce de medianoche y el de año.
- **Comunas:** la cuenta oficial por región. Es lo único que detecta que falte una.

### 3. Las funciones son puras

Nada de leer variables de entorno, nada de `Date.now()` escondido, nada de estado entre
llamadas. Si una función necesita «ahora», recibe la fecha como argumento.

### 4. Fallar es mejor que adivinar

`formatRut` lanza si el RUT no es válido, en vez de devolver algo raro. `assertCLP` lanza
si llega un decimal. Un dato malo que pasa silencioso termina en una factura.

Los mensajes de error dicen **qué pasó y qué hacer**: «El RUT 76123456-7 no es válido.
Revisa el dígito verificador», no «Error de validación».

### 5. Ningún cambio silencioso de comportamiento

Cuatro repos dependen de esto. Cambiar un redondeo o un formato es **breaking**, aunque el
tipo no cambie. Va con `BREAKING CHANGE:` en el footer del commit y sube la versión mayor.

### 6. La lista de comunas no se edita a ojo

Si Chile crea o fusiona una comuna, se actualiza el listado **y** la cuenta oficial en
`src/__tests__/comunas.test.ts`. Si solo se toca el listado, el test falla — y eso es
correcto, es la red.

---

## Idioma de este proyecto

Aplica `~/dev-standards/standards/base-idioma.md`: identificadores en inglés, salvo la
lista blanca de dominio. **La lista de este paquete es:**

`rut` · `comuna` · `region` · `iva` · `clp`

Todo lo demás en inglés, incluidos los verbos: `validateRut`, `formatCLP`, `calculateIva`,
`findComuna`. Los comentarios van en español porque explican reglas del negocio chileno.

---

## Alcance — lo que NO se construye

- ❌ Formato de otras monedas o países. Esto es Chile.
- ❌ Cálculo tributario más allá del IVA: retenciones, cambio de sujeto, honorarios.
  Eso vive en el proyecto que lo necesita, no acá.
- ❌ Códigos de comuna del INE o del SII. Si algún proyecto los necesita, se agregan desde
  la fuente oficial, no de memoria.
- ❌ La zona horaria de Magallanes. Todo asume la zona continental; el día que haya
  operación allá, se parametriza.
- ❌ Validación de patentes, folios de factura, o cualquier otro dato chileno que hoy no
  use ninguno de los cuatro repos.

**Si una tarea parece pedir algo de esta lista, detente y pregunta.**

---

## Cuándo detenerte y preguntarme

- **Solo** si `gh` no está autenticado y no puedes hacer push.
- Y si un cambio rompe la compatibilidad con alguno de los cuatro repos que consumen esto:
  dime cuál se rompe y cómo, antes de hacerlo.

---

## Comandos

```bash
pnpm test          # vitest
pnpm typecheck     # tsc --noEmit, debe pasar limpio antes de cada commit
pnpm lint
pnpm build         # emite dist/ con tipos y sourcemaps
pnpm format
```
