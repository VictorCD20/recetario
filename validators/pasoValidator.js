const { check, validationResult } = require('express-validator');

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ errors: errors.array() });
  }
  next();
};

const validatorPasoCreate = [
  check('receta_id').exists().isInt(),
  check('orden').exists().isInt(),
  check('nota').exists().notEmpty(),
  handleValidationErrors
];

const validatorPasoUpdate = [
  check('orden').optional().isInt(),
  check('nota').optional().notEmpty(),
  handleValidationErrors
];

module.exports = { validatorPasoCreate, validatorPasoUpdate };
