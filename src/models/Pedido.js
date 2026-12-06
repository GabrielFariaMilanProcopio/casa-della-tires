
const mongoose = require('mongoose');
const STATUS_PEDIDO = require('../constants/statusPedido');

const pedidoSchema = new mongoose.Schema({

    clienteId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Cliente',
        required: true,
        index: true
    },

    automovelId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Automovel',
        required: true,
        index: true
    },

    agenteId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Agente',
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
                const dataInicio =
                    this instanceof mongoose.Query
                        ? this.get('dataInicio')
                        : this.dataInicio;

                return Boolean(dataInicio) &&
                    new Date(dataFim) > new Date(dataInicio);
            },
            message: 'A data final deve ser posterior a inicial.'
        }
    },

    dataCriacao: {
        type: Date,
        default: Date.now,
        immutable: true
    },

    status: {
        type: String,
        enum: Object.values(STATUS_PEDIDO),
        default: STATUS_PEDIDO.EM_ANALISE,
        index: true
    }

}, {
    timestamps: true
});

module.exports = mongoose.model('Pedido', pedidoSchema);
