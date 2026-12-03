'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { ejecutar } = require('../src/cli');
const { ErrorValidacion } = require('../src/tareas');

function rutaTemporal() {
  const carpeta = fs.mkdtempSync(path.join(os.tmpdir(), 'cli-'));
  return path.join(carpeta, 'tareas.json');
}

test('CP-11 flujo integrado: agregar, cambiar estado, listar y eliminar', () => {
  const ruta = rutaTemporal();
  assert.match(ejecutar(['agregar', 'Entregar informe'], ruta), /Tarea creada: #1 \[pendiente\]/);
  assert.match(ejecutar(['estado', '1', 'en progreso'], ruta), /\[en progreso\]/);
  assert.match(ejecutar(['listar'], ruta), /#1 \[en progreso\] Entregar informe/);
  assert.match(ejecutar(['eliminar', '1'], ruta), /Tarea eliminada/);
  assert.equal(ejecutar(['listar'], ruta), 'No hay tareas.');
});

test('CP-11b la CLI informa errores de validación y comandos desconocidos', () => {
  const ruta = rutaTemporal();
  assert.throws(() => ejecutar(['agregar'], ruta), ErrorValidacion);
  assert.throws(() => ejecutar(['estado', '5', 'hecha'], ruta), ErrorValidacion);
  assert.throws(() => ejecutar(['volar'], ruta), ErrorValidacion);
});

test('CP-11c la CLI avisa cuando recupera un archivo dañado', () => {
  const ruta = rutaTemporal();
  fs.writeFileSync(ruta, 'basura', 'utf8');
  assert.match(ejecutar(['listar'], ruta), /Aviso: el archivo de datos estaba dañado/);
});

test('CP-12 (DEF-01) un título sin comillas conserva todas sus palabras', () => {
  const ruta = rutaTemporal();
  assert.match(ejecutar(['agregar', 'Estudiar', 'ISO', '25010'], ruta), /#1 \[pendiente\] Estudiar ISO 25010/);
  assert.match(ejecutar(['listar'], ruta), /Estudiar ISO 25010/);
});
