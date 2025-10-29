const RecetaI18n = require('../models/receta_i18n');

const RecetaI18nController = {
  async get(req, res) {
    try {
      const recetaI18ns = await RecetaI18n.findAll();
      res.send(recetaI18ns);
    } catch (error) {
      res.status(500).send({ message: 'Error retrieving recetaI18ns', error });
    }
  },

  async getById(req, res) {
    try {
      const { receta_id, idioma } = req.params;
      const recetaI18n = await RecetaI18n.findOne({ where: { receta_id, idioma } });
      if (recetaI18n) {
        res.send(recetaI18n);
      } else {
        res.status(404).send({ message: 'RecetaI18n not found' });
      }
    } catch (error) {
      res.status(500).send({ message: 'Error retrieving recetaI18n', error });
    }
  },

  async create(req, res) {
    try {
      const recetaI18n = await RecetaI18n.create(req.body);
      res.status(201).send(recetaI18n);
    } catch (error) {
      res.status(400).send({ message: 'Error creating recetaI18n', error });
    }
  },

  async update(req, res) {
    try {
      const { receta_id, idioma } = req.params;
      const recetaI18n = await RecetaI18n.findOne({ where: { receta_id, idioma } });
      if (recetaI18n) {
        await recetaI18n.update(req.body);
        res.send(recetaI18n);
      } else {
        res.status(404).send({ message: 'RecetaI18n not found' });
      }
    } catch (error) {
      res.status(400).send({ message: 'Error updating recetaI18n', error });
    }
  },

  async destroy(req, res) {
    try {
      const { receta_id, idioma } = req.params;
      const result = await RecetaI18n.destroy({ where: { receta_id, idioma } });
      if (result) {
        res.status(204).send();
      } else {
        res.status(404).send({ message: 'RecetaI18n not found' });
      }
    } catch (error) {
      res.status(500).send({ message: 'Error deleting recetaI18n', error });
    }
  }
};

module.exports = RecetaI18nController;
