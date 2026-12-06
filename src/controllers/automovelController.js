const { validationResult, matchedData } = require('express-validator');
const service = require('../services/automovelService');

async function renderizarFormulario(
    res, view, dados, erros = [], status = 200
) {
    const proprietarios = await service.listarProprietarios();

    return res.status(status).render(view, {
        titulo: view.endsWith('editar')
            ? 'Editar automovel'
            : 'Cadastrar automovel',
        dados,
        proprietarios,
        erros,
        sucesso: null
    });
}

async function listar(req, res) {
    const automoveis = await service.listar();

    const mensagens = {
        cadastrado: 'Automovel cadastrado com sucesso!',
        atualizado: 'Automovel atualizado com sucesso!',
        excluido: 'Automovel desativado com sucesso!'
    };

    res.render('automoveis/listar', {
        titulo: 'Automoveis',
        automoveis,
        erros: [],
        sucesso: mensagens[req.query.status] || null
    });
}

async function exibirCadastro(req, res) {
    return renderizarFormulario(
        res, 'automoveis/cadastrar', {}
    );
}

function mensagemErro(erro) {
    if (erro.code === 11000) {
        return 'Placa ou matricula ja cadastrada.';
    }

    if (erro.name === 'ValidationError') {
        return 'Verifique os dados informados.';
    }

    if ([
        'Proprietario invalido.',
        'O proprietario possui uma conta inativa.'
    ].includes(erro.message)) {
        return erro.message;
    }

    return null;
}

async function cadastrar(req, res) {
    const resultado = validationResult(req);

    if (!resultado.isEmpty()) {
        return renderizarFormulario(
            res,
            'automoveis/cadastrar',
            req.body,
            resultado.array(),
            400
        );
    }

    try {
        await service.cadastrar(matchedData(req));

        res.redirect('/automoveis?status=cadastrado');

    } catch (erro) {
        const mensagem = mensagemErro(erro);

        if (!mensagem) throw erro;

        return renderizarFormulario(
            res,
            'automoveis/cadastrar',
            req.body,
            [{ msg: mensagem }],
            400
        );
    }
}

async function exibirEdicao(req, res) {
    const automovel = await service.buscarPorId(req.params.id);

    if (!automovel) {
        return res.status(404).send('Automovel nao encontrado.');
    }

    return renderizarFormulario(
        res,
        'automoveis/editar',
        automovel
    );
}

async function atualizar(req, res) {
    const automovel = await service.buscarPorId(req.params.id);

    if (!automovel) {
        return res.status(404).send('Automovel nao encontrado.');
    }

    const resultado = validationResult(req);

    const dados = {
        ...req.body,
        _id: req.params.id
    };

    if (!resultado.isEmpty()) {
        return renderizarFormulario(
            res,
            'automoveis/editar',
            dados,
            resultado.array(),
            400
        );
    }

    try {
        const atualizado = await service.atualizar(
            req.params.id,
            matchedData(req)
        );

        if (!atualizado) {
            return res.status(404).send('Automovel nao encontrado.');
        }

        res.redirect('/automoveis?status=atualizado');

    } catch (erro) {
        const mensagem = mensagemErro(erro);

        if (!mensagem) throw erro;

        return renderizarFormulario(
            res,
            'automoveis/editar',
            dados,
            [{ msg: mensagem }],
            400
        );
    }
}

async function exibirExclusao(req, res) {
    const automovel = await service.buscarPorId(req.params.id);

    if (!automovel) {
        return res.status(404).send('Automovel nao encontrado.');
    }

    res.render('automoveis/excluir', {
        titulo: 'Desativar automovel',
        automovel
    });
}

async function excluir(req, res) {
    if (req.body.confirmacao !== 'DESATIVAR') {
        return res.status(400).send('Confirmacao invalida.');
    }

    try {
        const automovel = await service.desativar(
            req.params.id
        );

        if (!automovel) {
            return res.status(404).send(
                'Automovel nao encontrado.'
            );
        }

        return res.redirect('/automoveis?status=excluido');

    } catch (erro) {
        if (
            erro.message ===
            'Automovel possui pedidos ativos e nao pode ser desativado.'
        ) {
            const automoveis = await service.listar();

            return res.status(409).render(
                'automoveis/listar', {
                    titulo: 'Automóveis',
                    automoveis,
                    erros: [
                        'Este automóvel possui pedidos ativos e não pode ser desativado.'
                    ],
                    sucesso: null
                }
            );
        }

        throw erro;
    }
}

module.exports = {
    listar,
    exibirCadastro,
    cadastrar,
    exibirEdicao,
    atualizar,
    exibirExclusao,
    excluir
};
