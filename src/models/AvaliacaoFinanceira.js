const mongoose = require('mongoose');

const DECISOES = require('../constants/decisoesAvaliacao');

const avaliacaoFinanceiraSchema = new mongoose.Schema({

    pedidoId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Pedido',
        required: true,
        unique: true
    },

    agenteId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Agente',
        required: true,
        index: true
    },

    decisao: {
        type: String,
        enum: Object.values(DECISOES),
        required: true
    },

    justificativa: {
        type: String,
        required: true,
        trim: true,
        minlength: 10,
        maxlength: 1000
    },

    dataAvaliacao: {
        type: Date,
        default: Date.now,
        immutable: true
    }

}, {
    timestamps: true
});

module.exports = mongoose.model(
    'AvaliacaoFinanceira',
    avaliacaoFinanceiraSchema
);