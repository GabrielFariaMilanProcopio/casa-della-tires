
const { body } = require('express-validator');

const DECISOES = require('../constants/decisoesAvaliacao');

const validarAvaliacao = [

    body('decisao')
        .isIn(Object.values(DECISOES))
        .withMessage('Selecione uma decisao valida.'),

    body('justificativa')
        .isString()
        .bail()
        .trim()
        .isLength({
            min: 10,
            max: 1000
        })
        .withMessage(
            'A justificativa deve possuir entre 10 e 1000 caracteres.'
        )

];

module.exports = { validarAvaliacao };
