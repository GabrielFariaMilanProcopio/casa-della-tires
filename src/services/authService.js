
const bcrypt = require('bcrypt');
const mongoose = require('mongoose');
const Usuario = require('../models/Usuario');
const Cliente = require('../models/Cliente');
const PERFIS = require('../constants/perfis');

async function cadastrarCliente(dados) {
    const email = dados.email.trim().toLowerCase();

    const usuarioExistente = await Usuario.findOne({ email });

    if (usuarioExistente) {
        throw new Error('Este e-mail já está cadastrado.');
    }

    const clienteExistente = await Cliente.findOne({
        cpf: dados.cpf
    });

    if (clienteExistente) {
        throw new Error('Este CPF já está cadastrado.');
    }

    const senhaHash = await bcrypt.hash(dados.senha, 12);

    return mongoose.connection.transaction(async sessao => {
        const usuario = new Usuario({
            email,
            senhaHash,
            perfil: PERFIS.CLIENTE,
            ativo: true
        });

        await usuario.save({ session: sessao });

        const cliente = new Cliente({
            usuarioId: usuario._id,
            nome: dados.nome,
            cpf: dados.cpf,
            rg: dados.rg,
            endereco: dados.endereco,
            profissao: dados.profissao,
            vinculosEmpregaticios: []
        });

        await cliente.save({ session: sessao });

        return cliente;
    });
}

async function autenticar(email, senha) {
    const usuario = await Usuario.findOne({
        email: email.trim().toLowerCase(),
        ativo: true
    }).select('+senhaHash');

    if (!usuario) {
        throw new Error('E-mail ou senha inválidos.');
    }

    const senhaValida = await bcrypt.compare(
        senha,
        usuario.senhaHash
    );

    if (!senhaValida) {
        throw new Error('E-mail ou senha inválidos.');
    }

    return {
        id: usuario._id.toString(),
        email: usuario.email,
        perfil: usuario.perfil
    };
}

module.exports = {
    cadastrarCliente,
    autenticar
};
