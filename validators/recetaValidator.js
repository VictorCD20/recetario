const { check, validationResult } = require('express-validator');

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ errors: errors.array() });
  }
  next();
};

const validatorRecetaCreate = [
  check('autor_id').exists().isInt(),
  check('porciones').exists().isInt({ gt: 0 }),
  check('tiempo_preparacion').exists().isInt(),
  check('tiempo_coccion').exists().isInt(),
  check('dificultad').optional().isIn(['facil', 'media', 'dificil']),
  check('estado').optional().isIn(['borrador', 'publicada', 'archivada']),
  handleValidationErrors
];

const validatorRecetaUpdate = [
  check('autor_id').optional().isInt(),
  check('porciones').optional().isInt({ gt: 0 }),
  check('tiempo_preparacion').optional().isInt(),
  check('tiempo_coccion').optional().isInt(),
  check('dificultad').optional().isIn(['facil', 'media', 'dificil']),
  check('estado').optional().isIn(['borrador', 'publicada', 'archivada']),
  handleValidationErrors
];

module.exports = { validatorRecetaCreate, validatorRecetaUpdate };
