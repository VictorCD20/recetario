const Resena = require('../models/resena');

const ResenaController = {
  async get(req, res) {
    try {
      const resenas = await Resena.findAll();
      res.send(resenas);
    } catch (error) {
      res.status(500).send({ message: 'Error retrieving resenas', error });
    }
  },

  async getById(req, res) {
    try {
      const resena = await Resena.findByPk(req.params.id);
      if (resena) {
        res.send(resena);
      } else {
        res.status(404).send({ message: 'Resena not found' });
      }
    } catch (error) {
      res.status(500).send({ message: 'Error retrieving resena', error });
    }
  },

  async create(req, res) {
    try {
      if (!req.user) {
        return res.status(401).send({ message: 'Se requiere autenticación para crear reseñas' });
      }

      const { receta_id, rating, comentario } = req.body;
      const Receta = require('../models/receta'); // Import Receta model here to avoid circular dependency
      const receta = await Receta.findByPk(receta_id);

      if (!receta) {
        return res.status(404).send({ message: 'Receta no encontrada' });
      }

      // Unauthenticated user cannot comment (already checked by req.user)
      // Logged-in user can comment only on public recipes
      // Premium user can comment on public and private recipes

      if (!receta.is_public && !receta.is_premium) {
        return res.status(403).send({ message: 'No se puede comentar en esta receta' });
      }

      if (receta.is_premium && !req.isPremium && req.user.perfil_id !== 1) {
        return res.status(403).send({ message: 'Solo usuarios premium pueden comentar en recetas premium' });
      }

      const resena = await Resena.create({
        receta_id,
        usuario_id: req.user.usuario_id,
        rating,
        comentario
      });
      res.status(201).send(resena);
    } catch (error) {
      res.status(400).send({ message: 'Error creating resena', error });
    }
  },

  async update(req, res) {
    try {
      if (!req.user) {
        return res.status(401).send({ message: 'Se requiere autenticación para actualizar reseñas' });
      }

      const resena = await Resena.findByPk(req.params.id);
      if (!resena) {
        return res.status(404).send({ message: 'Resena not found' });
      }

      // Only author or admin can update
      if (resena.usuario_id !== req.user.usuario_id && req.user.perfil_id !== 1) {
        return res.status(403).send({ message: 'Sin autorización para actualizar esta reseña' });
      }

      await resena.update(req.body);
      res.send(resena);
    } catch (error) {
      res.status(400).send({ message: 'Error updating resena', error });
    }
  },

  async destroy(req, res) {
    try {
      if (!req.user) {
        return res.status(401).send({ message: 'Se requiere autenticación para eliminar reseñas' });
      }

      const resena = await Resena.findByPk(req.params.id);
      if (!resena) {
        return res.status(404).send({ message: 'Resena not found' });
      }

      // Only author or admin can delete
      if (resena.usuario_id !== req.user.usuario_id && req.user.perfil_id !== 1) {
        return res.status(403).send({ message: 'Sin autorización para eliminar esta reseña' });
      }

      await resena.destroy();
      res.status(204).send();
    } catch (error) {
      res.status(500).send({ message: 'Error deleting resena', error });
    }
  }
};

module.exports = ResenaController;
