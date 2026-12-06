
const mongoose = require('mongoose');

const Pedido = require('../models/Pedido');
const Agente = require('../models/Agente');
const Automovel = require('../models/Automovel');
const AvaliacaoFinanceira = require('../models/AvaliacaoFinanceira');

const STATUS = require('../constants/statusPedido');
const DECISOES = require('../constants/decisoesAvaliacao');

async function buscarAgente(usuarioId) {
    const agente = await Agente.findOne({ usuarioId });

    if (!agente) {
        throw new Error('Agente nao encontrado.');
    }

    return agente;
}

async function listarPendentes(usuarioId) {
    await buscarAgente(usuarioId);

    return Pedido.find({
        status: STATUS.EM_ANALISE
    })
        .populate('clienteId', 'nome profissao vinculosEmpregaticios')
        .populate('automovelId')
        .sort({ dataCriacao: 1 });
}

async function buscarPedido(usuarioId, pedidoId) {
    await buscarAgente(usuarioId);

    if (!mongoose.isObjectIdOrHexString(pedidoId)) {
        return null;
    }

    return Pedido.findOne({
        _id: pedidoId,
        status: STATUS.EM_ANALISE
    })
        .populate('clienteId', 'nome profissao vinculosEmpregaticios')
        .populate('automovelId');
}

async function validarReserva(pedido, sessao) {

    // Serializa aprovacoes concorrentes do mesmo automovel.
    const automovel = await Automovel.findOneAndUpdate(
        {
            _id: pedido.automovelId,
            ativo: true
        },
        {
            $inc: { __v: 1 }
        },
        {
            session: sessao,
            returnDocument: 'after',
            timestamps: false
        }
    );

    if (!automovel) {
        throw new Error('Automovel indisponivel.');
    }

    const conflito = await Pedido.exists({
        _id: { $ne: pedido._id },
        automovelId: pedido.automovelId,
        status: {
            $in: [
                STATUS.APROVADO,
                STATUS.CONTRATO_EM_EXECUCAO
            ]
        },
        dataInicio: { $lt: pedido.dataFim },
        dataFim: { $gt: pedido.dataInicio }
    }).session(sessao);

    if (conflito) {
        throw new Error(
            'Automovel reservado para o periodo informado.'
        );
    }
}

async function avaliar(usuarioId, pedidoId, dados) {
    const agente = await buscarAgente(usuarioId);

    if (!mongoose.isObjectIdOrHexString(pedidoId)) {
        throw new Error('Pedido invalido.');
    }

    if (!Object.values(DECISOES).includes(dados.decisao)) {
        throw new Error('Decisao invalida.');
    }

    return mongoose.connection.transaction(async sessao => {

        const pedido = await Pedido.findOne({
            _id: pedidoId,
            status: STATUS.EM_ANALISE
        }).session(sessao);

        if (!pedido) {
            throw new Error(
                'Pedido indisponivel para avaliacao.'
            );
        }

        if (dados.decisao === DECISOES.APROVADO) {
            await validarReserva(pedido, sessao);
        }

        const avaliacao = new AvaliacaoFinanceira({
            pedidoId: pedido._id,
            agenteId: agente._id,
            decisao: dados.decisao,
            justificativa: dados.justificativa
        });

        await avaliacao.save({ session: sessao });

        pedido.agenteId = agente._id;

        pedido.status =
            dados.decisao === DECISOES.APROVADO
                ? STATUS.APROVADO
                : STATUS.REPROVADO;

        await pedido.save({ session: sessao });

        return avaliacao;
    });
}

async function listarHistorico(usuarioId) {
    const agente = await buscarAgente(usuarioId);

    return AvaliacaoFinanceira.find({
        agenteId: agente._id
    })
        .populate({
            path: 'pedidoId',
            populate: [
                { path: 'clienteId', select: 'nome' },
                { path: 'automovelId' }
            ]
        })
        .sort({ dataAvaliacao: -1 });
}

module.exports = {
    listarPendentes,
    buscarPedido,
    avaliar,
    listarHistorico
};
