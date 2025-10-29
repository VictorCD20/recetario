const express = require("express");
const router = express.Router();
const IngredienteController = require("../controllers/ingredienteController");
const {
  validatorIngredienteCreate,
  validatorIngredienteUpdate,
} = require("../validators/ingredienteValidator");
const { authenticateAdmin, authenticateAny } = require("../middlewares/jwt");

router.get("/ingredientes", IngredienteController.get);
router.get("/ingredientes/:id", IngredienteController.getById);
router.post(
  "/ingredientes",
  authenticateAny,
  validatorIngredienteCreate,
  IngredienteController.create
);
router.put(
  "/ingredientes/:id",
  authenticateAny,
  validatorIngredienteUpdate,
  IngredienteController.update
);
router.delete("/ingredientes/:id", authenticateAny, IngredienteController.destroy);

module.exports = router;
