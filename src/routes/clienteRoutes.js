
const express = require('express');
const controller = require('../controllers/clienteController');
const PERFIS = require('../constants/perfis');

const {
    exigirAutenticacao,
    exigirPerfil
} = require('../middlewares/authMiddleware');

const {
    validarEdicao
} = require('../validators/clienteValidator');

const router = express.Router();

router.use(
    exigirAutenticacao,
    exigirPerfil(PERFIS.CLIENTE)
);

router.get('/perfil', controller.perfil);

router.get('/editar', controller.exibirEdicao);

router.post('/editar', validarEdicao, controller.atualizar);

router.get('/excluir', controller.exibirExclusao);

router.post('/excluir', controller.excluir);

module.exports = router;
