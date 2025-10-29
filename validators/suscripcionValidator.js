const { check, validationResult } = require('express-validator');

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ errors: errors.array() });
  }
  next();
};

const validatorSuscripcionCreate = [
  check('usuario_id').exists().isInt(),
  check('plan_id').exists().isInt(),
  check('fecha_inicio').exists().isISO8601().toDate(),
  check('fecha_fin').exists().isISO8601().toDate(),
  check('estado').optional().isString(),
  check('id_pago_externo').optional().isString(),
  handleValidationErrors
];

const validatorSuscripcionUpdate = [
  check('fecha_inicio').optional().isISO8601().toDate(),
  check('fecha_fin').optional().isISO8601().toDate(),
  check('estado').optional().isString(),
  check('id_pago_externo').optional().isString(),
  handleValidationErrors
];

module.exports = { validatorSuscripcionCreate, validatorSuscripcionUpdate };
