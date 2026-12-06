
const { body } = require('express-validator');

const validarEdicao = [
    body('nome')
        .trim()
        .isLength({ min: 3, max: 150 })
        .withMessage('Informe um nome válido.'),

    body('rg')
        .trim()
        .notEmpty()
        .withMessage('Informe o RG.'),

    body('endereco')
        .trim()
        .notEmpty()
        .withMessage('Informe o endereço.'),

    body('profissao')
        .trim()
        .notEmpty()
        .withMessage('Informe a profissão.'),

    body('vinculosEmpregaticios')
        .optional()
        .isArray({ max: 3 })
        .withMessage('São permitidos até três vínculos.')
        .bail()
        .custom(vinculos => {
            for (const vinculo of vinculos) {
                if (!vinculo || typeof vinculo !== 'object') {
                    throw new Error('Vínculo inválido.');
                }

                const empregador = String(
                    vinculo.empregador ?? ''
                ).trim();

                const rendimento = String(
                    vinculo.rendimento ?? ''
                ).trim();

                if (!empregador && !rendimento) {
                    continue;
                }

                if (
                    !empregador ||
                    !/^\d+(\.\d{1,2})?$/.test(rendimento) ||
                    !Number.isFinite(Number(rendimento))
                ) {
                    throw new Error(
                        'Informe empregador e rendimento válido.'
                    );
                }
            }

            return true;
        })
];

module.exports = {
    validarEdicao
};
