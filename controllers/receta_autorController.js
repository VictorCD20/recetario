const RecetaAutor = require('../models/receta_autor');
const { Op } = require('sequelize');

const RecetaAutorController = {
  async get(req, res) {
    try {
      if (!req.user) {
        return res.status(401).send({ message: 'Se requiere autenticación para ver asociaciones de autores' });
      }

      let queryOptions = {};
      if (req.user.perfil_id !== 1) { // Not an admin
        // For regular users, show associations where they are the author or for recipes they authored
        const Receta = require('../models/receta');
        const userRecipes = await Receta.findAll({ where: { autor_id: req.user.usuario_id }, attributes: ['receta_id'] });
        const userRecipeIds = userRecipes.map(receta => receta.receta_id);

        queryOptions.where = {
          [Op.or]: [
            { usuario_id: req.user.usuario_id },
            { receta_id: { [Op.in]: userRecipeIds } }
          ]
        };
      }

      const asociaciones = await RecetaAutor.findAll(queryOptions);
      res.send(asociaciones);
    } catch (error) {
      res.status(500).send({ message: 'Error retrieving asociaciones', error });
    }
  },

  async create(req, res) {
    try {
      if (!req.user) {
        return res.status(401).send({ message: 'Se requiere autenticación para crear asociaciones de autores' });
      }

      const { receta_id, usuario_id, rol_autor } = req.body;
      const Receta = require('../models/receta');
      const receta = await Receta.findByPk(receta_id);

      if (!receta) {
        return res.status(404).send({ message: 'Receta no encontrada' });
      }

      // Only the recipe author or an admin can add other authors
      if (receta.autor_id !== req.user.usuario_id && req.user.perfil_id !== 1) {
        return res.status(403).send({ message: 'Sin autorización para añadir autores a esta receta' });
      }

      // Optionally, validate that the usuario_id being added exists
      const Usuario = require('../models/usuario');
      const targetUser = await Usuario.findByPk(usuario_id);
      if (!targetUser) {
        return res.status(404).send({ message: 'Usuario a asociar no encontrado' });
      }

      const asociacion = await RecetaAutor.create({ receta_id, usuario_id, rol_autor });
      res.status(201).send(asociacion);
    } catch (error) {
      res.status(400).send({ message: 'Error creating asociacion', error });
    }
  },

  async destroy(req, res) {
    try {
      if (!req.user) {
        return res.status(401).send({ message: 'Se requiere autenticación para eliminar asociaciones de autores' });
      }

      const { receta_id, usuario_id } = req.body;
      const Receta = require('../models/receta');
      const receta = await Receta.findByPk(receta_id);

      if (!receta) {
        return res.status(404).send({ message: 'Receta no encontrada' });
      }

      // Only the recipe author or an admin can remove authors
      if (receta.autor_id !== req.user.usuario_id && req.user.perfil_id !== 1) {
        return res.status(403).send({ message: 'Sin autorización para eliminar autores de esta receta' });
      }

      const result = await RecetaAutor.destroy({ where: { receta_id, usuario_id } });
      if (result) {
        res.status(204).send();
      } else {
        res.status(404).send({ message: 'Asociacion not found' });
      }
    } catch (error) {
      res.status(500).send({ message: 'Error deleting asociacion', error });
    }
  }
};

module.exports = RecetaAutorController;
