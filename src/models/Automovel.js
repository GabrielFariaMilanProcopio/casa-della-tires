const mongoose = require('mongoose');

const TIPOS_PROPRIETARIO = require(
    '../constants/tiposProprietario'
);

const automovelSchema = new mongoose.Schema({

    marca: {
        type: String,
        required: true,
        trim: true
    },

    modelo: {
        type: String,
        required: true,
        trim: true
    },

    ano: {
        type: Number,
        required: true,
        min: 1886,
        max: new Date().getFullYear() + 1,
        validate: Number.isInteger
    },

    placa: {
        type: String,
        required: true,
        unique: true,
        uppercase: true,
        trim: true,
        match: /^[A-Z]{3}[0-9][A-Z0-9][0-9]{2}$/
    },

    matricula: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },

    proprietarioId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        refPath: 'modeloProprietario'
    },

    modeloProprietario: {
        type: String,
        enum: ['Cliente', 'Agente'],
        required: true
    },

    tipoProprietario: {
        type: String,
        enum: Object.values(TIPOS_PROPRIETARIO),
        required: true
    },

    ativo: {
        type: Boolean,
        default: true
    }

}, {
    timestamps: true
});

automovelSchema.pre('validate', function () {

    this.modeloProprietario =
        this.tipoProprietario === TIPOS_PROPRIETARIO.CLIENTE
            ? 'Cliente'
            : 'Agente';

});

module.exports = mongoose.model(
    'Automovel',
    automovelSchema
);
