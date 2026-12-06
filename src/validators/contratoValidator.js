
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

function validarConfirmacao(palavra) {

    return [
        body('confirmacao')
            .equals(palavra)
            .withMessage(
                `Digite ${palavra} para confirmar.`
            )
    ];
}

const validarExecucao =
    validarConfirmacao('EXECUTAR');

const validarCancelamento =
    validarConfirmacao('CANCELAR');

const validarQuitacao =
    validarConfirmacao('QUITAR');

module.exports = {
    validarCredito,
    validarExecucao,
    validarCancelamento,
    validarQuitacao
};
