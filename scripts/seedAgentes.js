
require('dotenv').config();

const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const conectarBanco = require('../src/config/database');
const Usuario = require('../src/models/Usuario');
const Agente = require('../src/models/Agente');
const PERFIS = require('../src/constants/perfis');
const TIPOS_AGENTE = require('../src/constants/tiposAgente');

const agentes = [
    {
        nome: 'Casa Della Tires Locadora',
        email: 'empresa@example.com',
        cnpj: '11222333000181',
        endereco: 'Belo Horizonte, MG',
        tipo: TIPOS_AGENTE.EMPRESA
    },
    {
        nome: 'Banco Della Italia',
        email: 'banco@example.com',
        cnpj: '12345678000195',
        endereco: 'Belo Horizonte, MG',
        tipo: TIPOS_AGENTE.BANCO
    }
];

async function cadastrarAgente(dados, senhaHash) {
    const existente = await Usuario.findOne({
        email: dados.email
    });

    if (existente) {
        console.log(`Usuario ja existente: ${dados.email}`);
        return;
    }

    await mongoose.connection.transaction(async sessao => {
        const usuario = new Usuario({
            email: dados.email,
            senhaHash,
            perfil: PERFIS.AGENTE,
            ativo: true
        });

        await usuario.save({ session: sessao });

        const agente = new Agente({
            usuarioId: usuario._id,
            nome: dados.nome,
            cnpj: dados.cnpj,
            endereco: dados.endereco,
            tipo: dados.tipo
        });

        await agente.save({ session: sessao });
    });

    console.log(`Agente cadastrado: ${dados.nome}`);
}

async function executar() {
    try {
        if (process.env.NODE_ENV === 'production') {
            throw new Error('Seed permitido apenas em desenvolvimento.');
        }

        const senha = process.env.SEED_AGENT_PASSWORD;

        if (!senha || senha.length < 12) {
            throw new Error(
                'Configure SEED_AGENT_PASSWORD com pelo menos 12 caracteres.'
            );
        }

        await conectarBanco();

        const senhaHash = await bcrypt.hash(senha, 12);

        for (const agente of agentes) {
            await cadastrarAgente(agente, senhaHash);
        }

        console.log('Cadastro inicial de agentes concluido.');

    } catch (erro) {
        console.error('Falha no seed:', erro.message);
        process.exitCode = 1;

    } finally {
        await mongoose.disconnect();
    }
}

executar();
