
const mongoose = require('mongoose');

const Agente = require('../models/Agente');
const Pedido = require('../models/Pedido');
const ContratoCredito = require('../models/ContratoCredito');

const TIPOS = require('../constants/tiposAgente');
const STATUS = require('../constants/statusPedido');
const STATUS_CREDITO = require('../constants/statusContratoCredito');

async function buscarBanco(usuarioId) {

    const agente = await Agente.findOne({
        usuarioId,
        tipo: TIPOS.BANCO
    });

    if (!agente) {
        throw new Error(
            'Somente agentes bancarios podem gerenciar credito.'
        );
    }

    return agente;
}

async function buscarPorPedido(usuarioId, pedidoId) {

    const agente = await buscarBanco(usuarioId);

    if (!mongoose.isObjectIdOrHexString(pedidoId)) {
        return null;
    }

    return ContratoCredito.findOne({
        pedidoId,
        agenteId: agente._id
    })
        .populate('clienteId', 'nome')
        .populate('pedidoId');
}

async function conceder(usuarioId, pedidoId, dados) {

    const agente = await buscarBanco(usuarioId);

    if (!mongoose.isObjectIdOrHexString(pedidoId)) {
        throw new Error('Pedido invalido.');
    }

    return mongoose.connection.transaction(async sessao => {

        const pedido = await Pedido.findOneAndUpdate(
            {
                _id: pedidoId,
                status: STATUS.APROVADO
            },
            {
                $inc: { __v: 1 }
            },
            {
                session: sessao,
                returnDocument: 'after'
            }
        );

        if (!pedido) {
            throw new Error(
                'Pedido indisponivel para contratacao de credito.'
            );
        }

        const existente = await ContratoCredito.exists({
            pedidoId
        }).session(sessao);

        if (existente) {
            throw new Error(
                'Este pedido ja possui contrato de credito.'
            );
        }

        const credito = new ContratoCredito({
            pedidoId: pedido._id,
            clienteId: pedido.clienteId,
            agenteId: agente._id,
            valor: dados.valor,
            prazoMeses: dados.prazoMeses,
            status: STATUS_CREDITO.ATIVO
        });

        await credito.save({ session: sessao });

        return credito;
    });
}

async function alterarCredito(
    usuarioId,
    pedidoId,
    statusPedido,
    alteracoes
) {

    const agente = await buscarBanco(usuarioId);

    if (!mongoose.isObjectIdOrHexString(pedidoId)) {
        throw new Error('Pedido invalido.');
    }

    return mongoose.connection.transaction(async sessao => {

        const pedido = await Pedido.findOneAndUpdate(
            {
                _id: pedidoId,
                status: statusPedido
            },
            {
                $inc: { __v: 1 }
            },
            {
                session: sessao,
                returnDocument: 'after'
            }
        );

        if (!pedido) {
            throw new Error(
                'Situacao do pedido nao permite esta operacao.'
            );
        }

        const credito = await ContratoCredito.findOneAndUpdate(
            {
                pedidoId,
                agenteId: agente._id,
                status: STATUS_CREDITO.ATIVO
            },
            {
                $set: alteracoes
            },
            {
                session: sessao,
                returnDocument: 'after',
                runValidators: true
            }
        );

        if (!credito) {
            throw new Error(
                'Credito indisponivel para esta operacao.'
            );
        }

        return credito;
    });
}

async function atualizar(usuarioId, pedidoId, dados) {

    return alterarCredito(
        usuarioId,
        pedidoId,
        STATUS.APROVADO,
        {
            valor: dados.valor,
            prazoMeses: dados.prazoMeses
        }
    );
}

async function cancelar(usuarioId, pedidoId) {

    return alterarCredito(
        usuarioId,
        pedidoId,
        STATUS.APROVADO,
        {
            status: STATUS_CREDITO.CANCELADO
        }
    );
}

async function quitar(usuarioId, pedidoId) {

    return alterarCredito(
        usuarioId,
        pedidoId,
        STATUS.CONTRATO_EM_EXECUCAO,
        {
            status: STATUS_CREDITO.QUITADO
        }
    );
}

module.exports = {
    buscarPorPedido,
    conceder,
    atualizar,
    cancelar,
    quitar
};
