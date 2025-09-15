const express = require("express");
const router = express.Router();

const clientes = [
  {
    id: 1,
    nome: "Millie",
    endereco: { rua: "Rua 1", cidade: "São Paulo", estado: "SP" },
    formasPagamento: [
      { id: 1, tipo: "Crédito", numero: "**** 1234" },
      { id: 2, tipo: "Débito", numero: "**** 5678" }
    ]
  }
];

router.get("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const cliente = clientes.find(c => c.id === id);
  if (!cliente) return res.status(404).json({ error: "Cliente não encontrado" });
  res.json(cliente);
});

router.get("/:id/formas-de-pagamento", (req, res) => {
  const id = parseInt(req.params.id);
  const cliente = clientes.find(c => c.id === id);
  if (!cliente) return res.status(404).json({ error: "Cliente não encontrado" });
  res.json(cliente.formasPagamento);
});

router.get("/:id/endereco", (req, res) => {
  const id = parseInt(req.params.id);
  const cliente = clientes.find(c => c.id === id);
  if (!cliente) return res.status(404).json({ error: "Cliente não encontrado" });
  res.json(cliente.endereco);
});

module.exports = router;
