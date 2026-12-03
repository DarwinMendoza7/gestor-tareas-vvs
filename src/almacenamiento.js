'use strict';

const fs = require('fs');

function cargar(ruta) {
  if (!fs.existsSync(ruta)) {
    return { tareas: [], recuperado: false };
  }
  const texto = fs.readFileSync(ruta, 'utf8');
  try {
    const datos = JSON.parse(texto);
    if (!Array.isArray(datos)) {
      throw new Error('El contenido no es una lista de tareas.');
    }
    return { tareas: datos, recuperado: false };
  } catch (error) {
    fs.copyFileSync(ruta, `${ruta}.bak`);
    return { tareas: [], recuperado: true };
  }
}

function guardar(ruta, tareas) {
  fs.writeFileSync(ruta, JSON.stringify(tareas, null, 2), 'utf8');
}

module.exports = { cargar, guardar };
