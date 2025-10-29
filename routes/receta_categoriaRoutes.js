const express = require("express");
const router = express.Router();
const RecetaCategoriaController = require("../controllers/receta_categoriaController");
const {
  validatorRecetaCategoriaCreate,
} = require("../validators/receta_categoriaValidator");
const { authenticateAdmin, authenticateAny } = require("../middlewares/jwt");

router.get("/receta_categorias", authenticateAny, RecetaCategoriaController.get);
router.post(
  "/receta_categorias",
  authenticateAny,
  validatorRecetaCategoriaCreate,
  RecetaCategoriaController.create
);
router.delete("/receta_categorias", authenticateAny, RecetaCategoriaController.destroy);

module.exports = router;
