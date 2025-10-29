const express = require("express");
const router = express.Router();
const RecetaController = require("../controllers/recetaController");
const {
  validatorRecetaCreate,
  validatorRecetaUpdate,
} = require("../validators/recetaValidator");
const { authenticateAdmin, authenticateAny } = require("../middlewares/jwt");
const recipeAccessMiddleware = require("../middlewares/recipeAccessMiddleware");

router.get("/recetas", authenticateAny, RecetaController.get);
router.get("/recetas/:id", authenticateAny, recipeAccessMiddleware, RecetaController.getById);
router.post("/recetas", authenticateAny, validatorRecetaCreate, RecetaController.create);
router.put("/recetas/:id", authenticateAny, validatorRecetaUpdate, RecetaController.update);
router.delete("/recetas/:id", authenticateAny, RecetaController.destroy);

module.exports = router;
