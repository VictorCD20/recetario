const express = require("express");
const router = express.Router();
const RecetaIngredienteController = require("../controllers/receta_ingredienteController");
const {
  validatorRecetaIngredienteCreate,
  validatorRecetaIngredienteUpdate,
} = require("../validators/receta_ingredienteValidator");
const { authenticateAdmin, authenticateAny } = require("../middlewares/jwt");

router.get(
  "/receta_ingredientes",
  authenticateAny,
  RecetaIngredienteController.get
);
router.get(
  "/receta_ingredientes/:id",
  authenticateAny,
  RecetaIngredienteController.getById
);
router.post(
  "/receta_ingredientes",
  authenticateAny,
  validatorRecetaIngredienteCreate,
  RecetaIngredienteController.create
);
router.put(
  "/receta_ingredientes/:id",
  authenticateAny,
  validatorRecetaIngredienteUpdate,
  RecetaIngredienteController.update
);
router.delete(
  "/receta_ingredientes/:id",
  authenticateAny,
  RecetaIngredienteController.destroy
);

module.exports = router;
