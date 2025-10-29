const { check, validationResult } = require('express-validator');

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ errors: errors.array() });
  }
  next();
};

const validatorRecetaI18nCreate = [
  check('receta_id').exists().isInt(),
  check('idioma').exists().isLength({ min: 2, max: 5 }),
  check('titulo').exists().notEmpty(),
  handleValidationErrors
];

const validatorRecetaI18nUpdate = [
  check('titulo').optional().notEmpty(),
  handleValidationErrors
];

module.exports = { validatorRecetaI18nCreate, validatorRecetaI18nUpdate };
