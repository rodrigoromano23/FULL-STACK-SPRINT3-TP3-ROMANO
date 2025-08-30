import {
    obtenerSuperheroePorId,
    obtenerTodosLosSuperheroes,
    buscarSuperheroesPorAtributo,
    obtenerSuperheroesMayoresDe30,
    crearSuperheroe,
    actualizarSuperheroePorNombre,
    actualizarSuperheroePorId,
    eliminarSuperheroePorNombre,
    eliminarSuperheroePorId
} from '../services/superheroesService.mjs';
import { renderizarSuperheroe, renderizarListaSuperheroe } from '../views/responseView.mjs';
import { Types } from 'mongoose';
import SuperHero from "../models/SuperHero.mjs";

// --- Funciones GET ---

/// actaulizar super heroes controller------------------------------------------
export const actualizarSuperheroeController = async (req, res, next) => {
  try {
    const { id } = req.params;

    await SuperHero.findByIdAndUpdate(id, req.body, { new: true });

    // ✅ Después de actualizar redirige a la lista de héroes
    res.redirect("/heroes");
  } catch (err) {
    next(err);
  }
};

// GET /heroes/:id/editar → Mostrar el formulario de edición
export const obtenerSuperheroePorIdController = async (req, res, next) => {
  try {
    const { id } = req.params;
    const superheroe = await SuperHero.findById(id);
    if (!superheroe) return res.status(404).render("404", { title: "No encontrado" });

    res.render("editSuperhero", { superheroe, title: "Editar Superhéroe" });
  } catch (err) {
    next(err);
  }
};


// POST /heroes/:id/editar → Actualizar superhéroe
export const editarSuperheroeController = async (req, res, next) => {
  try {
    const { id } = req.params;
    const data = req.body;

    await SuperHero.findByIdAndUpdate(id, data, { new: true, runValidators: true });

    res.redirect("/heroes");
  } catch (err) {
    next(err);
  }
};

//modificacion de funcion------------------------------------------------------------------------------


//-----------------------------------------------------------------------------------------------------
//eliminar------------------------------------------------------
// DELETE /heroes/:id → Eliminar superhéroe
export const eliminarSuperheroeController = async (req, res, next) => {
  try {
    const { id } = req.params;
    await SuperHero.findByIdAndDelete(id);
    res.redirect("/heroes");
  } catch (err) {
    next(err);
  }
};

//------------------------------------------------------------------------------------------------------

// superheroesController.mjs------------------------------------------------------------------------------


export async function obtenerTodosLosSuperheroesController(req, res) {
    try {
        const superheroes = await obtenerTodosLosSuperheroes();
        // Cambia `res.json` por `res.render`
        res.render('dashboard', { superheroes });
    } catch (error) {
        res.status(500).send({ mensaje: 'Error al buscar los superheroes', error: error.mensaje });
    }
}
//------------------------------------------------------------------------------------------------------
export async function buscarSuperheroesPorAtributoController(req, res) {
    try {
        const { atributo, valor } = req.params;
        const superheroes = await buscarSuperheroesPorAtributo(atributo, valor);
        if (superheroes.length === 0) {
            return res.status(404).send(
                { mensaje: 'No se encontraron superheroes con ese atributo' });
        }
        const superheroesFormateado = renderizarListaSuperheroe(superheroes);
        res.status(200).json(superheroesFormateado);
    } catch (error) {
        res.status(500).send({ mensaje: 'Error al buscar los superheroes', error: error.mensaje });
    }
}

export async function obtenerSuperheroesMayoresDe30Controller(req, res) {
    try {
        const superheroes = await obtenerSuperheroesMayoresDe30();
        if (superheroes.length === 0) {
            return res.status(404).send(
                { mensaje: 'No se encontraron superheroes mayores de 30 años' });
        }
        const superheroeFormateado = renderizarListaSuperheroe(superheroes);
        res.status(200).json(superheroeFormateado);
    } catch (error) {
        res.status(500).send(
            { mensaje: 'Error al obtener superheroes mayores de 30', error: error.message });
    }
}

// --- Funciones para crear, actualizar y eliminar ---

//-------------------------------------------------------------------------------------------------------

// POST /heroes/agregar
export const crearSuperheroeController = async (req, res, next) => {
  try {
    const {
      nombreSuperheroe,
      nombreReal,
      edad,
      planetaOrigen,
      debilidad,
      poderes,
      aliados,
      enemigos
    } = req.body;

    // Validaciones básicas
    if (!nombreSuperheroe || !nombreReal || !edad || !planetaOrigen) {
      return res.status(400).send("Nombre de superhéroe, nombre real, edad y planeta son obligatorios.");
    }

    const nuevoSuperheroe = new SuperHero({
      nombreSuperheroe: nombreSuperheroe.trim(),
      nombreReal: nombreReal.trim(),
      edad: Number(edad),
      planetaOrigen: planetaOrigen.trim(),
      debilidad: debilidad ? debilidad.trim() : "",
      poderes: poderes ? poderes.split(",").map(p => p.trim()) : [],
      aliados: aliados ? aliados.split(",").map(a => a.trim()) : [],
      enemigos: enemigos ? enemigos.split(",").map(e => e.trim()) : [],
      creador: "ROMANO" // identificador para filtrar tus datos
    });

    await nuevoSuperheroe.save();

    // Redirige al dashboard después de agregar
    res.redirect("/heroes");
  } catch (err) {
    console.error("Error al crear superhéroe:", err);
    next(err);
  }
};

