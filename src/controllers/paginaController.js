
function inicio(req, res) {
    res.render('index', {
        titulo: 'Início'
    });
}

function painel(req, res) {
    res.render('painel', {
        titulo: 'Meu painel',
        usuario: req.usuario
    });
}

module.exports = {
    inicio,
    painel
};
