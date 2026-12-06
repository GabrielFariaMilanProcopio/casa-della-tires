
const {
    validationResult,
    matchedData
} = require('express-validator');

const service = require('../services/creditoService');
const contratoService = require('../services/contratoService');

const OPERACOES = {
    editar: {
        view: 'editarCredito',
        titulo: 'Editar contrato de crédito',
        permissao: 'podeEditarCredito',
        executar: service.atualizar
    },

    cancelar: {
        view: 'cancelarCredito',
        titulo: 'Cancelar contrato de crédito',
        permissao: 'podeCancelarCredito',
        executar: service.cancelar
    },

    quitar: {
        view: 'quitarCredito',
        titulo: 'Quitar contrato de crédito',
        permissao: 'podeQuitarCredito',
        executar: service.quitar
    }
};

async function renderizar(
    req, res, tipo, erros = [], status = 200
) {

    const operacao = OPERACOES[tipo];

    const resultado = await contratoService.buscarDetalhes(
        req.usuario,
        req.params.id
    );

    if (!resultado) {
        return res.status(404).send(
            'Contrato nao encontrado.'
        );
    }

    if (!resultado[operacao.permissao]) {
        return res.status(403).send(
            'Operacao nao permitida.'
        );
    }

    return res.status(status).render(
        `contratos/${operacao.view}`,
        {
            titulo: operacao.titulo,
            ...resultado,

            dados: req.method === 'POST'
                ? req.body
                : resultado.credito,

            erros,
            sucesso: null
        }
    );
}

async function processar(req, res, tipo) {

    const operacao = OPERACOES[tipo];

    const detalhes = await contratoService.buscarDetalhes(
        req.usuario,
        req.params.id
    );

    if (!detalhes) {
        return res.status(404).send(
            'Contrato nao encontrado.'
        );
    }

    if (!detalhes[operacao.permissao]) {
        return res.status(403).send(
            'Operacao nao permitida.'
        );
    }

    const resultado = validationResult(req);

    if (!resultado.isEmpty()) {
        return renderizar(
            req,
            res,
            tipo,
            resultado.array(),
            400
        );
    }

    try {

        await operacao.executar(
            req.usuario._id,
            req.params.id,
            matchedData(req)
        );

        return res.redirect(
            `/contratos/${req.params.id}?status=${tipo}`
        );

    } catch (erro) {

        const mensagens = [
            'Pedido invalido.',
            'Situacao do pedido nao permite esta operacao.',
            'Credito indisponivel para esta operacao.',
            'Somente agentes bancarios podem gerenciar credito.'
        ];

        if (mensagens.includes(erro.message)) {
            return res.status(409).send(erro.message);
        }

        throw erro;
    }
}

module.exports = {

    exibirEdicao: (req, res) =>
        renderizar(req, res, 'editar'),

    atualizar: (req, res) =>
        processar(req, res, 'editar'),

    exibirCancelamento: (req, res) =>
        renderizar(req, res, 'cancelar'),

    cancelar: (req, res) =>
        processar(req, res, 'cancelar'),

    exibirQuitacao: (req, res) =>
        renderizar(req, res, 'quitar'),

    quitar: (req, res) =>
        processar(req, res, 'quitar')
};
