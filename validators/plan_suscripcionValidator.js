const { check, validationResult } = require('express-validator');

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ errors: errors.array() });
  }
  next();
};

const validatorPlanSuscripcionCreate = [
  check('nombre').exists().notEmpty(),
  check('precio').exists().isDecimal(),
  check('moneda').optional().isString().isLength({ min: 3, max: 3 }),
  check('duracion_meses').exists().isInt(),
  check('activo').optional().isBoolean(),
  handleValidationErrors
];

const validatorPlanSuscripcionUpdate = [
  check('nombre').optional().notEmpty(),
  check('precio').optional().isDecimal(),
  check('moneda').optional().isString().isLength({ min: 3, max: 3 }),
  check('duracion_meses').optional().isInt(),
  check('activo').optional().isBoolean(),
  handleValidationErrors
];

module.exports = { validatorPlanSuscripcionCreate, validatorPlanSuscripcionUpdate };
