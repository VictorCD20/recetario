const Receta = require('../models/receta');
const UsuarioRecetaComprada = require('../models/usuario_receta_comprada');

const recipeAccessMiddleware = async (req, res, next) => {
  try {
    const recetaId = req.params.id;
    const receta = await Receta.findByPk(recetaId);

    if (!receta) {
      return res.status(404).send({ message: 'Receta no encontrada' });
    }

    // 1. If the recipe is public, anyone can access it
    if (receta.is_public) {
      return next();
    }

    // 2. If not public, require authentication
    if (!req.user) {
      return res.status(401).send({ message: 'Se requiere autenticación para acceder a esta receta' });
    }

    // 3. Author or Admin always have access
    if (req.user.usuario_id === receta.autor_id || req.user.perfil_id === 1) {
      return next();
    }

    // 4. If the recipe is premium
    if (receta.is_premium) {
      // Premium users have access to all premium recipes
      if (req.isPremium) {
        return next();
      }

      // Check if a non-premium user has purchased this specific premium recipe
      const hasPurchased = await UsuarioRecetaComprada.findOne({
        where: { usuario_id: req.user.usuario_id, receta_id: receta.receta_id }
      });

      if (hasPurchased) {
        return next();
      }

      // If none of the above, deny access to premium recipe
      return res.status(403).send({ message: 'Sin autorización. Esta receta es premium y no ha sido comprada.' });
    }

    // 5. If the recipe is neither public nor premium (e.g., private non-premium, which shouldn't exist based on current rules)
    // This case should ideally not be reached if is_public and is_premium cover all states.
    // For safety, deny access.
    return res.status(403).send({ message: 'Acceso denegado a esta receta' });

  } catch (error) {
    console.error('Error en recipeAccessMiddleware:', error);
    return res.status(500).send({ message: 'Ocurrió un error al verificar el acceso a la receta' });
  }
};

module.exports = recipeAccessMiddleware;
