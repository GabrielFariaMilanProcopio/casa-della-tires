
const Cliente = require('../models/Cliente');
const Usuario = require('../models/Usuario');

async function buscarPorUsuario(usuarioId) {
    const cliente = await Cliente.findOne({ usuarioId });

    if (!cliente) {
        throw new Error('Cliente não encontrado.');
    }

    return cliente;
}

async function atualizar(usuarioId, dados) {
    const cliente = await buscarPorUsuario(usuarioId);

    cliente.nome = dados.nome;
    cliente.rg = dados.rg;
    cliente.endereco = dados.endereco;
    cliente.profissao = dados.profissao;
    cliente.vinculosEmpregaticios = dados.vinculosEmpregaticios;

    await cliente.save();

    return cliente;
}

async function desativar(usuarioId) {
    await buscarPorUsuario(usuarioId);

    await Usuario.updateOne(
        { _id: usuarioId, perfil: 'CLIENTE' },
        { $set: { ativo: false } }
    );
}

module.exports = {
    buscarPorUsuario,
    atualizar,
    desativar
};
