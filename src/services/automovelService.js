const Automovel = require('../models/Automovel');
const Cliente = require('../models/Cliente');
const Agente = require('../models/Agente');
const Usuario = require('../models/Usuario');
const mongoose = require('mongoose');

async function listar() {
    return Automovel.find({ ativo: true })
        .populate('proprietarioId')
        .sort({ marca: 1, modelo: 1 });
}

async function buscarPorId(id) {
    if (!mongoose.isObjectIdOrHexString(id)) {
        return null;
    }

    return Automovel.findOne({
        _id: id,
        ativo: true
    });
}

async function listarProprietarios() {
    const usuarios = await Usuario.find({ ativo: true })
        .select('_id');

    const ids = usuarios.map(usuario => usuario._id);

    const [clientes, agentes] = await Promise.all([
        Cliente.find({ usuarioId: { $in: ids } })
            .sort({ nome: 1 }),

        Agente.find({ usuarioId: { $in: ids } })
            .sort({ nome: 1 })
    ]);

    return [
        ...clientes.map(cliente => ({
            id: cliente._id,
            nome: cliente.nome,
            tipo: 'CLIENTE'
        })),

        ...agentes.map(agente => ({
            id: agente._id,
            nome: agente.nome,
            tipo: agente.tipo
        }))
    ];
}

async function validarProprietario(dados) {
    const proprietario = dados.tipoProprietario === 'CLIENTE'
        ? await Cliente.findById(dados.proprietarioId)
        : await Agente.findOne({
            _id: dados.proprietarioId,
            tipo: dados.tipoProprietario
        });

    if (!proprietario) {
        throw new Error('Proprietario invalido.');
    }

    const usuario = await Usuario.findOne({
        _id: proprietario.usuarioId,
        ativo: true
    });

    if (!usuario) {
        throw new Error('O proprietario possui uma conta inativa.');
    }
}

async function cadastrar(dados) {
    await validarProprietario(dados);

    return Automovel.create(dados);
}

async function atualizar(id, dados) {
    const automovel = await buscarPorId(id);

    if (!automovel) {
        return null;
    }

    await validarProprietario(dados);

    automovel.set(dados);

    return automovel.save();
}

async function desativar(id) {
    const automovel = await buscarPorId(id);

    if (!automovel) {
        return null;
    }

    automovel.ativo = false;

    return automovel.save();
}

module.exports = {
    listar,
    buscarPorId,
    listarProprietarios,
    cadastrar,
    atualizar,
    desativar
};
