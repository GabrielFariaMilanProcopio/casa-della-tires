
const express = require('express');

const controller = require('../controllers/avaliacaoController');

const {
    exigirAutenticacao,
    exigirPerfil
} = require('../middlewares/authMiddleware');

const {
    validarAvaliacao
} = require('../validators/avaliacaoValidator');

const PERFIS = require('../constants/perfis');

const router = express.Router();

router.use(exigirAutenticacao);
router.use(exigirPerfil(PERFIS.AGENTE));

router.get('/', controller.listar);

router.get('/historico', controller.historico);

router.get('/:id/avaliar', controller.exibirAvaliacao);

router.post(
    '/:id/avaliar',
    validarAvaliacao,
    controller.avaliar
);

module.exports = router;
