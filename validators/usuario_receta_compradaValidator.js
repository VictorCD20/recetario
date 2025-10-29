const { check, validationResult } = require('express-validator');

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ errors: errors.array() });
  }
  next();
};

const validatorUsuarioRecetaCompradaCreate = [
  check('usuario_id').exists().isInt(),
  check('receta_id').exists().isInt(),
  check('fecha_compra').exists().isISO8601().toDate(),
  check('monto_pagado').exists().isDecimal(),
  check('moneda').exists().isString().isLength({ min: 3, max: 3 }),
  check('id_pago_externo').optional().isString(),
  handleValidationErrors
];

const validatorUsuarioRecetaCompradaUpdate = [
    check('fecha_compra').optional().isISO8601().toDate(),
    check('monto_pagado').optional().isDecimal(),
    check('moneda').optional().isString().isLength({ min: 3, max: 3 }),
    check('id_pago_externo').optional().isString(),
    handleValidationErrors
];

module.exports = { validatorUsuarioRecetaCompradaCreate, validatorUsuarioRecetaCompradaUpdate };
