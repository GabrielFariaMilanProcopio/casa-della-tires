
const express = require('express');

const controller = require('../controllers/contratoController');
const creditoController = require('../controllers/creditoController');

const {
    exigirAutenticacao,
    exigirPerfil
} = require('../middlewares/authMiddleware');

const {
    validarCredito,
    validarExecucao,
    validarCancelamento,
    validarQuitacao
} = require('../validators/contratoValidator');

const PERFIS = require('../constants/perfis');

const router = express.Router();

const agente = exigirPerfil(PERFIS.AGENTE);

router.use(exigirAutenticacao);

router.get('/', controller.listar);

router.get(
    '/:id/credito',
    agente,
    controller.exibirCredito
);

router.post(
    '/:id/credito',
    agente,
    validarCredito,
    controller.concederCredito
);

router.get(
    '/:id/credito/editar',
    agente,
    creditoController.exibirEdicao
);

router.post(
    '/:id/credito/editar',
    agente,
    validarCredito,
    creditoController.atualizar
);

router.get(
    '/:id/credito/cancelar',
    agente,
    creditoController.exibirCancelamento
);

router.post(
    '/:id/credito/cancelar',
    agente,
    validarCancelamento,
    creditoController.cancelar
);

router.get(
    '/:id/credito/quitar',
    agente,
    creditoController.exibirQuitacao
);

router.post(
    '/:id/credito/quitar',
    agente,
    validarQuitacao,
    creditoController.quitar
);

router.get(
    '/:id/executar',
    agente,
    controller.exibirExecucao
);

router.post(
    '/:id/executar',
    agente,
    validarExecucao,
    controller.executar
);

router.get('/:id', controller.detalhes);

module.exports = router;
