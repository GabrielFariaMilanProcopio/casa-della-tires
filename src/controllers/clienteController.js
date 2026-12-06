
const { validationResult } = require('express-validator');
const clienteService = require('../services/clienteService');

async function perfil(req, res, next) {
    try {
        const cliente = await clienteService.buscarPorUsuario(
            req.usuario._id
        );

        res.render('clientes/perfil', {
            titulo: 'Meu cadastro',
            cliente,
            sucesso: req.query.atualizado === 'sucesso'
                ? 'Cadastro atualizado com sucesso!'
                : false
        });
    } catch (erro) {
        next(erro);
    }
}

async function exibirEdicao(req, res, next) {
    try {
        const cliente = await clienteService.buscarPorUsuario(
            req.usuario._id
        );

        res.render('clientes/editar', {
            titulo: 'Editar cadastro',
            cliente,
            erros: []
        });
    } catch (erro) {
        next(erro);
    }
}

async function atualizar(req, res, next) {
    try {
        const erros = validationResult(req);

        if (!erros.isEmpty()) {
            const cliente = await clienteService.buscarPorUsuario(
                req.usuario._id
            );

            return res.status(400).render('clientes/editar', {
                titulo: 'Editar cadastro',
                cliente,
                erros: erros.array().map(erro => erro.msg)
            });
        }

        const vinculos = (req.body.vinculosEmpregaticios || [])
    .filter(vinculo =>
        String(vinculo.empregador ?? '').trim()
    )
    .map(vinculo => ({
        empregador: String(vinculo.empregador).trim(),
        rendimento: Number(vinculo.rendimento)
    }));

        await clienteService.atualizar(req.usuario._id, {
            nome: req.body.nome,
            rg: req.body.rg,
            endereco: req.body.endereco,
            profissao: req.body.profissao,
            vinculosEmpregaticios: vinculos
        });

        res.redirect('/clientes/perfil?atualizado=sucesso');

    } catch (erro) {
        next(erro);
    }
}

function exibirExclusao(req, res) {
    res.render('clientes/excluir', {
        titulo: 'Desativar cadastro'
    });
}

async function excluir(req, res, next) {
    try {
        if (req.body.confirmacao !== 'DESATIVAR') {
            return res.status(400).send(
                'Confirmação de desativação inválida.'
            );
        }

        await clienteService.desativar(req.usuario._id);

        req.session.destroy(erro => {
            if (erro) return next(erro);

            res.clearCookie('casa_della_tires.sid');
            res.redirect('/');
        });

    } catch (erro) {
        next(erro);
    }
}

module.exports = {
    perfil,
    exibirEdicao,
    atualizar,
    exibirExclusao,
    excluir
};
