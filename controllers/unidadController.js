const Unidad = require('../models/unidad');

const UnidadController = {
  async get(req, res) {
    try {
      const unidades = await Unidad.findAll();
      res.send(unidades);
    } catch (error) {
      res.status(500).send({ message: 'Error retrieving unidades', error });
    }
  },

  async getById(req, res) {
    try {
      const unidad = await Unidad.findByPk(req.params.id);
      if (unidad) {
        res.send(unidad);
      } else {
        res.status(404).send({ message: 'Unidad not found' });
      }
    } catch (error) {
      res.status(500).send({ message: 'Error retrieving unidad', error });
    }
  },

  async create(req, res) {
    try {
      const unidad = await Unidad.create(req.body);
      res.status(201).send(unidad);
    } catch (error) {
      res.status(400).send({ message: 'Error creating unidad', error });
    }
  },

  async update(req, res) {
    try {
      const unidad = await Unidad.findByPk(req.params.id);
      if (unidad) {
        await unidad.update(req.body);
        res.send(unidad);
      } else {
        res.status(404).send({ message: 'Unidad not found' });
      }
    } catch (error) {
      res.status(400).send({ message: 'Error updating unidad', error });
    }
  },

  async destroy(req, res) {
    try {
      const unidad = await Unidad.findByPk(req.params.id);
      if (unidad) {
        await unidad.destroy();
        res.status(204).send();
      } else {
        res.status(404).send({ message: 'Unidad not found' });
      }
    } catch (error) {
      res.status(500).send({ message: 'Error deleting unidad', error });
    }
  }
};

module.exports = UnidadController;
