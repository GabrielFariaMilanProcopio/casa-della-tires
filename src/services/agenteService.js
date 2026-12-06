
const mongoose = require('mongoose');
const Agente = require('../models/Agente');
const Usuario = require('../models/Usuario');

async function buscarPorUsuario(usuarioId) {
    const agente = await Agente.findOne({ usuarioId });

    if (!agente) {
        throw new Error('Agente nao encontrado.');
    }

    return agente;
}

async function atualizar(usuarioId, dados) {
    const agente = await buscarPorUsuario(usuarioId);

    agente.nome = dados.nome;
    agente.endereco = dados.endereco;

    return agente.save();
}

async function desativar(usuarioId) {
    await buscarPorUsuario(usuarioId);

    return Usuario.updateOne(
        {
            _id: usuarioId,
            perfil: 'AGENTE'
        },
        {
            $set: { ativo: false }
        }
    );
}

module.exports = {
    buscarPorUsuario,
    atualizar,
    desativar
};