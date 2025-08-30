import superHeroRepository from "../repositories/SuperHeroRepository.mjs";

export async function obtenerSuperheroePorId(id) {
    return superHeroRepository.obtenerPorId(id);
}

export async function obtenerTodosLosSuperheroes(){
    return superHeroRepository.obtenerTodos();
}

export async function buscarSuperheroesPorAtributo(atributo, valor) {
    return superHeroRepository.buscarPorAtributo(atributo, valor);
}

export async function obtenerSuperheroesMayoresDe30() {
    return superHeroRepository.obtenerMayoresDe30();
}

export async function crearSuperheroe(data) {
    return superHeroRepository.crear(data);
}

export async function actualizarSuperheroePorNombre(nombre, nuevosDatos) {
    return superHeroRepository.actualizarPorNombre(nombre, nuevosDatos);
}

export async function actualizarSuperheroePorId(id, nuevosDatos) {
    return superHeroRepository.actualizarPorId(id, nuevosDatos);
}

export async function eliminarSuperheroePorNombre(nombre) {
    return superHeroRepository.eliminarPorNombre(nombre);
}

export async function eliminarSuperheroePorId(id) {
    return superHeroRepository.eliminarPorId(id);
}


