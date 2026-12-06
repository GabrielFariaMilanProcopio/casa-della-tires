
const mongoose = require('mongoose');

const vinculoEmpregaticioSchema = new mongoose.Schema({
    empregador: {
        type: String,
        required: true,
        trim: true
    },

    rendimento: {
        type: Number,
        required: true,
        min: 0
    }

}, {
    _id: false
});

const clienteSchema = new mongoose.Schema({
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

    cpf: {
        type: String,
        required: true,
        unique: true,
        match: /^\d{11}$/
    },

    rg: {
        type: String,
        required: true,
        trim: true
    },

    endereco: {
        type: String,
        required: true,
        trim: true
    },

    profissao: {
        type: String,
        required: true,
        trim: true
    },

    vinculosEmpregaticios: {
        type: [vinculoEmpregaticioSchema],
        default: [],
        validate: {
            validator: function(vinculos) {
                return vinculos.length <= 3;
            },
            message: 'O cliente pode possuir no máximo três vínculos empregatícios.'
        }
    }

}, {
    timestamps: true
});

module.exports = mongoose.model('Cliente', clienteSchema);