//------------------------------------------------------------------------------------------------------

export async function actualizarSuperheroePorNombreController(req, res) {
    try {
        const { nombre } = req.params;
        const datosActualizados = req.body;
        const actualizado = await actualizarSuperheroePorNombre(nombre, datosActualizados);
        if (!actualizado) {
            return res.status(404).send({ mensaje: 'Superhéroe no encontrado' });
        }
        res.status(200).json({ mensaje: 'Superhéroe actualizado correctamente', data: actualizado });
    } catch (error) {
        res.status(500).send({ mensaje: 'Error al actualizar superhéroe', error: error.message });
    }
}

export async function actualizarSuperheroePorIdController(req, res) {
    try {
        const { id } = req.params;
        const datosActualizados = req.body;
        if (!Types.ObjectId.isValid(id)) {
            return res.status(400).send({ mensaje: 'ID de superhéroe no válido.' });
        }
        const actualizado = await actualizarSuperheroePorId(id, datosActualizados);
        if (!actualizado) {
            return res.status(404).send({ mensaje: 'Superhéroe no encontrado' });
        }
        res.status(200).json({ mensaje: 'Superhéroe actualizado correctamente', data: actualizado });
    } catch (error) {
        res.status(500).send({ mensaje: 'Error al actualizar superhéroe', error: error.message });
    }
}

export async function eliminarSuperheroePorNombreController(req, res) {
    try {
        const { nombre } = req.params;
        const eliminado = await eliminarSuperheroePorNombre(nombre);
        if (!eliminado) {
            return res.status(404).send({ mensaje: 'Superhéroe no encontrado' });
        }
        res.status(200).json({ mensaje: 'Superhéroe eliminado correctamente', data: eliminado });
    } catch (error) {
        res.status(500).send({ mensaje: 'Error al eliminar superhéroe', error: error.message });
    }
}
//----------------------------------------------------------------------------------------------------------

//---------------------------------------------------------------------------------------------------------

// ...
export async function eliminarSuperheroePorIdController(req, res) {
    try {
        const { id } = req.params;
        const eliminado = await eliminarSuperheroePorId(id);
        if (!eliminado) {
            return res.status(404).send({ mensaje: 'Superhéroe no encontrado' });
        }
        // Enviar una respuesta OK para que el frontend sepa que fue exitoso
        res.status(200).json({ mensaje: 'Superhéroe eliminado correctamente' });
    } catch (error) {
        res.status(500).send({ mensaje: 'Error al eliminar superhéroe', error: error.message });
    }
}
//---------------------------------------------------------------------------------------------------------
//--------agregar---------------------------------
// POST /heroes/agregar
export const agregarSuperheroeController = async (req, res, next) => {
  try {
    const { nombreSuperheroe, nombreReal, edad, planetaOrigen, debilidad, poderes, aliados, enemigos } = req.body;

    // Validaciones básicas
    if (!nombreSuperheroe || !nombreReal) {
      return res.status(400).send("Nombre de superhéroe y nombre real son obligatorios.");
    }

    const nuevoSuperheroe = new SuperHero({
      nombreSuperheroe,
      nombreReal,
      edad: edad || 0,
      planetaOrigen: planetaOrigen || "Desconocido",
      debilidad: debilidad || "",
      poderes: poderes ? poderes.split(",").map(p => p.trim()) : [],
      aliados: aliados ? aliados.split(",").map(a => a.trim()) : [],
      enemigos: enemigos ? enemigos.split(",").map(e => e.trim()) : [],
      creador: "ROMANO" // Identificador para filtrar tus datos
    });

    await nuevoSuperheroe.save();

    console.log(`Superhéroe ${nombreSuperheroe} agregado con éxito.`);
    res.redirect("/dashboard"); // Redirige al dashboard
  } catch (err) {
    console.error("Error al agregar superhéroe:", err);
    next(err);
  }
};
///---------------------formulario editar--------------

// Mostrar formulario de edición con datos precargados
export const mostrarFormularioEditarController = async (req, res, next) => {
  try {
    const { id } = req.params;
    const heroe = await SuperHero.findById(id);

    if (!heroe) {
      return res.status(404).render("404");
    }

    // Renderiza el formulario pasándole los datos del héroe
    res.render("editSuperhero", { heroe });
  } catch (err) {
    next(err);
  }
};

