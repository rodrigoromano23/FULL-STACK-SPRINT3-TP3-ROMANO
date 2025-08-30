import mongoose from 'mongoose';

const superheroSchema = new mongoose.Schema({
    nombreSuperheroe: { type: String, required: true },
    nombreReal: { type: String, required: true},
    edad: { type: Number, min: 0},
    planetaOrigen: {type: String, default: 'Desconocido'},
    debilidad: String,
    poderes: [String],
    aliados: [String],
    enemigos: [String],
    creador: String,
    createAt: {type: Date, default: Date.now}
});
const superHero = mongoose.model('SuperHero', superheroSchema, 'Grupo-16');
export default superHero

// NUEVO--------------------------------------------------------

/*import { Schema, model } from 'mongoose';

const superHeroSchema = new Schema({
    nombreSuperheroe: {
        type: String,
        required: [true, 'El nombre del superhéroe es requerido.'],
        trim: true,
        minlength: [3, 'El nombre del superhéroe debe tener al menos 3 caracteres.'],
        maxlength: [60, 'El nombre del superhéroe no puede exceder los 60 caracteres.']
    },
    nombreReal: {
        type: String,
        required: [true, 'El nombre real es requerido.'],
        trim: true,
        minlength: [3, 'El nombre real debe tener al menos 3 caracteres.'],
        maxlength: [60, 'El nombre real no puede exceder los 60 caracteres.']
    },
    edad: {
        type: Number,
        required: [true, 'La edad es requerida.'],
        min: [0, 'La edad no puede ser un número negativo.']
    },
    planetaOrigen: {
        type: String
    },
    debilidad: {
        type: String
    },
    poderes: {
        type: [String],
        required: [true, 'La lista de poderes es requerida.'],
        validate: {
            validator: function(v) {
                return v.length > 0;
            },
            message: 'El array de poderes no puede estar vacío.'
        }
    },
    aliados: {
        type: [String]
    },
    enemigos: {
        type: [String]
    }
});

// En el caso de "poderes", Mongoose aplica las validaciones del tipo `String` a cada elemento del array.
superHeroSchema.path('poderes').validate(function (value) {
    if (value.length > 0) {
        return value.every(element => element.trim().length >= 3 && element.trim().length <= 60);
    }
    return true; // No validar si el array está vacío, ya que el 'validator' de arriba lo maneja.
}, 'Cada poder debe tener entre 3 y 60 caracteres y no debe tener espacios en blanco.');

const SuperHero = model('SuperHero', superHeroSchema);

export default SuperHero;*/
//-------------------------------------------------------------------------------------