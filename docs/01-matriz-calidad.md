# Fase A: Matriz de calidad y criterios de aceptación

Producto: Gestor de tareas en Node.js (CLI) con persistencia en JSON.
Normas: ISO/IEC 25010 (calidad del producto) e ISO/IEC/IEEE 29119 (pruebas).

## 1. Usuarios y funciones

| Usuario | Necesidad |
|---|---|
| Persona que organiza tareas personales | Registrar y consultar pendientes rápido |
| Estudiante o profesional de uso diario | Que sus tareas no se pierdan y que el estado sea fiel |

Funciones:

- RF1: crear tarea (título obligatorio).
- RF2: listar y consultar tareas.
- RF3: actualizar estado (pendiente, en progreso, hecha).
- RF4: eliminar tarea.
- RF5: persistir en `tareas.json`.

## 2. Riesgos

| ID | Riesgo | Impacto |
|---|---|---|
| R1 | Entradas inválidas (título vacío, estado inexistente) corrompen los datos | Alto |
| R2 | El archivo JSON se daña o no existe y la app se cae | Alto |
| R3 | Operar sobre un id inexistente produce errores no controlados | Medio |
| R4 | Código mal separado dificulta corregir defectos | Medio |

## 3. Atributos ISO/IEC 25010 seleccionados

1. Adecuación funcional: el CRUD hace lo que debe (cubre R3).
2. Fiabilidad: tolera errores y se recupera (cubre R1 y R2).
3. Mantenibilidad: módulos claros y probables (cubre R4).

## 4. Matriz de calidad y trazabilidad

| Necesidad | Atributo | Requisito | Métrica / criterio | Método de prueba | Evidencia | Decisión |
|---|---|---|---|---|---|---|
| Gestionar tareas completas | Adecuación funcional | RF1–RF4 operativos | 100 % de operaciones básicas cubiertas | Pruebas funcionales (CP-01 a CP-04, CP-11, CP-12) | `npm test`: 17 de 17 (`docs/evidencias/reejecucion-npm-test.txt`) | Cumple |
| No perder ni corromper datos | Fiabilidad | Rechazar entradas inválidas y recuperarse de JSON dañado | 100 % de casos negativos y de recuperación aprobados | CP-06 a CP-10 y CP-13 | `docs/evidencias/reejecucion-npm-test.txt` | Cumple (DEF-03 abierto) |
| Poder corregir y evolucionar el código | Mantenibilidad | Módulos separados (modelo, almacenamiento, CLI) | Cobertura de código ≥ 70 % | Cobertura con `--experimental-test-coverage` | `docs/evidencias/reejecucion-cobertura.txt`: 92.61 % | Cumple |

## 5. Criterios de aceptación (fijados antes de probar)

- 100 % de operaciones básicas (crear, listar, actualizar, eliminar) cubiertas por casos.
- 0 defectos críticos abiertos.
- ≥ 80 % de casos aprobados.
- Cobertura de código ≥ 70 % (métrica técnica adicional).

Los tres primeros son umbrales didácticos de la actividad, no exigencias normativas.

## 6. Regla de dictamen

- **Aceptable:** se cumplen todos los criterios.
- **Aceptable con condiciones:** se cumplen, pero quedan defectos menores abiertos.
- **Requiere correcciones:** hay algún defecto crítico abierto o no se alcanzan los umbrales.
