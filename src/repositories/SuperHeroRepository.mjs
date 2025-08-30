/*import SuperHero from '../models/SuperHero.mjs';
import IRepository from './IRepository.mjs';

class SuperHeroRepository extends IRepository {
    async obtenerPorId(id) {
        return await SuperHero.findById(id);
    }
    
    async obtenerTodos() {
        return await SuperHero.find({});
    }
    
    async buscarPorAtributo(atributo, valor) {
        const query = {};
        query[atributo] = isNaN(valor) ? valor : Number(valor);
        return await SuperHero.find(query);
    }
    
    async obtenerMayoresDe30() {
        return await SuperHero.find({ edad: { $gt: 30 } });
    }
    
    async crear(superheroeData) {
        const nuevo = new SuperHero(superheroeData);
        return await nuevo.save();
    }

    async actualizarPorNombre(nombre, nuevosDatos) {
        return await SuperHero.findOneAndUpdate(
            { nombreSuperheroe: new RegExp(`^${nombre}$`, 'i') },
            nuevosDatos,
            { new: true }
        );
    }

    async actualizarPorId(id, nuevosDatos) {
        return await SuperHero.findByIdAndUpdate(
            id,
            nuevosDatos,
            { new: true }
        );
    }

    async eliminarPorNombre(nombre) {
        return await SuperHero.findOneAndDelete({
            nombreSuperheroe: new RegExp(`^${nombre}$`, 'i')
        });
    }

    async eliminarPorId(id) {
        return await SuperHero.findByIdAndDelete(id);
    }
}

export default new SuperHeroRepository();*/

//----------------------------------------------------------
import SuperHero from '../models/SuperHero.mjs';
import IRepository from './IRepository.mjs';

class SuperHeroRepository extends IRepository {
    async obtenerPorId(id) {
        return await SuperHero.findById(id);
    }
    
    async obtenerTodos() {
        try {
            return await SuperHero.find({});
        } catch (error) {
            console.error("Error en SuperHeroRepository.obtenerTodos():", error);
            throw error; // Vuelve a lanzar el error para que el controlador lo capture
        }
    }
    
    async buscarPorAtributo(atributo, valor) {
        const query = {};
        query[atributo] = isNaN(valor) ? valor : Number(valor);
        return await SuperHero.find(query);
    }
    
    async obtenerMayoresDe30() {
        return await SuperHero.find({ edad: { $gt: 30 } });
    }
    
    async crear(superheroeData) {
        const nuevo = new SuperHero(superheroeData);
        return await nuevo.save();
    }

    async actualizarPorNombre(nombre, nuevosDatos) {
        return await SuperHero.findOneAndUpdate(
            { nombreSuperheroe: new RegExp(`^${nombre}$`, 'i') },
            nuevosDatos,
            { new: true }
        );
    }

    async actualizarPorId(id, nuevosDatos) {
        return await SuperHero.findByIdAndUpdate(
            id,
            nuevosDatos,
            { new: true }
        );
    }

    async eliminarPorNombre(nombre) {
        return await SuperHero.findOneAndDelete({
            nombreSuperheroe: new RegExp(`^${nombre}$`, 'i')
        });
    }

    async eliminarPorId(id) {
        return await SuperHero.findByIdAndDelete(id);
    }
}

export default new SuperHeroRepository();
