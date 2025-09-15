const express = require("express");
const router = express.Router();

const produtos = [
  { id: 1, nome: "Smartphone", preco: 2000 },
  { id: 2, nome: "Notebook", preco: 4500 },
  { id: 3, nome: "Camisa", preco: 80 },
  { id: 4, nome: "Livro de JS", preco: 50 }
];

router.get("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const produto = produtos.find(p => p.id === id);
  if (!produto) return res.status(404).json({ error: "Produto não encontrado" });
  res.json(produto);
});

module.exports = router;
