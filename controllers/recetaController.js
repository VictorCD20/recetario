const Receta = require('../models/receta');
const { Op } = require('sequelize');

const RecetaController = {
  async get(req, res) {
    try {
      let queryOptions = {};

      if (!req.user) { // Guest user
        queryOptions.where = { is_public: true };
      } else if (req.user.perfil_id === 1) { // Admin user
        // Admins can see all recipes, no additional where clause needed
      } else if (req.isPremium) { // Premium user
        queryOptions.where = {
          [Op.or]: [
            { is_public: true },
            { is_premium: true }
          ]
        };
      } else { // Logged-in user (non-premium)
        queryOptions.where = { is_public: true };
      }

      const recetas = await Receta.findAll(queryOptions);
      res.send(recetas);
    } catch (error) {
      res.status(500).send({ message: 'Error retrieving recetas', error });
    }
  },

  async getById(req, res) {
    try {
      const receta = await Receta.findByPk(req.params.id);
      if (receta) {
        res.send(receta);
      } else {
        res.status(404).send({ message: 'Receta not found' });
      }
    } catch (error) {
      res.status(500).send({ message: 'Error retrieving receta', error });
    }
  },

  async create(req, res) {
    try {
      if (!req.user) {
        return res.status(401).send({ message: 'Se requiere autenticación para crear recetas' });
      }

      const newRecetaData = { ...req.body };
      newRecetaData.autor_id = req.user.usuario_id;

      // Only admin can set is_public to false
      if (req.user.perfil_id !== 1) {
        newRecetaData.is_public = true; // Force public for non-admins
      }

      // Only premium users or admins can create premium recipes
      if (!req.isPremium && req.user.perfil_id !== 1) {
        newRecetaData.is_premium = false; // Force non-premium for non-premium users
      }

      const receta = await Receta.create(newRecetaData);
      res.status(201).send(receta);
    } catch (error) {
      res.status(400).send({ message: 'Error creating receta', error });
    }
  },

  async update(req, res) {
    try {
      if (!req.user) {
        return res.status(401).send({ message: 'Se requiere autenticación para actualizar recetas' });
      }

      const receta = await Receta.findByPk(req.params.id);
      if (!receta) {
        return res.status(404).send({ message: 'Receta not found' });
      }

      // Only author or admin can update
      if (receta.autor_id !== req.user.usuario_id && req.user.perfil_id !== 1) {
        return res.status(403).send({ message: 'Sin autorización para actualizar esta receta' });
      }

      const updatedRecetaData = { ...req.body };

      // Prevent non-admins from changing is_public to false
      if (req.user.perfil_id !== 1 && updatedRecetaData.is_public === false) {
        delete updatedRecetaData.is_public; // Ignore the attempt to set to false
      }

      // Prevent non-premium users from changing is_premium to true
      if (!req.isPremium && req.user.perfil_id !== 1 && updatedRecetaData.is_premium === true) {
        delete updatedRecetaData.is_premium; // Ignore the attempt to set to true
      }

      await receta.update(updatedRecetaData);
      res.send(receta);
    } catch (error) {
      res.status(400).send({ message: 'Error updating receta', error });
    }
  },

  async destroy(req, res) {
    try {
      if (!req.user) {
        return res.status(401).send({ message: 'Se requiere autenticación para eliminar recetas' });
      }

      const receta = await Receta.findByPk(req.params.id);
      if (!receta) {
        return res.status(404).send({ message: 'Receta not found' });
      }

      // Only author or admin can delete
      if (receta.autor_id !== req.user.usuario_id && req.user.perfil_id !== 1) {
        return res.status(403).send({ message: 'Sin autorización para eliminar esta receta' });
      }

      await receta.destroy();
      res.status(204).send();
    } catch (error) {
      res.status(500).send({ message: 'Error deleting receta', error });
    }
  }
};

module.exports = RecetaController;
