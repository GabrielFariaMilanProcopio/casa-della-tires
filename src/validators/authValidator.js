
const { body } = require('express-validator');

function cpfValido(cpf) {
    if (!/^\d{11}$/.test(cpf)) return false;
    if (/^(\d)\1{10}$/.test(cpf)) return false;

    for (let tamanho = 9; tamanho <= 10; tamanho++) {
        let soma = 0;

        for (let i = 0; i < tamanho; i++) {
            soma += Number(cpf[i]) * (tamanho + 1 - i);
        }

        let digito = (soma * 10) % 11;

        if (digito === 10) digito = 0;

        if (digito !== Number(cpf[tamanho])) {
            return false;
        }
    }

    return true;
}

const validarCadastro = [
    body('nome')
        .trim()
        .isLength({ min: 3 })
        .withMessage('Informe um nome válido.'),

    body('email')
        .trim()
        .isEmail()
        .withMessage('Informe um e-mail válido.'),

    body('senha')
        .isString()
        .isLength({ min: 8, max: 72 })
        .withMessage('A senha deve possuir entre 8 e 72 caracteres.')
        .custom(senha => Buffer.byteLength(senha, 'utf8') <= 72)
        .withMessage('A senha excede o limite permitido.'),

    body('confirmarSenha')
        .custom((valor, { req }) => valor === req.body.senha)
        .withMessage('As senhas não coincidem.'),

    body('cpf')
        .customSanitizer(valor => String(valor || '').replace(/\D/g, ''))
        .custom(cpfValido)
        .withMessage('Informe um CPF válido.'),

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
        .withMessage('Informe a profissão.')
];

const validarLogin = [
    body('email')
        .trim()
        .isEmail()
        .withMessage('Informe um e-mail válido.'),

    body('senha')
        .isString()
        .notEmpty()
        .withMessage('Informe a senha.')
];

module.exports = {
    validarCadastro,
    validarLogin,
    cpfValido
};
