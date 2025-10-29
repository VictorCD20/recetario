const { check } = require("express-validator");
const Usuario = require("../models/usuario.js");

const validatorLogin = [
  check("correo")
    .notEmpty()
    .withMessage("El campo correo es requerido")
    .isEmail()
    .withMessage("El campo correo debe ser un correo válido"),

  check("contraseña")
    .notEmpty()
    .withMessage("El campo contraseña es requerido"),
];

const validatorRegister = [
  check("nombre_mostrado")
    .notEmpty()
    .withMessage("El campo nombre es obligatorio")
    .isString()
    .withMessage("El campo nombre debe ser texto")
    .isLength({ min: 2, max: 100 })
    .withMessage("El campo debe tener entre 2 y 100 caracteres"),

  check("correo")
    .notEmpty()
    .withMessage("El campo correo es obligatorio")
    .isEmail()
    .withMessage("El campo correo debe ser un correo valido")
    .isLength({ min: 2, max: 255 })
    .withMessage("El campo correo debe tener entre 2 y 255 caracteres")
    .custom((value, { request }) => {
      return Usuario.findOne({ where: { correo: value } }).then((user) => {
        if (user) {
          throw new Error("Ya existe un usuario con este correo ");
        }
      });
    }),

  check("contraseña")
    .notEmpty()
    .withMessage("El campo contraseña es obligatorio")
    .isString()
    .withMessage("El campo contraseña debe ser texto")
    .isLength({ min: 8, max: 255 })
    .withMessage("El campo correo debe tener entre 8 y 255 caracteres"),
];

module.exports = {
  validatorLogin,
  validatorRegister,
};
