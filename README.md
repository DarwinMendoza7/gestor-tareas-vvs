# Gestor de tareas (VVS · Unidad 4)

Gestor de tareas por línea de comandos en Node.js, desarrollado para la actividad
de auditoría de calidad con ISO/IEC 25010 e ISO/IEC/IEEE 29119.

## Requisitos

- Node.js 20 o superior (probado con v22). Verifica con `node -v`.
- No hay dependencias externas: no hace falta `npm install`.

## Estructura

```
src/
  tareas.js         Reglas de negocio y validación (dominio)
  almacenamiento.js Lectura/escritura de tareas.json (persistencia)
  cli.js            Interfaz de línea de comandos
tests/              Pruebas automatizadas (node:test)
docs/               Matriz de calidad, plan de pruebas, métricas y dictamen
```

## Uso

```bash
node src/cli.js agregar "Estudiar ISO 25010"
node src/cli.js listar
node src/cli.js listar hecha
node src/cli.js estado 1 "en progreso"
node src/cli.js estado 1 hecha
node src/cli.js eliminar 1
```

Estados válidos: `pendiente`, `en progreso`, `hecha`.
Los datos se guardan en `tareas.json` (en la carpeta desde donde ejecutes el comando).
Se puede cambiar el archivo con la variable de entorno `TAREAS_FILE`.

## Validación y manejo de errores

- Título vacío o de más de 100 caracteres: se rechaza.
- Estado fuera de la lista permitida: se rechaza.
- Id no numérico o inexistente: se rechaza con mensaje claro (código de salida 1).
- Archivo JSON dañado: se respalda como `tareas.json.bak` y se inicia con lista vacía.

## Pruebas

```bash
npm test              # ejecuta las pruebas automatizadas
npm run cobertura     # ejecuta las pruebas y muestra cobertura de código
```

## Documentación de calidad

- `docs/01-matriz-calidad.md`: matriz de trazabilidad y criterios de aceptación.
- `docs/02-plan-pruebas.md`: plan y casos de prueba.
- `docs/03-metricas-defectos.md`: ejecución, métricas y registro de defectos.
- `docs/04-dictamen.md`: dictamen y mejoras priorizadas.

## Limitaciones conocidas

- Uso pensado para un solo proceso a la vez (no se probó concurrencia).
- Defectos menores abiertos: DEF-03 y DEF-04 (ver docs/03-metricas-defectos.md).