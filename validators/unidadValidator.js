const { check, validationResult } = require('express-validator');

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ errors: errors.array() });
  }
  next();
};

const validatorUnidadCreate = [
  check('nombre').exists().notEmpty(),
  check('abreviatura').exists().notEmpty(),
  check('tipo').exists().isIn(['peso', 'volumen', 'longitud', 'unidad']),
  check('sistema').exists().isIn(['metrico', 'imperial']),
  handleValidationErrors
];

const validatorUnidadUpdate = [
  check('nombre').optional().notEmpty(),
  check('abreviatura').optional().notEmpty(),
  check('tipo').optional().isIn(['peso', 'volumen', 'longitud', 'unidad']),
  check('sistema').optional().isIn(['metrico', 'imperial']),
  handleValidationErrors
];

module.exports = { validatorUnidadCreate, validatorUnidadUpdate };
