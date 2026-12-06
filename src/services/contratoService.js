
const mongoose = require('mongoose');

const Pedido = require('../models/Pedido');
const Cliente = require('../models/Cliente');
const Agente = require('../models/Agente');
const Automovel = require('../models/Automovel');
const ContratoAluguel = require('../models/ContratoAluguel');
const ContratoCredito = require('../models/ContratoCredito');

const PERFIS = require('../constants/perfis');
const TIPOS = require('../constants/tiposAgente');
const STATUS = require('../constants/statusPedido');
const STATUS_CREDITO = require('../constants/statusContratoCredito');

async function buscarAgente(usuarioId) {
    const agente = await Agente.findOne({ usuarioId });

    if (!agente) {
        throw new Error('Agente nao encontrado.');
    }

    return agente;
}

async function filtroPorUsuario(usuario) {

    if (usuario.perfil === PERFIS.CLIENTE) {

        const cliente = await Cliente.findOne({
            usuarioId: usuario._id
        });

        if (!cliente) {
            throw new Error('Cliente nao encontrado.');
        }

        return { clienteId: cliente._id };
    }

    if (usuario.perfil === PERFIS.AGENTE) {

        await buscarAgente(usuario._id);

        return {};
    }

    throw new Error('Perfil nao autorizado.');
}

async function listar(usuario) {

    const filtro = await filtroPorUsuario(usuario);

    return Pedido.find({
        ...filtro,
        status: {
            $in: [
                STATUS.APROVADO,
                STATUS.CONTRATO_EM_EXECUCAO
            ]
        }
    })
        .populate('clienteId', 'nome')
        .populate('automovelId')
        .populate('agenteId', 'nome tipo')
        .sort({ dataCriacao: -1 });
}

async function buscarDetalhes(usuario, pedidoId) {

    if (!mongoose.isObjectIdOrHexString(pedidoId)) {
        return null;
    }

    const filtro = await filtroPorUsuario(usuario);

    const pedido = await Pedido.findOne({
        ...filtro,
        _id: pedidoId,
        status: {
            $in: [
                STATUS.APROVADO,
                STATUS.CONTRATO_EM_EXECUCAO
            ]
        }
    })
        .populate('clienteId', 'nome')
        .populate('automovelId')
        .populate('agenteId', 'nome tipo');

    if (!pedido) {
        return null;
    }

    const aluguel = await ContratoAluguel.findOne({
        pedidoId
    }).populate('agenteId', 'nome tipo');

    const credito = await ContratoCredito.findOne({
        pedidoId
    }).populate('agenteId', 'nome tipo');

    const agente = usuario.perfil === PERFIS.AGENTE
        ? await buscarAgente(usuario._id)
        : null;

    return {
        pedido,
        aluguel,
        credito,
        podeConcederCredito:
            agente?.tipo === TIPOS.BANCO &&
            pedido.status === STATUS.APROVADO &&
            !credito,

        podeExecutar:
            agente?.tipo === TIPOS.EMPRESA &&
            pedido.status === STATUS.APROVADO &&
            !aluguel
    };
}

async function concederCredito(usuarioId, pedidoId, dados) {

    const agente = await buscarAgente(usuarioId);

    if (agente.tipo !== TIPOS.BANCO) {
        throw new Error(
            'Somente agentes bancarios podem conceder credito.'
        );
    }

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

async function executarAluguel(usuarioId, pedidoId) {

    const agente = await buscarAgente(usuarioId);

    if (agente.tipo !== TIPOS.EMPRESA) {
        throw new Error(
            'Somente agentes empresariais podem executar alugueis.'
        );
    }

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
                $set: {
                    status: STATUS.CONTRATO_EM_EXECUCAO
                },
                $inc: { __v: 1 }
            },
            {
                session: sessao,
                returnDocument: 'after',
                runValidators: true
            }
        );

        if (!pedido) {
            throw new Error(
                'Somente pedidos aprovados podem ser executados.'
            );
        }

        const automovel = await Automovel.findOne({
            _id: pedido.automovelId,
            ativo: true
        }).session(sessao);

        if (!automovel) {
            throw new Error('Automovel indisponivel.');
        }

        const existente = await ContratoAluguel.exists({
            pedidoId
        }).session(sessao);

        if (existente) {
            throw new Error(
                'Este pedido ja possui contrato de aluguel.'
            );
        }

        const credito = await ContratoCredito.findOne({
            pedidoId,
            status: STATUS_CREDITO.ATIVO
        }).session(sessao);

        const contrato = new ContratoAluguel({
            pedidoId: pedido._id,
            clienteId: pedido.clienteId,
            automovelId: pedido.automovelId,
            agenteId: agente._id,
            contratoCreditoId: credito?._id || null,
            dataInicio: pedido.dataInicio,
            dataFim: pedido.dataFim
        });

        await contrato.save({ session: sessao });

        return contrato;
    });
}

module.exports = {
    listar,
    buscarDetalhes,
    concederCredito,
    executarAluguel
};
