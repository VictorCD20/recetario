const Suscripcion = require('../models/suscripcion');

const SuscripcionController = {
  async get(req, res) {
    try {
      const suscripciones = await Suscripcion.findAll();
      res.send(suscripciones);
    } catch (error) {
      res.status(500).send({ message: 'Error retrieving suscripciones', error });
    }
  },

  async getById(req, res) {
    try {
      const suscripcion = await Suscripcion.findByPk(req.params.id);
      if (suscripcion) {
        res.send(suscripcion);
      } else {
        res.status(404).send({ message: 'Suscripcion not found' });
      }
    } catch (error) {
      res.status(500).send({ message: 'Error retrieving suscripcion', error });
    }
  },

  async create(req, res) {
    try {
      const suscripcion = await Suscripcion.create(req.body);
      res.status(201).send(suscripcion);
    } catch (error) {
      res.status(400).send({ message: 'Error creating suscripcion', error });
    }
  },

  async update(req, res) {
    try {
      const suscripcion = await Suscripcion.findByPk(req.params.id);
      if (suscripcion) {
        await suscripcion.update(req.body);
        res.send(suscripcion);
      } else {
        res.status(404).send({ message: 'Suscripcion not found' });
      }
    } catch (error) {
      res.status(400).send({ message: 'Error updating suscripcion', error });
    }
  },

  async destroy(req, res) {
    try {
      const suscripcion = await Suscripcion.findByPk(req.params.id);
      if (suscripcion) {
        await suscripcion.destroy();
        res.status(204).send();
      } else {
        res.status(404).send({ message: 'Suscripcion not found' });
      }
    } catch (error) {
      res.status(500).send({ message: 'Error deleting suscripcion', error });
    }
  }
};

module.exports = SuscripcionController;
