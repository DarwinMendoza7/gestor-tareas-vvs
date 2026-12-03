'use strict';

// Módulo de dominio: reglas de negocio y validación.
// No toca archivos ni consola, así es fácil de probar.

const ESTADOS = ['pendiente', 'en progreso', 'hecha'];
const LONGITUD_MAXIMA_TITULO = 100;

class ErrorValidacion extends Error {
  constructor(mensaje) {
    super(mensaje);
    this.name = 'ErrorValidacion';
  }
}

function validarTitulo(titulo) {
  if (typeof titulo !== 'string' || titulo.trim() === '') {
    throw new ErrorValidacion('El título es obligatorio y no puede estar vacío.');
  }
  const limpio = titulo.trim();
  if (limpio.length > LONGITUD_MAXIMA_TITULO) {
    throw new ErrorValidacion(
      `El título no puede superar ${LONGITUD_MAXIMA_TITULO} caracteres.`
    );
  }
  return limpio;
}

function validarEstado(estado) {
  if (!ESTADOS.includes(estado)) {
    throw new ErrorValidacion(
      `Estado inválido: "${estado}". Valores permitidos: ${ESTADOS.join(', ')}.`
    );
  }
  return estado;
}

function validarId(id) {
  const numero = /^\d+$/.test(String(id).trim()) ? Number(id) : NaN;
  if (!Number.isInteger(numero) || numero <= 0) {
    throw new ErrorValidacion(`Id inválido: "${id}". Debe ser un entero positivo.`);
  }
  return numero;
}

function buscarPorId(tareas, id) {
  const numero = validarId(id);
  const tarea = tareas.find((t) => t.id === numero);
  if (!tarea) {
    throw new ErrorValidacion(`No existe una tarea con id ${numero}.`);
  }
  return tarea;
}

function crearTarea(tareas, titulo) {
  const tituloLimpio = validarTitulo(titulo);
  const id = tareas.reduce((max, t) => Math.max(max, t.id), 0) + 1;
  const nueva = {
    id,
    titulo: tituloLimpio,
    estado: 'pendiente',
    creada: new Date().toISOString(),
  };
  return { tareas: [...tareas, nueva], tarea: nueva };
}

function listarTareas(tareas, estado) {
  if (estado === undefined) return [...tareas];
  validarEstado(estado);
  return tareas.filter((t) => t.estado === estado);
}

function cambiarEstado(tareas, id, estado) {
  validarEstado(estado);
  const existente = buscarPorId(tareas, id);
  const actualizada = { ...existente, estado };
  return {
    tareas: tareas.map((t) => (t.id === existente.id ? actualizada : t)),
    tarea: actualizada,
  };
}

function eliminarTarea(tareas, id) {
  const existente = buscarPorId(tareas, id);
  return {
    tareas: tareas.filter((t) => t.id !== existente.id),
    tarea: existente,
  };
}

module.exports = {
  ESTADOS,
  ErrorValidacion,
  crearTarea,
  listarTareas,
  cambiarEstado,
  eliminarTarea,
  buscarPorId,
};
