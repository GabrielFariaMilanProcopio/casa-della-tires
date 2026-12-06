
const session = require('express-session');
const mongoose = require('mongoose');
const { MongoStore } = require('connect-mongo');

function configurarSessao() {
    if (!process.env.SESSION_SECRET) {
        throw new Error('SESSION_SECRET não configurada.');
    }

    return session({
        name: 'casa_della_tires.sid',
        secret: process.env.SESSION_SECRET,
        resave: false,
        saveUninitialized: false,

        store: MongoStore.create({
            clientPromise: mongoose.connection.asPromise()
                .then(conexao => conexao.getClient()),
            collectionName: 'sessions'
        }),

        cookie: {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 1000 * 60 * 60 * 8
        }
    });
}

module.exports = configurarSessao;
