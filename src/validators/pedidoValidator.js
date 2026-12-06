
const { body } = require('express-validator');
const mongoose = require('mongoose');

const validarPedido = [

    body('automovelId')
        .custom(valor => mongoose.isObjectIdOrHexString(valor))
        .withMessage('Selecione um automovel valido.'),

    body('dataInicio')
        .isISO8601({ strict: true })
        .withMessage('Informe uma data inicial valida.')
        .bail()
        .matches(/^\d{4}-\d{2}-\d{2}$/)
        .custom(valor => {
            const hoje = new Intl.DateTimeFormat('sv-SE', {
                timeZone: 'America/Sao_Paulo'
            }).format(new Date());

            if (valor < hoje) {
                throw new Error(
                    'A data inicial nao pode estar no passado.'
                );
            }

            return true;
        }),

    body('dataFim')
        .isISO8601({ strict: true })
        .withMessage('Informe uma data final valida.')
        .bail()
        .matches(/^\d{4}-\d{2}-\d{2}$/)
        .custom((valor, { req }) => {
            if (valor <= req.body.dataInicio) {
                throw new Error(
                    'A data final deve ser posterior a inicial.'
                );
            }

            return true;
        })

];

module.exports = { validarPedido };
