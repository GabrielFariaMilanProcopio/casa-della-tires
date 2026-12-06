
const Usuario = require('../models/Usuario');

async function exigirAutenticacao(req, res, next) {
    try {
        if (!req.session.usuario) {
            return res.redirect('/login');
        }

        const usuario = await Usuario.findById(
            req.session.usuario.id
        );

        if (!usuario || !usuario.ativo) {
            return req.session.destroy(() => {
                res.redirect('/login');
            });
        }

        req.usuario = usuario;

        next();
    } catch (erro) {
        next(erro);
    }
}

function exigirPerfil(...perfisPermitidos) {
    return function(req, res, next) {
        if (!req.usuario) {
            return res.redirect('/login');
        }

        if (!perfisPermitidos.includes(req.usuario.perfil)) {
            return res.status(403).send('Acesso não autorizado.');
        }

        next();
    };
}

module.exports = {
    exigirAutenticacao,
    exigirPerfil
};
