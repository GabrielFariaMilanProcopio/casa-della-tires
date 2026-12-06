const express = require('express');
const controller = require('../controllers/paginaController');

const {
    exigirAutenticacao
} = require('../middlewares/authMiddleware');

const router = express.Router();

router.get('/', controller.inicio);

router.get(
    '/painel',
    exigirAutenticacao,
    controller.painel
);

module.exports = router;
