
const mongoose = require('mongoose');

const STATUS = require('../constants/statusContratoCredito');

const contratoCreditoSchema = new mongoose.Schema({

    pedidoId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Pedido',
        required: true,
        unique: true
    },

    clienteId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Cliente',
        required: true,
        index: true
    },

    agenteId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Agente',
        required: true,
        index: true
    },

    valor: {
        type: Number,
        required: true,
        min: 0.01,
        max: 1000000
    },

    prazoMeses: {
        type: Number,
        required: true,
        min: 1,
        max: 120,
        validate: {
            validator: Number.isInteger,
            message: 'O prazo deve ser um numero inteiro.'
        }
    },

    status: {
        type: String,
        enum: Object.values(STATUS),
        default: STATUS.ATIVO
    },

    dataContratacao: {
        type: Date,
        default: Date.now,
        immutable: true
    }

}, {
    timestamps: true
});

module.exports = mongoose.model(
    'ContratoCredito',
    contratoCreditoSchema
);
