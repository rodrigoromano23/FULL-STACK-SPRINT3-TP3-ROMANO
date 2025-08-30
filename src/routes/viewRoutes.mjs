import express from "express";
import {
  obtenerTodosLosSuperheroesController,
  mostrarFormularioEditarController,
  actualizarSuperheroeController,
  eliminarSuperheroeController
} from "../controllers/superheroesController.mjs";

const router = express.Router();

// Vista principal (lista de héroes)
router.get("/", obtenerTodosLosSuperheroesController);
router.get("/heroes", obtenerTodosLosSuperheroesController);

// Vista para agregar un nuevo héroe
router.get("/heroes/agregar", (req, res) => res.render("addSuperhero"));

// Vista para editar un héroe existente
router.get("/heroes/:id/editar", mostrarFormularioEditarController);
// Vista para actualizar un héroe (PUT)
router.put("/heroes/:id", actualizarSuperheroeController);
// Ruta para eliminar superhéroe
router.delete('/heroes/:id', eliminarSuperheroeController);
export default router;

