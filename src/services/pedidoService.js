
const mongoose = require('mongoose');

const Pedido = require('../models/Pedido');
const Cliente = require('../models/Cliente');
const Automovel = require('../models/Automovel');
const ContratoCredito = require('../models/ContratoCredito');

const STATUS = require('../constants/statusPedido');
const STATUS_CREDITO = require('../constants/statusContratoCredito');

async function buscarCliente(usuarioId) {

    const cliente = await Cliente.findOne({ usuarioId });

    if (!cliente) {
        throw new Error('Cliente nao encontrado.');
    }

    return cliente;
}

async function listarPorCliente(usuarioId) {

    const cliente = await buscarCliente(usuarioId);

    return Pedido.find({ clienteId: cliente._id })
        .populate('automovelId')
        .populate('agenteId', 'nome tipo')
        .sort({ dataCriacao: -1 });
}

async function buscarPorId(usuarioId, pedidoId) {

    if (!mongoose.isObjectIdOrHexString(pedidoId)) {
        return null;
    }

    const cliente = await buscarCliente(usuarioId);

    return Pedido.findOne({
        _id: pedidoId,
        clienteId: cliente._id
    })
        .populate('automovelId')
        .populate('agenteId', 'nome tipo');
}

async function listarAutomoveis() {

    return Automovel.find({ ativo: true })
        .sort({ marca: 1, modelo: 1 });
}

async function validarDisponibilidade(dados, pedidoId = null) {

    const automovel = await Automovel.findOne({
        _id: dados.automovelId,
        ativo: true
    });

    if (!automovel) {
        throw new Error('Automovel indisponivel.');
    }

    const filtro = {
        automovelId: dados.automovelId,

        status: {
            $in: [
                STATUS.APROVADO,
                STATUS.CONTRATO_EM_EXECUCAO
            ]
        },

        dataInicio: {
            $lt: new Date(dados.dataFim)
        },

        dataFim: {
            $gt: new Date(dados.dataInicio)
        }
    };

    if (pedidoId) {
        filtro._id = { $ne: pedidoId };
    }

    const conflito = await Pedido.exists(filtro);

    if (conflito) {
        throw new Error(
            'Automovel reservado para o periodo informado.'
        );
    }
}

async function cadastrar(usuarioId, dados) {

    const cliente = await buscarCliente(usuarioId);

    await validarDisponibilidade(dados);

    return Pedido.create({
        clienteId: cliente._id,
        automovelId: dados.automovelId,
        dataInicio: dados.dataInicio,
        dataFim: dados.dataFim,
        status: STATUS.EM_ANALISE
    });
}

async function atualizar(usuarioId, pedidoId, dados) {

    const pedido = await buscarPorId(usuarioId, pedidoId);

    if (!pedido) {
        return null;
    }

    if (pedido.status !== STATUS.EM_ANALISE) {
        throw new Error(
            'Somente pedidos em analise podem ser editados.'
        );
    }

    await validarDisponibilidade(dados, pedidoId);

    return Pedido.findOneAndUpdate(
        {
            _id: pedido._id,
            clienteId: pedido.clienteId,
            status: STATUS.EM_ANALISE
        },
        {
            $set: {
                automovelId: dados.automovelId,
                dataInicio: dados.dataInicio,
                dataFim: dados.dataFim
            }
        },
        {
            returnDocument: 'after',
            runValidators: true
        }
    );
}

async function cancelar(usuarioId, pedidoId) {

    if (!mongoose.isObjectIdOrHexString(pedidoId)) {
        return null;
    }

    const cliente = await buscarCliente(usuarioId);

    const permitidos = [
        STATUS.EM_ANALISE,
        STATUS.APROVADO
    ];

    return mongoose.connection.transaction(async sessao => {

        const pedido = await Pedido.findOne({
            _id: pedidoId,
            clienteId: cliente._id
        }).session(sessao);

        if (!pedido) {
            return null;
        }

        if (!permitidos.includes(pedido.status)) {
            throw new Error(
                'Este pedido nao pode ser cancelado.'
            );
        }

        const atualizado = await Pedido.findOneAndUpdate(
            {
                _id: pedido._id,
                clienteId: cliente._id,
                status: { $in: permitidos }
            },
            {
                $set: {
                    status: STATUS.CANCELADO
                },
                $inc: { __v: 1 }
            },
            {
                session: sessao,
                returnDocument: 'after'
            }
        );

        if (!atualizado) {
            return null;
        }

        await ContratoCredito.updateOne(
            {
                pedidoId: pedido._id,
                status: STATUS_CREDITO.ATIVO
            },
            {
                $set: {
                    status: STATUS_CREDITO.CANCELADO
                }
            },
            {
                session: sessao,
                runValidators: true
            }
        );

        return atualizado;
    });
}

module.exports = {
    listarPorCliente,
    buscarPorId,
    listarAutomoveis,
    validarDisponibilidade,
    cadastrar,
    atualizar,
    cancelar
};
