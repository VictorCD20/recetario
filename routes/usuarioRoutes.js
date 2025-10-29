const express = require("express");
const router = express.Router();
const UsuarioController = require("../controllers/usuarioController");
const {
  validatorUsuarioCreate,
  validatorUsuarioUpdate,
} = require("../validators/usuarioValidator");
const { authenticateAdmin, authenticateAny } = require("../middlewares/jwt");

router.get("/usuarios", authenticateAny, UsuarioController.get);
router.get("/usuarios/:id", authenticateAny, UsuarioController.getById);
router.post("/usuarios", validatorUsuarioCreate, UsuarioController.create);
router.put("/usuarios/:id", authenticateAny, validatorUsuarioUpdate, UsuarioController.update);
router.post("/usuarios/login", UsuarioController.login);
router.delete("/usuarios/:id", authenticateAny, UsuarioController.destroy);

module.exports = router;
