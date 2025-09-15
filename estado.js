const express = require("express");
const router = express.Router();

const estados = [
  { id: 1, nome: "São Paulo", cidades: ["São Paulo", "Campinas", "Santos"] },
  { id: 2, nome: "Rio de Janeiro", cidades: ["Rio", "Niterói"] }
];

router.get("/", (req, res) => {
  res.json(estados.map(e => ({ id: e.id, nome: e.nome })));
});

router.get("/:id/cidade", (req, res) => {
  const id = parseInt(req.params.id);
  const estado = estados.find(e => e.id === id);
  if (!estado) return res.status(404).json({ error: "Estado não encontrado" });
  res.json(estado.cidades);
});

module.exports = router;
