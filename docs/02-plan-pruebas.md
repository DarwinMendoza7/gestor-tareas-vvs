# Plan de pruebas (alineado con ISO/IEC/IEEE 29119)

## 1. Identificación

- Producto: Gestor de tareas CLI en Node.js.
- Versión probada: 1. 0. 0, commit `35a0324` (corrección de DEF-01 Y DEF-02).
- Responsable de diseño, ejecución y reporte: Darwin Mendoza.
- Documento relacionado: `docs/01-matriz-calidad.md`.

## 2. Objetivo

Verificar que el gestor de tareas cumple los requisitos RF1–RF5 y los atributos de calidad
seleccionados (adecuación funcional, fiabilidad y mantenibilidad), y reunir evidencias para
emitir un dictamen de aceptación.

## 3. Alcance

**Dentro del alcance:** crear, listar, actualizar estado y eliminar tareas; validación de
entradas; persistencia en JSON; recuperación ante archivo dañado; interfaz de línea de comandos.

**Fuera del alcance:** rendimiento con grandes volúmenes, concurrencia (varios procesos
escribiendo a la vez), seguridad, interfaz gráfica y compatibilidad con otros sistemas operativos.
Estas exclusiones se reconocen como riesgo residual en el informe.

## 4. Enfoque

- Pruebas de caja negra sobre el comportamiento (casos positivos, negativos y de límite).
- Prueba de recuperación ante fallo de datos.
- Prueba de integración del flujo completo a través de la CLI.
- Automatización con el ejecutor nativo de Node (`node:test`); sin dependencias externas.
- Medición de cobertura de código con `node --test --experimental-test-coverage`.

## 5. Ambiente de pruebas

| Elemento | Valor |
|---|---|
| Sistema operativo |  Windows 11 |
| Node.js | v24.14.1 |
| Herramienta de pruebas | `node:test` (incluida en Node) |
| Datos | Archivos temporales creados por cada prueba; no se toca `tareas.json` real |

## 6. Riesgos que guían las pruebas

| ID | Riesgo | Casos que lo cubren |
|---|---|---|
| R1 | Entradas inválidas corrompen los datos | CP-06, CP-07, CP-08 |
| R2 | JSON dañado o inexistente tumba la app | CP-05, CP-10 |
| R3 | Id inexistente causa errores no controlados | CP-09 |
| R4 | Código difícil de corregir | Cobertura por módulo (sección 9) |

## 7. Criterios

**Entrada:** código en el repositorio, `npm test` ejecutable, matriz de calidad aprobada.

**Aceptación (fijados antes de ejecutar):**
- 100 % de operaciones básicas cubiertas por casos.
- 0 defectos críticos abiertos.
- ≥ 80 % de casos aprobados.
- Cobertura de código ≥ 70 % sobre los archivos de `src/`.

**Suspensión:** si `npm test` no puede ejecutarse (error de entorno), se corrige el ambiente
antes de registrar resultados.

## 8. Clasificación de defectos

| Severidad | Descripción |
|---|---|
| Crítica | Pérdida o corrupción de datos, o caída de la aplicación |
| Mayor | Una función no hace lo que debe, sin pérdida de datos |
| Menor | Mensaje confuso o inconsistencia sin impacto funcional |

## 9. Casos de prueba

Tipo: P = positivo, N = negativo, L = límite, R = recuperación, I = integración.
Todos son automatizados; el archivo indica dónde está la prueba.

| ID | Tipo | Requisito / Riesgo | Atributo | Descripción | Resultado esperado | Archivo |
|---|---|---|---|---|---|---|
| CP-01 | P | RF1 | Adecuación funcional | Crear tarea con título válido (con espacios sobrantes) | Id 1, estado «pendiente», título recortado, fecha válida | `tests/tareas.test.js` |
| CP-02 | P | RF2 | Adecuación funcional | Listar todas y filtrar por estado | Cantidades y contenido correctos | `tests/tareas.test.js` |
| CP-03 | P | RF3 | Adecuación funcional | Cambiar estado de una tarea existente | Solo esa tarea cambia | `tests/tareas.test.js` |
| CP-04 | P | RF4 | Adecuación funcional | Eliminar una tarea | La tarea desaparece; el id no se reutiliza | `tests/tareas.test.js` |
| CP-05 | P | RF5 | Fiabilidad | Guardar y volver a cargar el JSON | Datos idénticos; archivo inexistente → lista vacía | `tests/almacenamiento.test.js` |
| CP-06 | N | R1 | Fiabilidad | Título vacío, solo espacios o ausente | Se rechaza con error de validación | `tests/tareas.test.js` |
| CP-07 | L | R1 | Fiabilidad | Título de 100 y de 101 caracteres | 100 se acepta; 101 se rechaza | `tests/tareas.test.js` |
| CP-08 | N | R1 | Fiabilidad | Estado inválido al actualizar o filtrar | Se rechaza y los datos no cambian | `tests/tareas.test.js` |
| CP-09 | N | R3 | Fiabilidad | Id inexistente, texto, negativo o decimal | Se rechaza con error claro | `tests/tareas.test.js` |
| CP-10 | R | R2 | Fiabilidad | Archivo JSON dañado o con formato incorrecto | Copia en `.bak` y arranque con lista vacía | `tests/almacenamiento.test.js` |
| CP-11 | I | RF1–RF4, R1, R2 | Adecuación funcional / Fiabilidad | Flujo completo por la CLI, errores y aviso de recuperación | Mensajes correctos; errores controlados | `tests/cli.test.js` |
| CP-12 | P | RF1(DEF-01) | Adecuación funcional | Título sin comillas conserva todas sus palabras | Se guarda `Estudiar ISO 25010` completo | `tests/cli.test.js`|
| CP-13 | N | R1(DEF-02) | Fiabilidad | Ids 0x1, 1e0 o vacío | Se rechazan con error claro | `tests/tareas.test.js` |  

Total: 13 casos (6 positivos, 5 negativos o de límite, 1 de recuperación, 1 de integración),
todos automatizados.

## 10. Ejecución y evidencias

```bash
npm test              # resultados por caso
npm run cobertura     # cobertura por archivo
```

Se guardará la salida de ambos comandos (captura o texto) en `docs/evidencias/`.
Los resultados, defectos y métricas se registran en el documento de la Fase D.
