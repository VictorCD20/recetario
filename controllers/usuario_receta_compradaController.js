const UsuarioRecetaComprada = require('../models/usuario_receta_comprada');

const UsuarioRecetaCompradaController = {
  async get(req, res) {
    try {
      if (!req.user) {
        return res.status(401).send({ message: 'Se requiere autenticación para ver compras' });
      }

      let queryOptions = {};
      if (req.user.perfil_id !== 1) { // Not an admin
        queryOptions.where = { usuario_id: req.user.usuario_id };
      }

      const compras = await UsuarioRecetaComprada.findAll(queryOptions);
      res.send(compras);
    } catch (error) {
      res.status(500).send({ message: 'Error retrieving compras', error });
    }
  },

    async getById(req, res) {
      try {
        if (!req.user) {
          return res.status(401).send({ message: 'Se requiere autenticación para ver la compra' });
        }
  
        const compra = await UsuarioRecetaComprada.findByPk(req.params.id);
        if (!compra) {
          return res.status(404).send({ message: 'Compra not found' });
        }
  
        // Only admin can see any purchase, otherwise check if it's the user's own purchase
        if (req.user.perfil_id !== 1 && compra.usuario_id !== req.user.usuario_id) {
          return res.status(403).send({ message: 'Sin autorización para ver esta compra' });
        }
  
        res.send(compra);
      } catch (error) {
        res.status(500).send({ message: 'Error retrieving compra', error });
      }
    },
  async create(req, res) {
    try {
      if (!req.user) {
        return res.status(401).send({ message: 'Se requiere autenticación para realizar una compra' });
      }

      const { receta_id, monto_pagado, moneda, id_pago_externo } = req.body;
      const Receta = require('../models/receta'); // Import Receta model here to avoid circular dependency
      const receta = await Receta.findByPk(receta_id);

      if (!receta) {
        return res.status(404).send({ message: 'Receta no encontrada' });
      }

      if (!receta.is_premium) {
        return res.status(403).send({ message: 'Esta receta no es premium y no requiere compra' });
      }

      // Check if user is the author of the recipe
      if (receta.autor_id === req.user.usuario_id) {
        return res.status(403).send({ message: 'No puedes comprar tu propia receta' });
      }

      // Check if user has already purchased this recipe
      const existingPurchase = await UsuarioRecetaComprada.findOne({
        where: { usuario_id: req.user.usuario_id, receta_id: receta.receta_id }
      });

      if (existingPurchase) {
        return res.status(409).send({ message: 'Ya has comprado esta receta' });
      }

      // Placeholder for payment processing logic
      // In a real application, you would integrate with a payment gateway here.
      // For now, we'll just validate monto_pagado against a hypothetical recipe price.
      const expectedPrice = 50; // Example price, should come from recipe or config
      if (monto_pagado < expectedPrice) {
        return res.status(400).send({ message: 'Monto pagado insuficiente' });
      }

      const compra = await UsuarioRecetaComprada.create({
        usuario_id: req.user.usuario_id,
        receta_id: receta.receta_id,
        fecha_compra: new Date(),
        monto_pagado,
        moneda,
        id_pago_externo
      });
      res.status(201).send(compra);
    } catch (error) {
      res.status(400).send({ message: 'Error creating compra', error });
    }
  },

  async update(req, res) {
    try {
      if (!req.user || req.user.perfil_id !== 1) {
        return res.status(403).send({ message: 'Sin autorización para actualizar compras' });
      }

      const compra = await UsuarioRecetaComprada.findByPk(req.params.id);
      if (!compra) {
        return res.status(404).send({ message: 'Compra not found' });
      }

      await compra.update(req.body);
      res.send(compra);
    } catch (error) {
      res.status(400).send({ message: 'Error updating compra', error });
    }
  },

  async destroy(req, res) {
    try {
      if (!req.user || req.user.perfil_id !== 1) {
        return res.status(403).send({ message: 'Sin autorización para eliminar compras' });
      }

      const compra = await UsuarioRecetaComprada.findByPk(req.params.id);
      if (compra) {
        await compra.destroy();
        res.status(204).send();
      } else {
        res.status(404).send({ message: 'Compra not found' });
      }
    } catch (error) {
      res.status(500).send({ message: 'Error deleting compra', error });
    }
  }
};

module.exports = UsuarioRecetaCompradaController;
