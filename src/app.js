
const express = require('express');
const path = require('path');
const helmet = require('helmet');

const configurarSessao = require('./config/session');
const protegerCSRF = require('./middlewares/csrfMiddleware');

const authRoutes = require('./routes/authRoutes');
const paginaRoutes = require('./routes/paginaRoutes');
const clienteRoutes = require('./routes/clienteRoutes');
const automovelRoutes = require('./routes/automovelRoutes');
const agenteRoutes = require('./routes/agenteRoutes');
const pedidoRoutes = require('./routes/pedidoRoutes');
const avaliacaoRoutes = require('./routes/avaliacaoRoutes');
const contratoRoutes = require('./routes/contratoRoutes');

function criarApp() {
    const app = express();

    app.use(helmet({
        contentSecurityPolicy: {
            directives: {
                upgradeInsecureRequests: null
            }
        }
    }));

    app.use(express.urlencoded({ extended: true }));
    app.use(express.json());

    app.use(express.static(
        path.join(__dirname, 'public')
    ));

    app.set('view engine', 'ejs');
    app.set('views', path.join(__dirname, 'views'));

    app.use(configurarSessao());

    app.use((req, res, next) => {
        res.locals.usuario = req.session.usuario || null;
        next();
    });

    app.use(protegerCSRF);

    app.use('/', authRoutes);
    app.use('/', paginaRoutes);
    app.use('/clientes', clienteRoutes);
    app.use('/automoveis', automovelRoutes);
    app.use('/agentes', agenteRoutes);
    app.use('/pedidos', pedidoRoutes);
    app.use('/avaliacoes', avaliacaoRoutes);
    app.use('/contratos', contratoRoutes);

    app.use((req, res) => {
        res.status(404).send('Página não encontrada.');
    });

    app.use((erro, req, res, next) => {
        console.error('Tipo do erro:', erro.name);

if (erro.name === 'ValidationError') {
    for (const [campo, detalhe] of Object.entries(erro.errors || {})) {
        console.error('Campo:', campo);
        console.error('Validacao:', detalhe.kind);
    }
}

        if (res.headersSent) {
            return next(erro);
        }

        res.status(500).send(
            'Ocorreu um erro interno no sistema.'
        );
    });

    return app;
}

module.exports = criarApp;
