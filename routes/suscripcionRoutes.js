const express = require("express");
const router = express.Router();
const SuscripcionController = require("../controllers/suscripcionController");
const {
  validatorSuscripcionCreate,
  validatorSuscripcionUpdate,
} = require("../validators/suscripcionValidator");
const { authenticateAdmin, authenticateAny } = require("../middlewares/jwt");

router.get("/suscripciones", authenticateAny, SuscripcionController.get);
router.get("/suscripciones/:id", authenticateAny, SuscripcionController.getById);
router.post(
  "/suscripciones",
  authenticateAny,
  validatorSuscripcionCreate,
  SuscripcionController.create
);
router.put(
  "/suscripciones/:id",
  authenticateAny,
  validatorSuscripcionUpdate,
  SuscripcionController.update
);
router.delete("/suscripciones/:id", authenticateAny, SuscripcionController.destroy);

module.exports = router;
