
const {
    validationResult,
    matchedData
} = require('express-validator');

const service = require('../services/agenteService');

async function perfil(req, res) {
    const agente = await service.buscarPorUsuario(
        req.usuario._id
    );

    res.render('agentes/perfil', {
        titulo: 'Meu perfil',
        agente,
        erros: [],
        sucesso: req.query.atualizado === 'sucesso'
            ? 'Cadastro atualizado com sucesso!'
            : null
    });
}

async function exibirEdicao(req, res) {
    const agente = await service.buscarPorUsuario(
        req.usuario._id
    );

    res.render('agentes/editar', {
        titulo: 'Editar agente',
        dados: agente,
        erros: [],
        sucesso: null
    });
}

async function atualizar(req, res) {
    const resultado = validationResult(req);

    if (!resultado.isEmpty()) {
        const agente = await service.buscarPorUsuario(
            req.usuario._id
        );

        return res.status(400).render('agentes/editar', {
            titulo: 'Editar agente',
            dados: {
                ...agente.toObject(),
                nome: req.body.nome,
                endereco: req.body.endereco
            },
            erros: resultado.array(),
            sucesso: null
        });
    }

    await service.atualizar(
        req.usuario._id,
        matchedData(req)
    );

    res.redirect('/agentes/perfil?atualizado=sucesso');
}

async function exibirExclusao(req, res) {
    const agente = await service.buscarPorUsuario(
        req.usuario._id
    );

    res.render('agentes/excluir', {
        titulo: 'Desativar conta',
        agente
    });
}

async function excluir(req, res) {
    if (req.body.confirmacao !== 'DESATIVAR') {
        return res.status(400).send('Confirmacao invalida.');
    }

    await service.desativar(req.usuario._id);

    req.session.destroy(erro => {
        if (erro) {
            return res.status(500).send(
                'Erro ao encerrar sessao.'
            );
        }

        res.clearCookie('casa_della_tires.sid');
        res.redirect('/');
    });
}

module.exports = {
    perfil,
    exibirEdicao,
    atualizar,
    exibirExclusao,
    excluir
};
