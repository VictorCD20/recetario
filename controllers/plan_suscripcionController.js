const PlanSuscripcion = require('../models/plan_suscripcion');

const PlanSuscripcionController = {
  async get(req, res) {
    try {
      const planes = await PlanSuscripcion.findAll();
      res.send(planes);
    } catch (error) {
      res.status(500).send({ message: 'Error retrieving planes', error });
    }
  },

  async getById(req, res) {
    try {
      const plan = await PlanSuscripcion.findByPk(req.params.id);
      if (plan) {
        res.send(plan);
      } else {
        res.status(404).send({ message: 'Plan not found' });
      }
    } catch (error) {
      res.status(500).send({ message: 'Error retrieving plan', error });
    }
  },

  async create(req, res) {
    try {
      const plan = await PlanSuscripcion.create(req.body);
      res.status(201).send(plan);
    } catch (error) {
      res.status(400).send({ message: 'Error creating plan', error });
    }
  },

  async update(req, res) {
    try {
      const plan = await PlanSuscripcion.findByPk(req.params.id);
      if (plan) {
        await plan.update(req.body);
        res.send(plan);
      } else {
        res.status(404).send({ message: 'Plan not found' });
      }
    } catch (error) {
      res.status(400).send({ message: 'Error updating plan', error });
    }
  },

  async destroy(req, res) {
    try {
      const plan = await PlanSuscripcion.findByPk(req.params.id);
      if (plan) {
        await plan.destroy();
        res.status(204).send();
      } else {
        res.status(404).send({ message: 'Plan not found' });
      }
    } catch (error) {
      res.status(500).send({ message: 'Error deleting plan', error });
    }
  }
};

module.exports = PlanSuscripcionController;
