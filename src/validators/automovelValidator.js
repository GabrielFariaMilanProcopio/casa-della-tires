const { body } = require('express-validator');
const mongoose = require('mongoose');
const TIPOS = require('../constants/tiposProprietario');

const validarAutomovel = [

    body('marca')
        .trim()
        .isLength({ min: 2, max: 60 })
        .withMessage('Informe uma marca valida.'),

    body('modelo')
        .trim()
        .isLength({ min: 1, max: 80 })
        .withMessage('Informe um modelo valido.'),

    body('ano')
        .isInt({
            min: 1886,
            max: new Date().getFullYear() + 1
        })
        .withMessage('Informe um ano valido.')
        .toInt(),

    body('placa')
        .trim()
        .customSanitizer(valor =>
            String(valor).toUpperCase().replace(/[\s-]/g, '')
        )
        .matches(/^[A-Z]{3}[0-9][A-Z0-9][0-9]{2}$/)
        .withMessage('Informe uma placa valida.'),

    body('matricula')
        .trim()
        .isLength({ min: 1, max: 30 })
        .withMessage('Informe a matricula do automovel.'),

    body('tipoProprietario')
        .isIn(Object.values(TIPOS))
        .withMessage('Tipo de proprietario invalido.'),

    body('proprietarioId')
        .custom(valor => mongoose.isObjectIdOrHexString(valor))
        .withMessage('Selecione um proprietario valido.')
];

module.exports = { validarAutomovel };
