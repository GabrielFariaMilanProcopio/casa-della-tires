require("dotenv").config();

const app = require("./app");

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("--------------------------------");
  console.log("Sistema de Aluguel de Automóveis");
  console.log(`Servidor: http://localhost:${PORT}`);
  console.log("--------------------------------");
});