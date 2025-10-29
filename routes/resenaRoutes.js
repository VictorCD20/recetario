const express = require("express");
const router = express.Router();
const ResenaController = require("../controllers/resenaController");
const {
  validatorResenaCreate,
  validatorResenaUpdate,
} = require("../validators/resenaValidator");
const { authenticateAdmin, authenticateAny } = require("../middlewares/jwt");

router.get("/resenas", ResenaController.get);
router.get("/resenas/:id", ResenaController.getById);
router.post("/resenas", authenticateAny, validatorResenaCreate, ResenaController.create);
router.put("/resenas/:id", authenticateAny, validatorResenaUpdate, ResenaController.update);
router.delete("/resenas/:id", authenticateAny, ResenaController.destroy);

module.exports = router;
