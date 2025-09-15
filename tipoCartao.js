const express = require("express");
const router = express.Router();

const tiposCartao = [
  { id: 1, nome: "Crédito" },
  { id: 2, nome: "Débito" },
  { id: 3, nome: "Voucher" }
];

router.get("/", (req, res) => {
  res.json(tiposCartao);
});

module.exports = router;
