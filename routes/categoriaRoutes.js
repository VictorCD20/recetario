const express = require("express");
const router = express.Router();
const CategoriaController = require("../controllers/categoriaController");
const {
  validatorCategoriaCreate,
  validatorCategoriaUpdate,
} = require("../validators/categoriaValidator");
const { authenticateAdmin, authenticateAny } = require("../middlewares/jwt");

router.get("/categorias", CategoriaController.get);
router.get("/categorias/:id", CategoriaController.getById);
router.post(
  "/categorias",
  authenticateAny,
  validatorCategoriaCreate,
  CategoriaController.create
);
router.put(
  "/categorias/:id",
  authenticateAny,
  validatorCategoriaUpdate,
  CategoriaController.update
);
router.delete("/categorias/:id", authenticateAny, CategoriaController.destroy);

module.exports = router;
