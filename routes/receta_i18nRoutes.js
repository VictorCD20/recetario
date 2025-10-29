const express = require("express");
const router = express.Router();
const RecetaI18nController = require("../controllers/receta_i18nController");
const {
  validatorRecetaI18nCreate,
  validatorRecetaI18nUpdate,
} = require("../validators/receta_i18nValidator");
const { authenticateAdmin, authenticateAny } = require("../middlewares/jwt");

router.get("/receta_i18ns", authenticateAny, RecetaI18nController.get);
router.get(
  "/receta_i18ns/:receta_id/:idioma",
  authenticateAny,
  RecetaI18nController.getById
);
router.post(
  "/receta_i18ns",
  authenticateAny,
  validatorRecetaI18nCreate,
  RecetaI18nController.create
);
router.put(
  "/receta_i18ns/:receta_id/:idioma",
  authenticateAny,
  validatorRecetaI18nUpdate,
  RecetaI18nController.update
);
router.delete(
  "/receta_i18ns/:receta_id/:idioma",
  authenticateAny,
  RecetaI18nController.destroy
);

module.exports = router;
