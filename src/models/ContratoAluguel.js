
const mongoose = require('mongoose');

const contratoAluguelSchema = new mongoose.Schema({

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

    automovelId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Automovel',
        required: true
    },

    agenteId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Agente',
        required: true
    },

    contratoCreditoId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'ContratoCredito',
        default: null
    },

    dataInicio: {
        type: Date,
        required: true
    },

    dataFim: {
        type: Date,
        required: true,
        validate: {
            validator: function (dataFim) {
                return dataFim > this.dataInicio;
            },
            message: 'Periodo de aluguel invalido.'
        }
    },

    dataExecucao: {
        type: Date,
        default: Date.now,
        immutable: true
    }

}, {
    timestamps: true
});

module.exports = mongoose.model(
    'ContratoAluguel',
    contratoAluguelSchema
);
