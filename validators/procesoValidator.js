const { check, validationResult } = require('express-validator');

const validateProceso = [
    check('titulo').notEmpty().withMessage('Title is required'),
    check('descripcion').optional().isString().withMessage('Description must be a string'),
    check('autor').optional().isString().withMessage('Author must be a string'),
    check('imagenUrl').optional().isURL().withMessage('Image URL must be a valid URL'),
    check('metadatos').optional().isObject().withMessage('Metadata must be an object'),
    check('ingredientes').optional().isArray().withMessage('Ingredients must be an array'),
    check('instrucciones').optional().isArray().withMessage('Instructions must be an array'),
    check('nutricion').optional().isObject().withMessage('Nutrition must be an object'),
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        next();
    }
];

module.exports = { validateProceso };