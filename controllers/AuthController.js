const Usuario = require("../models/usuario.js");
const { validationResult } = require("express-validator");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const login = (request, response) => {
  const errors = validationResult(request);
  if (!errors.isEmpty()) {
    return response.status(422).json({ errors: errors.mapped() });
  }
  Usuario.findOne({
    where: {
      correo: request.body.correo,
    },
  })
    .then((usuario) => {
      if (usuario) {
        const passwordIsValid = bcrypt.compareSync(
          request.body.contraseña,
          usuario.hash_contrasena
        );
        if (passwordIsValid) {
          const token = jwt.sign({ usuario: {
            usuario_id: usuario.usuario_id,
            nombre_mostrado: usuario.nombre_mostrado,
            correo: usuario.correo
          } }, "mi_llave_secreta", {
            expiresIn: "24h",
          });
          response.status(200).json({ message: "Login con éxito", token: token });
        } else {
          response.status(401).json({ message: "Sin autorización" });
        }
      } else {
        response.status(401).json({ message: "Sin autorización" });
      }
    })
    .catch((err) => {
      response.status(500).send("Error al consultar el dato");
    });
};

const register = (request, response) => {
  const errors = validationResult(request);
  if (!errors.isEmpty()) {
    return response.status(422).json({ errors: errors.mapped() });
  }

  const { nombre_mostrado, correo, contraseña } = request.body;
  const salt = bcrypt.genSaltSync(10);
  const hash_contrasena = bcrypt.hashSync(contraseña, salt);

  const newUser = {
    nombre_mostrado,
    correo,
    hash_contrasena,
    perfil_id: 3, // Default to standard logged-in user
  };

  Usuario.create(newUser)
    .then((newEntitie) => {
      response.status(201).json(newEntitie);
    })
    .catch((err) => {
      response.status(500).send("Error al crear");
    });
};

module.exports = {
  login,
  register,
};
