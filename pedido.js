const express = require("express");
const router = express.Router();

const pedidos = [
  { clienteId: 1, pedidos: [{ id: 101, total: 2000 }, { id: 102, total: 80 }] }
];

router.get("/:id/pedido", (req, res) => {
  const id = parseInt(req.params.id);
  const clientePedidos = pedidos.find(p => p.clienteId === id);
  if (!clientePedidos) return res.json([]);
  res.json(clientePedidos.pedidos);
});

module.exports = router;
