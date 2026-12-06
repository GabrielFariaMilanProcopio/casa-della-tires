
const { body } = require('express-validator');

const validarEdicao = [

    body('nome')
        .isString()
        .bail()
        .trim()
        .isLength({ min: 3, max: 120 })
        .withMessage('Informe um nome valido.'),

    body('endereco')
        .isString()
        .bail()
        .trim()
        .isLength({ min: 5, max: 250 })
        .withMessage('Informe um endereco valido.')

];

module.exports = { validarEdicao };
