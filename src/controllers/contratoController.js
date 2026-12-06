
const {
    validationResult,
    matchedData
} = require('express-validator');

const service = require('../services/contratoService');

async function listar(req, res) {
    const pedidos = await service.listar(req.usuario);

    res.render('contratos/listar', {
        titulo: 'Contratos',
        pedidos,
        erros: [],
        sucesso: null
    });
}

async function detalhes(req, res) {
    const resultado = await service.buscarDetalhes(
        req.usuario,
        req.params.id
    );

    if (!resultado) {
        return res.status(404).send(
            'Contrato ou pedido nao encontrado.'
        );
    }

    const mensagens = {
    credito: 'Contrato de crédito registrado com sucesso!',
    executado: 'Contrato de aluguel iniciado com sucesso!',
    editar: 'Contrato de crédito atualizado com sucesso!',
    cancelar: 'Contrato de crédito cancelado com sucesso!',
    quitar: 'Contrato de crédito quitado com sucesso!'
};

    res.render('contratos/detalhes', {
        titulo: 'Detalhes do contrato',
        ...resultado,
        erros: [],
        sucesso: mensagens[req.query.status] || null
    });
}

async function renderizarFormulario(
    req, res, tipo, erros = [], status = 200
) {
    const resultado = await service.buscarDetalhes(
        req.usuario,
        req.params.id
    );

    if (!resultado) {
        return res.status(404).send(
            'Pedido nao encontrado.'
        );
    }

    const permitido = tipo === 'credito'
        ? resultado.podeConcederCredito
        : resultado.podeExecutar;

    if (!permitido) {
        return res.status(403).send(
            'Operacao nao permitida.'
        );
    }

    return res.status(status).render(
        `contratos/${tipo}`, {
            titulo: tipo === 'credito'
                ? 'Contrato de credito'
                : 'Executar aluguel',
            ...resultado,
            dados: req.body || {},
            erros,
            sucesso: null
        }
    );
}

async function exibirCredito(req, res) {
    return renderizarFormulario(req, res, 'credito');
}

async function exibirExecucao(req, res) {
    return renderizarFormulario(req, res, 'executar');
}

function erroNegocio(erro) {
    const mensagens = [
        'Somente agentes bancarios podem gerenciar credito.',
        'Somente agentes bancarios podem conceder credito.',
        'Somente agentes empresariais podem executar alugueis.',
        'Pedido invalido.',
        'Pedido indisponivel para contratacao de credito.',
        'Este pedido ja possui contrato de credito.',
        'Somente pedidos aprovados podem ser executados.',
        'Automovel indisponivel.',
        'Este pedido ja possui contrato de aluguel.'
    ];

    return mensagens.includes(erro.message);
}

async function concederCredito(req, res) {
    const resultado = validationResult(req);

    if (!resultado.isEmpty()) {
        return renderizarFormulario(
            req, res, 'credito',
            resultado.array(), 400
        );
    }

    try {
        await service.concederCredito(
            req.usuario._id,
            req.params.id,
            matchedData(req)
        );

        res.redirect(
            `/contratos/${req.params.id}?status=credito`
        );

    } catch (erro) {

        if (erro.code === 11000) {
            return res.status(409).send(
                'Contrato ja existente.'
            );
        }

        if (erroNegocio(erro)) {
            return res.status(409).send(erro.message);
        }

        throw erro;
    }
}

async function executar(req, res) {
    const resultado = validationResult(req);

    if (!resultado.isEmpty()) {
        return renderizarFormulario(
            req, res, 'executar',
            resultado.array(), 400
        );
    }

    try {
        await service.executarAluguel(
            req.usuario._id,
            req.params.id
        );

        res.redirect(
            `/contratos/${req.params.id}?status=executado`
        );

    } catch (erro) {

        if (erro.code === 11000) {
            return res.status(409).send(
                'Contrato ja existente.'
            );
        }

        if (erroNegocio(erro)) {
            return res.status(409).send(erro.message);
        }

        throw erro;
    }
}

module.exports = {
    listar,
    detalhes,
    exibirCredito,
    exibirExecucao,
    concederCredito,
    executar
};
