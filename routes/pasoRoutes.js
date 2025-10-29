const express = require("express");
const router = express.Router();
const PasoController = require("../controllers/pasoController");
const {
  validatorPasoCreate,
  validatorPasoUpdate,
} = require("../validators/pasoValidator");
const { authenticateAdmin, authenticateAny } = require("../middlewares/jwt");

router.get("/pasos", PasoController.get);
router.get("/pasos/:id", PasoController.getById);
router.post("/pasos", authenticateAny, validatorPasoCreate, PasoController.create);
router.put("/pasos/:id", authenticateAny, validatorPasoUpdate, PasoController.update);
router.delete("/pasos/:id", authenticateAny, PasoController.destroy);

module.exports = router;
