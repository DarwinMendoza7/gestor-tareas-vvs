'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { cargar, guardar } = require('../src/almacenamiento');

function rutaTemporal() {
  const carpeta = fs.mkdtempSync(path.join(os.tmpdir(), 'tareas-'));
  return path.join(carpeta, 'tareas.json');
}

test('CP-05 guarda tareas en JSON y las recupera idénticas', () => {
  const ruta = rutaTemporal();
  const datos = [{ id: 1, titulo: 'Persistir', estado: 'pendiente', creada: '2026-01-01T00:00:00.000Z' }];
  guardar(ruta, datos);
  const resultado = cargar(ruta);
  assert.deepEqual(resultado.tareas, datos);
  assert.equal(resultado.recuperado, false);
});

test('CP-05b si el archivo no existe, inicia con lista vacía', () => {
  const resultado = cargar(rutaTemporal());
  assert.deepEqual(resultado.tareas, []);
  assert.equal(resultado.recuperado, false);
});

test('CP-10 recuperación: JSON dañado se respalda y se inicia vacío', () => {
  const ruta = rutaTemporal();
  fs.writeFileSync(ruta, '{esto no es json', 'utf8');
  const resultado = cargar(ruta);
  assert.deepEqual(resultado.tareas, []);
  assert.equal(resultado.recuperado, true);
  assert.equal(fs.readFileSync(`${ruta}.bak`, 'utf8'), '{esto no es json');
});

test('CP-10b recuperación: JSON válido pero que no es lista también se trata como dañado', () => {
  const ruta = rutaTemporal();
  fs.writeFileSync(ruta, '{"id": 1}', 'utf8');
  const resultado = cargar(ruta);
  assert.deepEqual(resultado.tareas, []);
  assert.equal(resultado.recuperado, true);
});
