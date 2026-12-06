const mongoose = require('mongoose');
const dns = require('node:dns');

async function conectarBanco() {
    try {
        if (!process.env.MONGO_URI) {
            throw new Error('MONGO_URI não configurada.');
        }

        dns.setServers(['8.8.8.8', '1.1.1.1']);

        await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 15000
        });

        console.log('MongoDB conectado com sucesso!');
    } catch (erro) {
        console.error('Falha na conexão com MongoDB:', erro.name);
        throw erro;
    }
}

module.exports = conectarBanco;
