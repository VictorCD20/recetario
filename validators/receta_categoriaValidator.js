const { check, validationResult } = require('express-validator');

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ errors: errors.array() });
  }
  next();
};

const validatorRecetaCategoriaCreate = [
  check('receta_id').exists().isInt(),
  check('categoria_id').exists().isInt(),
  handleValidationErrors
];


module.exports = { validatorRecetaCategoriaCreate };
