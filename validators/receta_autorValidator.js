const { check, validationResult } = require('express-validator');

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ errors: errors.array() });
  }
  next();
};

const validatorRecetaAutorCreate = [
  check('receta_id').exists().isInt(),
  check('usuario_id').exists().isInt(),
  check('rol_autor').optional().isString(),
  handleValidationErrors
];

module.exports = { validatorRecetaAutorCreate };
