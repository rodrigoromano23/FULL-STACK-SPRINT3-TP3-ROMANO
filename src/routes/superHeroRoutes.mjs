import express from 'express';
import {
    obtenerTodosLosSuperheroesController,
    mostrarFormularioEditarController,
    editarSuperheroeController,
    crearSuperheroeController,
    eliminarSuperheroeController,
    obtenerSuperheroesMayoresDe30Controller,
    buscarSuperheroesPorAtributoController,
} from '../controllers/superheroesController.mjs';

const router = express.Router();

// ===================== VISTAS =====================

// Dashboard: listar todos los héroes
router.get('/heroes', obtenerTodosLosSuperheroesController);

// Formulario para agregar superhéroe
router.get('/heroes/agregar', (req, res) => res.render('addSuperhero'));

// Formulario para editar superhéroe
router.get('/heroes/:id/editar', mostrarFormularioEditarController);

// ===================== ACCIONES =====================

// Crear nuevo superhéroe (desde formulario)
router.post('/heroes/agregar', crearSuperheroeController);

// Editar superhéroe (desde formulario)
router.put('/heroes/:id', editarSuperheroeController);

// Eliminar superhéroe (desde botón en dashboard)
//router.post('/heroes/:id/eliminar', eliminarSuperheroeController);

// ===================== FILTROS / BÚSQUEDAS =====================
router.get('/heroes/mayores-30', obtenerSuperheroesMayoresDe30Controller); 
router.get('/heroes/buscar/:atributo/:valor', buscarSuperheroesPorAtributoController);


export default router;

console.log("Rutas de superhéroes cargadas");



