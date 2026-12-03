# Informe de validación y dictamen (Fase E)

## 1. Dictamen

**ACEPTABLE CON CONDICIONES**

El gestor de tareas cumple todos los criterios de aceptación definidos antes de probar, pero
conserva dos defectos menores abiertos. Puede usarse para gestión personal de tareas con la
condición de cerrar DEF-03 antes de depender de la recuperación de datos dañados.

## 2. Evidencias frente a los criterios

| Criterio de aceptación (fijado antes de probar) | Resultado | ¿Cumple? | Evidencia |
|---|---|---|---|
| 100 % de operaciones básicas cubiertas por casos | Crear, listar, actualizar y eliminar cubiertas por CP-01 a CP-04, CP-11 y CP-12 | Sí | `docs/02-plan-pruebas.md`, `docs/evidencias/reejecucion-npm-test.txt` |
| 0 defectos críticos abiertos | 0 críticos | Sí | `docs/03-metricas-defectos.md` |
| ≥ 80 % de casos aprobados | 13 de 13 (100 %) | Sí | `docs/evidencias/reejecucion-npm-test.txt` |
| Cobertura de código ≥ 70 % | 92,61 % de líneas de `src/` | Sí | `docs/evidencias/reejecucion-cobertura.txt` |

## 3. Resultado por atributo de calidad (ISO/IEC 25010)

| Atributo | Valoración | Fundamento |
|---|---|---|
| Adecuación funcional | Satisfactoria | RF1–RF4 operativos; DEF-01 (título truncado) hallado y corregido |
| Fiabilidad | Satisfactoria con reservas | Entradas inválidas rechazadas y recuperación ante JSON dañado verificadas; DEF-03 abierto y escritura no atómica |
| Mantenibilidad | Satisfactoria | Tres módulos separados; 100 % de cobertura en dominio y persistencia |

## 4. Condiciones para la aceptación

1. Cerrar DEF-03 (el segundo respaldo no debe sobrescribir al primero).
2. Documentar en el README la limitación de uso en un solo proceso a la vez.

## 5. Mejoras priorizadas

Criterio de prioridad: impacto sobre los datos del usuario, probabilidad de ocurrencia y esfuerzo.

| Prioridad | Mejora | Defecto / riesgo | Justificación | Esfuerzo |
|---|---|---|---|---|
| 1 | Guardar cada respaldo con marca de tiempo (`tareas.json.AAAAMMDD-HHMMSS.bak`) | DEF-03, R2 | Evita perder la copia del primer daño; es la única pérdida de información recuperable que persiste | Bajo |
| 2 | Escritura atómica: guardar en un archivo temporal y renombrarlo | R2 (corte durante el guardado) | Elimina la causa más probable de archivos dañados | Medio |
| 3 | Rechazar argumentos sobrantes y probar `main()` y los códigos de salida con un proceso hijo | DEF-04 y brecha de cobertura de `cli.js` | Mejora la experiencia de uso y cubre la única zona sin prueba automatizada | Medio |

## 6. Alcance y límites del dictamen

El dictamen vale para el alcance del plan de pruebas (`docs/02-plan-pruebas.md`) y para
Windows con Node v24.14.1. No cubre concurrencia, rendimiento con grandes volúmenes ni seguridad.
Los resultados dependen además de que las pruebas fueron diseñadas por la misma persona que
desarrolló el código; una revisión independiente reduciría ese sesgo.
