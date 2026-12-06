
const {
    validationResult,
    matchedData
} = require('express-validator');

const service = require('../services/avaliacaoService');

async function listar(req, res) {
    const pedidos = await service.listarPendentes(
        req.usuario._id
    );

    res.render('avaliacoes/listar', {
        titulo: 'Pedidos pendentes',
        pedidos,
        erros: [],
        sucesso: req.query.status === 'avaliado'
            ? 'Avaliacao registrada com sucesso!'
            : null
    });
}

async function renderizarAvaliacao(
    req, res, erros = [], status = 200
) {
    const pedido = await service.buscarPedido(
        req.usuario._id,
        req.params.id
    );

    if (!pedido) {
        return res.status(404).send(
            'Pedido indisponivel para avaliacao.'
        );
    }

    const vinculos =
        pedido.clienteId.vinculosEmpregaticios || [];

    const rendaTotal = vinculos.reduce(
        (total, vinculo) => total + vinculo.rendimento,
        0
    );

    return res.status(status).render('avaliacoes/avaliar', {
        titulo: 'Avaliacao financeira',
        pedido,
        rendaTotal,
        dados: req.body || {},
        erros,
        sucesso: null
    });
}

async function exibirAvaliacao(req, res) {
    return renderizarAvaliacao(req, res);
}

async function avaliar(req, res) {
    const resultado = validationResult(req);

    if (!resultado.isEmpty()) {
        return renderizarAvaliacao(
            req,
            res,
            resultado.array(),
            400
        );
    }

    try {
        await service.avaliar(
            req.usuario._id,
            req.params.id,
            matchedData(req)
        );

        res.redirect('/avaliacoes?status=avaliado');

    } catch (erro) {

        if (erro.code === 11000) {
            return res.status(409).send(
                'Este pedido ja foi avaliado.'
            );
        }

        if (
            erro.message ===
            'Pedido indisponivel para avaliacao.'
        ) {
            return res.status(409).send(erro.message);
        }

        const errosReserva = [
            'Automovel indisponivel.',
            'Automovel reservado para o periodo informado.'
        ];

        if (errosReserva.includes(erro.message)) {
            return renderizarAvaliacao(
                req,
                res,
                [{ msg: erro.message }],
                409
            );
        }

        throw erro;
    }
}

async function historico(req, res) {
    const avaliacoes = await service.listarHistorico(
        req.usuario._id
    );

    res.render('avaliacoes/historico', {
        titulo: 'Historico financeiro',
        avaliacoes,
        erros: [],
        sucesso: null
    });
}

module.exports = {
    listar,
    exibirAvaliacao,
    avaliar,
    historico
};
