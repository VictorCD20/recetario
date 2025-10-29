const { check, validationResult } = require("express-validator");

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ errors: errors.array() });
  }
  next();
};

const validatorIngredienteCreate = [
  check("nombre_canonico").exists().notEmpty(),
  check("activo").optional().isBoolean(),
  handleValidationErrors,
];

const validatorIngredienteUpdate = [
  check("nombre_canonico").optional().notEmpty(),
  check("activo").optional().isBoolean(),
  handleValidationErrors,
];

module.exports = { validatorIngredienteCreate, validatorIngredienteUpdate };
