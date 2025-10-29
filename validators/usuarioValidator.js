const { check, validationResult } = require('express-validator');

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ errors: errors.array() });
  }
  next();
};

const validatorUsuarioCreate = [
  check('correo')
    .exists().withMessage('Email is required')
    .isEmail().withMessage('Must be a valid email'),
  check('hash_contrasena')
    .exists().withMessage('Password is required')
    .isLength({ min: 8 }).withMessage('Password must be at least 8 characters long'),
  check('nombre_mostrado')
    .exists().withMessage('Display name is required')
    .notEmpty().withMessage('Display name cannot be empty'),
  handleValidationErrors
];

const validatorUsuarioUpdate = [
  check('correo')
    .optional()
    .isEmail().withMessage('Must be a valid email'),
  check('hash_contrasena')
    .optional()
    .isLength({ min: 8 }).withMessage('Password must be at least 8 characters long'),
  check('nombre_mostrado')
    .optional()
    .notEmpty().withMessage('Display name cannot be empty'),
  handleValidationErrors
];

module.exports = { validatorUsuarioCreate, validatorUsuarioUpdate };
