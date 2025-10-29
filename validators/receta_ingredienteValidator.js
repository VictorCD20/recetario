const { check, validationResult } = require('express-validator');

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ errors: errors.array() });
  }
  next();
};

const validatorRecetaIngredienteCreate = [
  check('receta_id').exists().isInt(),
  check('ingrediente_id').exists().isInt(),
  check('unidad_id').exists().isInt(),
  check('cantidad').exists().isDecimal(),
  check('orden').exists().isInt(),
  handleValidationErrors
];

const validatorRecetaIngredienteUpdate = [
  check('receta_id').optional().isInt(),
  check('ingrediente_id').optional().isInt(),
  check('unidad_id').optional().isInt(),
  check('cantidad').optional().isDecimal(),
  check('orden').optional().isInt(),
  handleValidationErrors
];

module.exports = { validatorRecetaIngredienteCreate, validatorRecetaIngredienteUpdate };
