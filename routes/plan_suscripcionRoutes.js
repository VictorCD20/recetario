const express = require("express");
const router = express.Router();
const PlanSuscripcionController = require("../controllers/plan_suscripcionController");
const {
  validatorPlanSuscripcionCreate,
  validatorPlanSuscripcionUpdate,
} = require("../validators/plan_suscripcionValidator");
const { authenticateAdmin, authenticateAny } = require("../middlewares/jwt");

router.get("/planes_suscripcion", PlanSuscripcionController.get);
router.get("/planes_suscripcion/:id", PlanSuscripcionController.getById);
router.post(
  "/planes_suscripcion",
  authenticateAny,
  validatorPlanSuscripcionCreate,
  PlanSuscripcionController.create
);
router.put(
  "/planes_suscripcion/:id",
  authenticateAny,
  validatorPlanSuscripcionUpdate,
  PlanSuscripcionController.update
);
router.delete("/planes_suscripcion/:id", authenticateAny, PlanSuscripcionController.destroy);

module.exports = router;
