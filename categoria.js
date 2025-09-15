const express = require("express");
const router = express.Router();

const categorias = [
  { id: 1, nome: "Eletrônicos" },
  { id: 2, nome: "Roupas" },
  { id: 3, nome: "Livros" }
];

const produtos = [
  { id: 1, nome: "Smartphone", categoriaId: 1 },
  { id: 2, nome: "Notebook", categoriaId: 1 },
  { id: 3, nome: "Camisa", categoriaId: 2 },
  { id: 4, nome: "Livro de JS", categoriaId: 3 }
];

router.get("/", (req, res) => {
  const { nome } = req.query;
  if (nome) {
    const resultado = categorias.filter(c =>
      c.nome.toLowerCase().includes(nome.toLowerCase())
    );
    return res.json(resultado);
  }
  res.json(categorias);
});

router.get("/:id/produto", (req, res) => {
  const idCategoria = parseInt(req.params.id);
  const resultado = produtos.filter(p => p.categoriaId === idCategoria);
  res.json(resultado);
});

module.exports = router;
