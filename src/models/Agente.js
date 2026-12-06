const mongoose = require('mongoose');
const TIPOS_AGENTE = require('../constants/tiposAgente');

const agenteSchema = new mongoose.Schema({

    usuarioId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Usuario',
        required: true,
        unique: true
    },

    nome: {
        type: String,
        required: true,
        trim: true
    },

    cnpj: {
        type: String,
        required: true,
        unique: true,
        match: /^\d{14}$/
    },

    endereco: {
        type: String,
        required: true,
        trim: true
    },

    tipo: {
        type: String,
        enum: Object.values(TIPOS_AGENTE),
        required: true
    }

}, {
    timestamps: true
});

module.exports = mongoose.model('Agente', agenteSchema);
