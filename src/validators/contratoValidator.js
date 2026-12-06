
const { body } = require('express-validator');

const validarCredito = [

    body('valor')
        .isFloat({
            min: 0.01,
            max: 1000000
        })
        .withMessage(
            'Informe um valor entre 0,01 e 1.000.000.'
        )
        .bail()
        .toFloat(),

    body('prazoMeses')
        .isInt({
            min: 1,
            max: 120
        })
        .withMessage(
            'Informe um prazo entre 1 e 120 meses.'
        )
        .bail()
        .toInt()

];

const validarExecucao = [

    body('confirmacao')
        .equals('EXECUTAR')
        .withMessage(
            'Digite EXECUTAR para confirmar o contrato.'
        )

];

module.exports = {
    validarCredito,
    validarExecucao
};
