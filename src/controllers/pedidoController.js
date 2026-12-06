
const {
    validationResult,
    matchedData
} = require('express-validator');

const service = require('../services/pedidoService');

async function renderizarFormulario(
    res, view, dados, erros = [], status = 200
) {
    const automoveis = await service.listarAutomoveis();

    return res.status(status).render(view, {
        titulo: view.endsWith('editar')
            ? 'Editar pedido'
            : 'Novo pedido',
        dados,
        automoveis,
        erros,
        sucesso: null
    });
}

function mensagemNegocio(erro) {
    const mensagens = [
        'Automovel indisponivel.',
        'Automovel reservado para o periodo informado.',
        'Somente pedidos em analise podem ser editados.',
        'Este pedido nao pode ser cancelado.'
    ];

    return mensagens.includes(erro.message)
        ? erro.message
        : null;
}

async function listar(req, res) {
    const pedidos = await service.listarPorCliente(
        req.usuario._id
    );

    const mensagens = {
        cadastrado: 'Pedido realizado com sucesso!',
        atualizado: 'Pedido atualizado com sucesso!',
        cancelado: 'Pedido cancelado com sucesso!'
    };

    res.render('pedidos/listar', {
        titulo: 'Meus pedidos',
        pedidos,
        erros: [],
        sucesso: mensagens[req.query.status] || null
    });
}

async function exibirCadastro(req, res) {
    return renderizarFormulario(
        res,
        'pedidos/cadastrar',
        {}
    );
}

async function cadastrar(req, res) {
    const resultado = validationResult(req);

    if (!resultado.isEmpty()) {
        return renderizarFormulario(
            res,
            'pedidos/cadastrar',
            req.body,
            resultado.array(),
            400
        );
    }

    try {
        await service.cadastrar(
            req.usuario._id,
            matchedData(req)
        );

        res.redirect('/pedidos?status=cadastrado');

    } catch (erro) {
        const mensagem = mensagemNegocio(erro);

        if (!mensagem) throw erro;

        return renderizarFormulario(
            res,
            'pedidos/cadastrar',
            req.body,
            [{ msg: mensagem }],
            400
        );
    }
}

async function detalhes(req, res) {
    const pedido = await service.buscarPorId(
        req.usuario._id,
        req.params.id
    );

    if (!pedido) {
        return res.status(404).send('Pedido nao encontrado.');
    }

    res.render('pedidos/detalhes', {
        titulo: 'Detalhes do pedido',
        pedido
    });
}

async function exibirEdicao(req, res) {
    const pedido = await service.buscarPorId(
        req.usuario._id,
        req.params.id
    );

    if (!pedido) {
        return res.status(404).send('Pedido nao encontrado.');
    }

    if (pedido.status !== 'EM_ANALISE') {
        return res.status(409).send(
            'Este pedido nao pode ser editado.'
        );
    }

    return renderizarFormulario(
        res,
        'pedidos/editar',
        pedido
    );
}

async function atualizar(req, res) {
    const resultado = validationResult(req);

    const dados = {
        ...req.body,
        _id: req.params.id
    };

    if (!resultado.isEmpty()) {
        return renderizarFormulario(
            res,
            'pedidos/editar',
            dados,
            resultado.array(),
            400
        );
    }

    try {
        const pedido = await service.atualizar(
            req.usuario._id,
            req.params.id,
            matchedData(req)
        );

        if (!pedido) {
            return res.status(404).send(
                'Pedido indisponivel para edicao.'
            );
        }

        res.redirect('/pedidos?status=atualizado');

    } catch (erro) {
        const mensagem = mensagemNegocio(erro);

        if (!mensagem) throw erro;

        return renderizarFormulario(
            res,
            'pedidos/editar',
            dados,
            [{ msg: mensagem }],
            400
        );
    }
}

async function exibirCancelamento(req, res) {
    const pedido = await service.buscarPorId(
        req.usuario._id,
        req.params.id
    );

    if (!pedido) {
        return res.status(404).send('Pedido nao encontrado.');
    }

    if (!['EM_ANALISE', 'APROVADO'].includes(pedido.status)) {
        return res.status(409).send(
            'Este pedido nao pode ser cancelado.'
        );
    }

    res.render('pedidos/cancelar', {
        titulo: 'Cancelar pedido',
        pedido
    });
}

async function cancelar(req, res) {
    if (req.body.confirmacao !== 'CANCELAR') {
        return res.status(400).send('Confirmacao invalida.');
    }

    try {
        const pedido = await service.cancelar(
            req.usuario._id,
            req.params.id
        );

        if (!pedido) {
            return res.status(404).send(
                'Pedido indisponivel para cancelamento.'
            );
        }

        res.redirect('/pedidos?status=cancelado');

    } catch (erro) {
        const mensagem = mensagemNegocio(erro);

        if (!mensagem) throw erro;

        res.status(409).send(mensagem);
    }
}

module.exports = {
    listar,
    exibirCadastro,
    cadastrar,
    detalhes,
    exibirEdicao,
    atualizar,
    exibirCancelamento,
    cancelar
};
