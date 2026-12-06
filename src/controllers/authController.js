
const { validationResult } = require('express-validator');
const authService = require('../services/authService');

function exibirCadastro(req, res) {
    res.render('auth/cadastro', {
        erros: [],
        dados: {}
    });
}

async function cadastrar(req, res) {
    const erros = validationResult(req);

    const dados = {
        nome: req.body.nome,
        email: req.body.email,
        cpf: req.body.cpf,
        rg: req.body.rg,
        endereco: req.body.endereco,
        profissao: req.body.profissao
    };

    if (!erros.isEmpty()) {
        return res.status(400).render('auth/cadastro', {
            erros: erros.array().map(erro => erro.msg),
            dados
        });
    }

    try {
        await authService.cadastrarCliente({
            ...dados,
            senha: req.body.senha
        });

        res.redirect('/login?cadastro=sucesso');

    } catch (erro) {
        res.status(400).render('auth/cadastro', {
            erros: [
                erro.code === 11000
                    ? 'E-mail ou CPF já cadastrado.'
                    : 'Não foi possível concluir o cadastro. Verifique os dados.'
            ],
            dados
        });
    }
}

function exibirLogin(req, res) {
    res.render('auth/login', {
        erros: [],
        sucesso: req.query.cadastro === 'sucesso'
    });
}

async function entrar(req, res, next) {
    const erros = validationResult(req);

    if (!erros.isEmpty()) {
        return res.status(400).render('auth/login', {
            erros: erros.array().map(erro => erro.msg),
            sucesso: false
        });
    }

    try {
        const usuario = await authService.autenticar(
            req.body.email,
            req.body.senha
        );

        req.session.regenerate(erro => {
            if (erro) return next(erro);

            req.session.usuario = usuario;

            req.session.save(erro => {
                if (erro) return next(erro);

                res.redirect('/painel');
            });
        });

    } catch (erro) {

        console.error(
            'ERRO NA AUTENTICACAO:',
            erro.name,
            erro.code || '',
            erro.message === 'E-mail ou senha inválidos.'
                ? 'Credenciais recusadas'
                : 'Falha interna'
        );

        if (erro.message !== 'E-mail ou senha inválidos.') {
            return next(erro);
        }

        res.status(401).render('auth/login', {
            erros: [
                'Não foi possível autenticar. Verifique suas credenciais.'
            ],
            sucesso: false
        });
    }
}

function sair(req, res, next) {
    req.session.destroy(erro => {
        if (erro) return next(erro);

        res.clearCookie('casa_della_tires.sid');
        res.redirect('/login');
    });
}

module.exports = {
    exibirCadastro,
    cadastrar,
    exibirLogin,
    entrar,
    sair
};
