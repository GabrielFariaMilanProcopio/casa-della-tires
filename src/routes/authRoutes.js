
const express = require('express');
const controller = require('../controllers/authController');

const {
    validarCadastro,
    validarLogin
} = require('../validators/authValidator');

const {
    exigirAutenticacao
} = require('../middlewares/authMiddleware');

const router = express.Router();

router.get('/cadastro', controller.exibirCadastro);

router.post(
    '/cadastro',
    validarCadastro,
    controller.cadastrar
);

router.get('/login', controller.exibirLogin);

router.post(
    '/login',
    validarLogin,
    controller.entrar
);

router.post(
    '/logout',
    exigirAutenticacao,
    controller.sair
);

module.exports = router;
