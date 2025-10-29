const RecetaCategoria = require('../models/receta_categoria');

const RecetaCategoriaController = {
  async get(req, res) {
    try {
      const asociaciones = await RecetaCategoria.findAll();
      res.send(asociaciones);
    } catch (error) {
      res.status(500).send({ message: 'Error retrieving asociaciones', error });
    }
  },

  async create(req, res) {
    try {
      const { receta_id, categoria_id } = req.body;
      const asociacion = await RecetaCategoria.create({ receta_id, categoria_id });
      res.status(201).send(asociacion);
    } catch (error) {
      res.status(400).send({ message: 'Error creating asociacion', error });
    }
  },

  async destroy(req, res) {
    try {
      const { receta_id, categoria_id } = req.body;
      const result = await RecetaCategoria.destroy({ where: { receta_id, categoria_id } });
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

module.exports = RecetaCategoriaController;
