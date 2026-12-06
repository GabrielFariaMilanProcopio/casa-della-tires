
const crypto = require('node:crypto');

function protegerCSRF(req, res, next) {
    if (!req.session.csrfToken) {
        req.session.csrfToken = crypto
            .randomBytes(32)
            .toString('hex');
    }

    res.locals.csrfToken = req.session.csrfToken;

    const metodosSeguros = ['GET', 'HEAD', 'OPTIONS'];

    if (metodosSeguros.includes(req.method)) {
        return next();
    }

    const recebido = req.body?._csrf;
    const esperado = req.session.csrfToken;

    if (
        typeof recebido !== 'string' ||
        recebido.length !== esperado.length ||
        !/^[a-f0-9]{64}$/.test(recebido) ||
        !crypto.timingSafeEqual(
            Buffer.from(recebido),
            Buffer.from(esperado)
        )
    ) {
        return res.status(403).send(
            'Requisição inválida. Atualize a página e tente novamente.'
        );
    }

    next();
}

module.exports = protegerCSRF;
