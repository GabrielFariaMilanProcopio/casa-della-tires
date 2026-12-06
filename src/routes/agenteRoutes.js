
const express = require('express');

const controller = require('../controllers/agenteController');

const {
    exigirAutenticacao,
    exigirPerfil
} = require('../middlewares/authMiddleware');

const {
    validarEdicao
} = require('../validators/agenteValidator');

const PERFIS = require('../constants/perfis');

const router = express.Router();

router.use(exigirAutenticacao);
router.use(exigirPerfil(PERFIS.AGENTE));

router.get('/perfil', controller.perfil);

router.get('/editar', controller.exibirEdicao);

router.post(
    '/editar',
    validarEdicao,
    controller.atualizar
);

router.get('/excluir', controller.exibirExclusao);

router.post('/excluir', controller.excluir);

module.exports = router;
