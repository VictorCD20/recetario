const express = require("express");
const router = express.Router();
const RecetaAutorController = require("../controllers/receta_autorController");
const {
  validatorRecetaAutorCreate,
} = require("../validators/receta_autorValidator");
const { authenticateAdmin, authenticateAny } = require("../middlewares/jwt");

router.get("/receta_autores", authenticateAny, RecetaAutorController.get);
router.post(
  "/receta_autores",
  authenticateAny,
  validatorRecetaAutorCreate,
  RecetaAutorController.create
);
router.delete("/receta_autores", authenticateAny, RecetaAutorController.destroy);

module.exports = router;
