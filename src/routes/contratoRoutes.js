
const express = require('express');

const controller = require('../controllers/contratoController');

const {
    exigirAutenticacao,
    exigirPerfil
} = require('../middlewares/authMiddleware');

const {
    validarCredito,
    validarExecucao
} = require('../validators/contratoValidator');

const PERFIS = require('../constants/perfis');

const router = express.Router();

router.use(exigirAutenticacao);

router.get('/', controller.listar);

router.get(
    '/:id/credito',
    exigirPerfil(PERFIS.AGENTE),
    controller.exibirCredito
);

router.post(
    '/:id/credito',
    exigirPerfil(PERFIS.AGENTE),
    validarCredito,
    controller.concederCredito
);

router.get(
    '/:id/executar',
    exigirPerfil(PERFIS.AGENTE),
    controller.exibirExecucao
);

router.post(
    '/:id/executar',
    exigirPerfil(PERFIS.AGENTE),
    validarExecucao,
    controller.executar
);

router.get('/:id', controller.detalhes);

module.exports = router;
