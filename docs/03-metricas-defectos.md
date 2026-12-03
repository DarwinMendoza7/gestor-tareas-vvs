# Ejecución, métricas y defectos (Fase D)

## 1. Ejecuciones realizadas

| | Ejecución 1 (antes de corregir) | Ejecución 2 (reejecución tras correcciones) |
|---|---|---|
| Casos planificados | 11 (CP-01 a CP-11) | 13 (se añaden CP-12 y CP-13 de regresión) |
| Casos ejecutados | 11 | 13 |
| Casos aprobados | 11 | 13 |
| Pruebas automáticas (`npm test`) | 15 de 15 aprobadas | 17 de 17 aprobadas |
| Cobertura de líneas de `src/` | 92,39 % | [completar con tu `npm run cobertura`] |
| Defectos abiertos | 4 (1 mayor, 3 menores) | 2 (0 críticos, 0 mayores, 2 menores) |

La ejecución 1 se hizo en Windows con Node v24.14.1 (ver plan de pruebas).
Evidencias en `docs/evidencias/`.

## 2. Métricas

| Métrica | Fórmula | Resultado (ejecución 2) | Criterio | ¿Cumple? |
|---|---|---|---|---|
| % de casos aprobados | aprobados / ejecutados × 100 | 13 / 13 = 100 % | ≥ 80 % | Sí |
| Tasa de ejecución | ejecutados / planificados × 100 | 13 / 13 = 100 % | 100 % de operaciones básicas cubiertas | Sí |
| Defectos críticos abiertos | conteo | 0 | 0 | Sí |
| Defectos mayores abiertos | conteo | 0 | (informativo) | — |
| Defectos menores abiertos | conteo | 2 | (informativo) | — |
| Cobertura de código (métrica técnica) | líneas cubiertas / líneas de `src/` | [completar] | ≥ 70 % | [completar] |

## 3. Registro de defectos

Todos se hallaron por **pruebas exploratorias** realizadas después de la ejecución 1, es decir,
ninguno estaba cubierto por los casos planificados.

| ID | Descripción | Cómo reproducirlo | Severidad | Estado | Caso de regresión |
|---|---|---|---|---|---|
| DEF-01 | Un título escrito sin comillas se guarda truncado: `agregar Estudiar ISO 25010` crea la tarea «Estudiar» sin avisar | `node src/cli.js agregar Estudiar ISO 25010` y luego `listar` | Mayor (el sistema guarda un dato distinto al ingresado, sin avisar) | **Cerrado** (se unen todas las palabras) | CP-12 |
| DEF-02 | Se aceptan ids en notación hexadecimal o científica (`0x1`, `1e0`) | `node src/cli.js estado 0x1 hecha` | Menor | **Cerrado** (el id solo admite dígitos) | CP-13 |
| DEF-03 | Si el archivo se daña dos veces, el segundo respaldo sobrescribe al primero y se pierde la copia anterior | Dañar `tareas.json`, ejecutar `listar`, dañarlo de nuevo y volver a ejecutar | Menor | **Abierto** | — |
| DEF-04 | Los argumentos sobrantes se ignoran sin avisar (`listar hecha sobrante`) | `node src/cli.js listar hecha sobrante` | Menor | **Abierto** | — |

Observación (no es defecto): el estado distingue mayúsculas (`Hecha` se rechaza). El mensaje de error
lista los valores permitidos, por lo que se considera un comportamiento aceptable.

## 4. Interpretación

- Los 11 casos planificados pasaron al 100 %, pero la exploración halló 4 defectos fuera del plan.
  Un 100 % de aprobados indica que lo previsto funciona, no que no existan defectos.
- Las correcciones no rompieron nada: la reejecución mantiene todas las pruebas anteriores aprobadas.

## 5. Limitaciones y riesgos residuales

- La cobertura de líneas no mide la calidad de las comprobaciones: una línea ejecutada no está necesariamente bien verificada.
- `main()` en `src/cli.js` (lectura de la terminal real y códigos de salida) no tiene prueba automatizada.
- No se probó concurrencia: dos procesos escribiendo a la vez podrían perder datos.
- La escritura del JSON no es atómica: un corte de energía durante el guardado podría dejar el archivo dañado (se recupera con DEF-03 como límite).
- Solo se probó en Windows y con una versión de Node.
- Quien diseñó el código también diseñó las pruebas, lo que puede dejar puntos ciegos compartidos.
- Defectos abiertos: DEF-03 y DEF-04 (menores).
