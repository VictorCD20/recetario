const RecetaIngrediente = require('../models/receta_ingrediente');

const RecetaIngredienteController = {
  async get(req, res) {
    try {
      const recetaIngredientes = await RecetaIngrediente.findAll();
      res.send(recetaIngredientes);
    } catch (error) {
      res.status(500).send({ message: 'Error retrieving recetaIngredientes', error });
    }
  },

  async getById(req, res) {
    try {
      const recetaIngrediente = await RecetaIngrediente.findByPk(req.params.id);
      if (recetaIngrediente) {
        res.send(recetaIngrediente);
      } else {
        res.status(404).send({ message: 'RecetaIngrediente not found' });
      }
    } catch (error) {
      res.status(500).send({ message: 'Error retrieving recetaIngrediente', error });
    }
  },

  async create(req, res) {
    try {
      const recetaIngrediente = await RecetaIngrediente.create(req.body);
      res.status(201).send(recetaIngrediente);
    } catch (error) {
      res.status(400).send({ message: 'Error creating recetaIngrediente', error });
    }
  },

  async update(req, res) {
    try {
      const recetaIngrediente = await RecetaIngrediente.findByPk(req.params.id);
      if (recetaIngrediente) {
        await recetaIngrediente.update(req.body);
        res.send(recetaIngrediente);
      } else {
        res.status(404).send({ message: 'RecetaIngrediente not found' });
      }
    } catch (error) {
      res.status(400).send({ message: 'Error updating recetaIngrediente', error });
    }
  },

  async destroy(req, res) {
    try {
      const recetaIngrediente = await RecetaIngrediente.findByPk(req.params.id);
      if (recetaIngrediente) {
        await recetaIngrediente.destroy();
        res.status(204).send();
      } else {
        res.status(404).send({ message: 'RecetaIngrediente not found' });
      }
    } catch (error) {
      res.status(500).send({ message: 'Error deleting recetaIngrediente', error });
    }
  }
};

module.exports = RecetaIngredienteController;
