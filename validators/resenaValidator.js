const { check, validationResult } = require('express-validator');

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ errors: errors.array() });
  }
  next();
};

const validatorResenaCreate = [
  check('receta_id').exists().isInt(),
  check('usuario_id').exists().isInt(),
  check('rating').exists().isInt({ min: 1, max: 5 }),
  check('comentario').optional().notEmpty(),
  handleValidationErrors
];

const validatorResenaUpdate = [
  check('rating').optional().isInt({ min: 1, max: 5 }),
  check('comentario').optional().notEmpty(),
  handleValidationErrors
];

module.exports = { validatorResenaCreate, validatorResenaUpdate };
