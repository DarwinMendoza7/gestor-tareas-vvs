#!/usr/bin/env node
'use strict';

// Módulo de interfaz: interpreta comandos y conecta dominio + persistencia.

const path = require('path');
const { cargar, guardar } = require('./almacenamiento');
const {
  ErrorValidacion,
  crearTarea,
  listarTareas,
  cambiarEstado,
  eliminarTarea,
} = require('./tareas');

const AYUDA = `Uso:
  node src/cli.js agregar "<título>"
  node src/cli.js listar [pendiente|"en progreso"|hecha]
  node src/cli.js estado <id> <pendiente|"en progreso"|hecha>
  node src/cli.js eliminar <id>`;

function formatear(tarea) {
  return `#${tarea.id} [${tarea.estado}] ${tarea.titulo}`;
}

// Devuelve el texto de salida. Lanza ErrorValidacion si algo es inválido.
function ejecutar(args, ruta) {
  const [comando, ...resto] = args;
  const { tareas, recuperado } = cargar(ruta);
  const aviso = recuperado
    ? 'Aviso: el archivo de datos estaba dañado; se guardó una copia en .bak y se inició vacío.\n'
    : '';

  switch (comando) {
    case 'agregar': {
      const r = crearTarea(tareas, resto.join(' '));
      guardar(ruta, r.tareas);
      return `${aviso}Tarea creada: ${formatear(r.tarea)}`;
    }
    case 'listar': {
      const lista = listarTareas(tareas, resto[0]);
      if (lista.length === 0) return `${aviso}No hay tareas.`;
      return aviso + lista.map(formatear).join('\n');
    }
    case 'estado': {
      const r = cambiarEstado(tareas, resto[0], resto[1]);
      guardar(ruta, r.tareas);
      return `${aviso}Estado actualizado: ${formatear(r.tarea)}`;
    }
    case 'eliminar': {
      const r = eliminarTarea(tareas, resto[0]);
      guardar(ruta, r.tareas);
      return `${aviso}Tarea eliminada: ${formatear(r.tarea)}`;
    }
    default:
      throw new ErrorValidacion(`Comando desconocido.\n${AYUDA}`);
  }
}

function main() {
  const ruta = process.env.TAREAS_FILE || path.join(process.cwd(), 'tareas.json');
  try {
    console.log(ejecutar(process.argv.slice(2), ruta));
  } catch (error) {
    if (error instanceof ErrorValidacion) {
      console.error(`Error: ${error.message}`);
      process.exit(1);
    }
    console.error('Error inesperado:', error.message);
    process.exit(2);
  }
}

if (require.main === module) {
  main();
}

module.exports = { ejecutar };
