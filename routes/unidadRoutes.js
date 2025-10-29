const express = require("express");
const router = express.Router();
const UnidadController = require("../controllers/unidadController");
const {
  validatorUnidadCreate,
  validatorUnidadUpdate,
} = require("../validators/unidadValidator");
const { authenticateAdmin, authenticateAny } = require("../middlewares/jwt");

router.get("/unidades", authenticateAny, UnidadController.get);
router.get("/unidades/:id", authenticateAny, UnidadController.getById);
router.post("/unidades", authenticateAny, validatorUnidadCreate, UnidadController.create);
router.put("/unidades/:id", authenticateAny, validatorUnidadUpdate, UnidadController.update);
router.delete("/unidades/:id", authenticateAny, UnidadController.destroy);

module.exports = router;
