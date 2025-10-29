const Usuario = require('../models/usuario');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const UsuarioController = {
  async get(req, res) {
    try {
      const usuarios = await Usuario.findAll({ attributes: ['nombre_mostrado', 'correo'] });
      res.send(usuarios);
    } catch (error) {
      res.status(500).send({ message: 'Error retrieving usuarios', error });
    }
  },

  async getById(req, res) {
    try {
      const requestedUserId = parseInt(req.params.id, 10);
      let usuario;

      if (req.user && req.user.usuario_id === requestedUserId) {
        // If authenticated user requests their own profile, return all data
        usuario = await Usuario.findByPk(requestedUserId);
      } else {
        // Otherwise, return only nombre_mostrado and correo
        usuario = await Usuario.findByPk(requestedUserId, { attributes: ['nombre_mostrado', 'correo'] });
      }

      if (usuario) {
        res.send(usuario);
      } else {
        res.status(404).send({ message: 'Usuario not found' });
      }
    } catch (error) {
      res.status(500).send({ message: 'Error retrieving usuario', error });
    }
  },

  async create(req, res) {
    try {
      const { nombre_mostrado, correo, contrasena, avatar_url } = req.body;
      const hash_contrasena = await bcrypt.hash(contrasena, 8);
      const usuario = await Usuario.create({
        nombre_mostrado,
        correo,
        hash_contrasena,
        avatar_url
      });
      res.status(201).send(usuario);
    } catch (error) {
      res.status(400).send({ message: 'Error creating usuario', error });
    }
  },

  async login(req, res) {
    try {
      const { correo, contrasena } = req.body;
      const usuario = await Usuario.findOne({ where: { correo } });

      if (!usuario) {
        return res.status(404).send({ message: 'Usuario no encontrado' });
      }

      const isMatch = await bcrypt.compare(contrasena, usuario.hash_contrasena);

      if (!isMatch) {
        return res.status(401).send({ message: 'Contraseña incorrecta' });
      }

      // En un caso real, deberías usar una clave secreta más segura y guardarla en variables de entorno
      const token = jwt.sign({ id: usuario.usuario_id }, 'secretkey', { expiresIn: '1h' });

      res.send({ usuario, token });
    } catch (error) {
      res.status(500).send({ message: 'Error al intentar iniciar sesión', error });
    }
  },

  async update(req, res) {
    try {
      const usuario = await Usuario.findByPk(req.params.id);
      if (usuario) {
        await usuario.update(req.body);
        res.send(usuario);
      } else {
        res.status(404).send({ message: 'Usuario not found' });
      }
    } catch (error) {
      res.status(400).send({ message: 'Error updating usuario', error });
    }
  },

  async destroy(req, res) {
    try {
      const usuario = await Usuario.findByPk(req.params.id);
      if (usuario) {
        await usuario.destroy();
        res.status(204).send();
      } else {
        res.status(404).send({ message: 'Usuario not found' });
      }
    } catch (error) {
      res.status(500).send({ message: 'Error deleting usuario', error });
    }
  }
};

module.exports = UsuarioController;
