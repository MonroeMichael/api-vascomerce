const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

// Importa as rotas
const categoriaRoutes = require("./routes/categoria");
const produtoRoutes = require("./routes/produto");
const clienteRoutes = require("./routes/cliente");
const pedidoRoutes = require("./routes/pedido");
const estadoRoutes = require("./routes/estado");
const tipoCartaoRoutes = require("./routes/tipoCartao");

// Usa as rotas
app.use("/categoria", categoriaRoutes);
app.use("/produto", produtoRoutes);
app.use("/cliente", clienteRoutes);
app.use("/cliente", pedidoRoutes); // rotas de pedidos são /cliente/:id/pedido
app.use("/estado", estadoRoutes);
app.use("/tipo-cartao", tipoCartaoRoutes);

// Rota raiz para teste
app.get("/", (req, res) => {
  res.json({ message: "VassCommerce API online 🚀" });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});

