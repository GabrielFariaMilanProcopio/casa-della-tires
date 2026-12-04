const express = require("express");
const path = require("path");
const helmet = require("helmet");

const app = express();

// Configurações de segurança
app.use(helmet());

// Processamento de dados
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Arquivos estáticos
app.use(
  express.static(path.join(__dirname, "public"))
);

// Configuração das views
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Rota inicial
app.get("/", (req, res) => {
  res.render("index");
});

// Página não encontrada
app.use((req, res) => {
  res.status(404).send("Página não encontrada.");
});

module.exports = app;