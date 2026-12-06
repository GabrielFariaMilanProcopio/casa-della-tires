const express = require('express');

const controller = require('../controllers/automovelController');

const {
    exigirAutenticacao,
    exigirPerfil
} = require('../middlewares/authMiddleware');

const {
    validarAutomovel
} = require('../validators/automovelValidator');

const PERFIS = require('../constants/perfis');

const router = express.Router();

router.use(exigirAutenticacao);

router.get('/', controller.listar);

router.use(exigirPerfil(PERFIS.AGENTE));

router.get('/cadastrar', controller.exibirCadastro);

router.post(
    '/cadastrar',
    validarAutomovel,
    controller.cadastrar
);

router.get('/:id/editar', controller.exibirEdicao);

router.post(
    '/:id/editar',
    validarAutomovel,
    controller.atualizar
);

router.get('/:id/excluir', controller.exibirExclusao);

router.post('/:id/excluir', controller.excluir);

module.exports = router;
