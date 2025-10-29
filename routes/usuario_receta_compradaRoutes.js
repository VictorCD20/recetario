const express = require("express");
const router = express.Router();
const UsuarioRecetaCompradaController = require("../controllers/usuario_receta_compradaController");
const {
  validatorUsuarioRecetaCompradaCreate,
  validatorUsuarioRecetaCompradaUpdate,
} = require("../validators/usuario_receta_compradaValidator");
const { authenticateAdmin, authenticateAny } = require("../middlewares/jwt");

router.get("/usuario_receta_comprada", authenticateAny, UsuarioRecetaCompradaController.get);
router.get("/usuario_receta_comprada/:id", authenticateAny, UsuarioRecetaCompradaController.getById);
router.post(
  "/usuario_receta_comprada",
  authenticateAny,
  validatorUsuarioRecetaCompradaCreate,
  UsuarioRecetaCompradaController.create
);
router.put(
  "/usuario_receta_comprada/:id",
  authenticateAny,
  validatorUsuarioRecetaCompradaUpdate,
  UsuarioRecetaCompradaController.update
);
router.delete("/usuario_receta_comprada/:id", authenticateAny, UsuarioRecetaCompradaController.destroy);

module.exports = router;
