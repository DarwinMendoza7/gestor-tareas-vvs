'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const {
  ErrorValidacion,
  crearTarea,
  listarTareas,
  cambiarEstado,
  eliminarTarea,
} = require('../src/tareas');

const base = () => {
  let tareas = [];
  tareas = crearTarea(tareas, 'Tarea A').tareas;
  tareas = crearTarea(tareas, 'Tarea B').tareas;
  return tareas;
};

// ---------- Casos positivos ----------

test('CP-01 crea una tarea válida con id, estado inicial y fecha', () => {
  const { tareas, tarea } = crearTarea([], '  Estudiar ISO 25010  ');
  assert.equal(tarea.id, 1);
  assert.equal(tarea.titulo, 'Estudiar ISO 25010');
  assert.equal(tarea.estado, 'pendiente');
  assert.ok(!Number.isNaN(Date.parse(tarea.creada)));
  assert.equal(tareas.length, 1);
});

test('CP-02 lista todas las tareas y filtra por estado', () => {
  const tareas = cambiarEstado(base(), 2, 'hecha').tareas;
  assert.equal(listarTareas(tareas).length, 2);
  const hechas = listarTareas(tareas, 'hecha');
  assert.equal(hechas.length, 1);
  assert.equal(hechas[0].titulo, 'Tarea B');
});

test('CP-03 actualiza el estado de una tarea existente', () => {
  const { tareas, tarea } = cambiarEstado(base(), 1, 'en progreso');
  assert.equal(tarea.estado, 'en progreso');
  assert.equal(tareas.find((t) => t.id === 1).estado, 'en progreso');
  assert.equal(tareas.find((t) => t.id === 2).estado, 'pendiente');
});

test('CP-04 elimina una tarea y no reutiliza su id', () => {
  const { tareas, tarea } = eliminarTarea(base(), 1);
  assert.equal(tarea.id, 1);
  assert.equal(tareas.length, 1);
  assert.equal(tareas[0].id, 2);
  const siguiente = crearTarea(tareas, 'Tarea C').tarea;
  assert.equal(siguiente.id, 3);
});

// ---------- Casos negativos y de límite ----------

test('CP-06 rechaza un título vacío o solo con espacios', () => {
  assert.throws(() => crearTarea([], ''), ErrorValidacion);
  assert.throws(() => crearTarea([], '    '), ErrorValidacion);
  assert.throws(() => crearTarea([], undefined), ErrorValidacion);
});

test('CP-07 límite: acepta 100 caracteres y rechaza 101', () => {
  assert.doesNotThrow(() => crearTarea([], 'a'.repeat(100)));
  assert.throws(() => crearTarea([], 'a'.repeat(101)), ErrorValidacion);
});

test('CP-08 rechaza un estado inválido sin modificar los datos', () => {
  const tareas = base();
  assert.throws(() => cambiarEstado(tareas, 1, 'terminada'), ErrorValidacion);
  assert.throws(() => listarTareas(tareas, 'otro'), ErrorValidacion);
  assert.equal(tareas[0].estado, 'pendiente');
});

test('CP-09 rechaza ids inexistentes o mal formados', () => {
  const tareas = base();
  assert.throws(() => eliminarTarea(tareas, 99), ErrorValidacion);
  assert.throws(() => cambiarEstado(tareas, 99, 'hecha'), ErrorValidacion);
  assert.throws(() => eliminarTarea(tareas, 'abc'), ErrorValidacion);
  assert.throws(() => eliminarTarea(tareas, -1), ErrorValidacion);
  assert.throws(() => eliminarTarea(tareas, 1.5), ErrorValidacion);
});

// ---------- Regresión (defectos hallados en prueba exploratoria) ----------

test('CP-13 (DEF-02) rechaza ids en notación hexadecimal o científica', () => {
  const tareas = base();
  assert.throws(() => eliminarTarea(tareas, '0x1'), ErrorValidacion);
  assert.throws(() => cambiarEstado(tareas, '1e0', 'hecha'), ErrorValidacion);
  assert.throws(() => eliminarTarea(tareas, ''), ErrorValidacion);
  assert.equal(eliminarTarea(tareas, '2').tarea.id, 2);
});
