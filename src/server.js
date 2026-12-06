
require('dotenv').config();

const criarApp = require('./app');
const conectarBanco = require('./config/database');

const Usuario = require('./models/Usuario');
const Cliente = require('./models/Cliente');

const PORT = process.env.PORT || 3000;

async function iniciarServidor() {
    try {
        await conectarBanco();

        await Promise.all([
            Usuario.init(),
            Cliente.init()
        ]);

        const app = criarApp();

        app.listen(PORT, () => {
            console.log('--------------------------------');
            console.log('Casa Della Tires');
            console.log(`Servidor: http://localhost:${PORT}`);
            console.log('--------------------------------');
        });

    } catch (erro) {
        console.error(
            'Não foi possível iniciar o sistema:',
            erro.name,
            erro.code || ''
        );

        process.exit(1);
    }
}

iniciarServidor();
