const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Receta = require('./receta');
const Categoria = require('./categoria');

const RecetaCategoria = sequelize.define('RecetaCategoria', {
  receta_id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    references: {
      model: Receta,
      key: 'receta_id'
    }
  },
  categoria_id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    references: {
      model: Categoria,
      key: 'categoria_id'
    }
  }
}, {
  tableName: 'receta_categoria',
  timestamps: false
});

Receta.belongsToMany(Categoria, { through: RecetaCategoria, foreignKey: 'receta_id' });
Categoria.belongsToMany(Receta, { through: RecetaCategoria, foreignKey: 'categoria_id' });

module.exports = RecetaCategoria;
