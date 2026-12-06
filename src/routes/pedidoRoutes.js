
const express = require('express');

const controller = require('../controllers/pedidoController');

const {
    exigirAutenticacao,
    exigirPerfil
} = require('../middlewares/authMiddleware');

const {
    validarPedido
} = require('../validators/pedidoValidator');

const PERFIS = require('../constants/perfis');

const router = express.Router();

router.use(exigirAutenticacao);
router.use(exigirPerfil(PERFIS.CLIENTE));

router.get('/', controller.listar);

router.get('/novo', controller.exibirCadastro);

router.post(
    '/novo',
    validarPedido,
    controller.cadastrar
);

router.get('/:id/editar', controller.exibirEdicao);

router.post(
    '/:id/editar',
    validarPedido,
    controller.atualizar
);

router.get('/:id/cancelar', controller.exibirCancelamento);

router.post('/:id/cancelar', controller.cancelar);

router.get('/:id', controller.detalhes);

module.exports = router;
