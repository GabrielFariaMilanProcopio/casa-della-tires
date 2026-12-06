
const mongoose = require('mongoose');

const usuarioSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
        match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    },

    senhaHash: {
        type: String,
        required: true,
        select: false
    },

    perfil: {
        type: String,
        enum: ['CLIENTE', 'AGENTE'],
        required: true
    },

    ativo: {
        type: Boolean,
        default: true
    }

}, {
    timestamps: true
});

module.exports = mongoose.model('Usuario', usuarioSchema);
