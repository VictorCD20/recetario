const { check, validationResult } = require('express-validator');

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ errors: errors.array() });
  }
  next();
};

const validatorCategoriaCreate = [
  check('nombre').exists().notEmpty(),
  check('slug').exists().notEmpty(),
  check('activa').optional().isBoolean(),
  handleValidationErrors
];

const validatorCategoriaUpdate = [
  check('nombre').optional().notEmpty(),
  check('slug').optional().notEmpty(),
  check('activa').optional().isBoolean(),
  handleValidationErrors
];

module.exports = { validatorCategoriaCreate, validatorCategoriaUpdate };
