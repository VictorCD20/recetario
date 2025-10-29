const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Receta = require('./receta');
const Ingrediente = require('./ingrediente');
const Unidad = require('./unidad');

const RecetaIngrediente = sequelize.define('RecetaIngrediente', {
  ri_id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    unique: true
  },
  receta_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Receta,
      key: 'receta_id'
    }
  },
  ingrediente_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Ingrediente,
      key: 'ingrediente_id'
    }
  },
  unidad_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Unidad,
      key: 'unidad_id'
    }
  },
  cantidad: {
    type: DataTypes.DECIMAL(10, 3),
    allowNull: false
  },
  preparacion: {
    type: DataTypes.STRING(100)
  },
  grupo: {
    type: DataTypes.STRING(100)
  },
  orden: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
}, {
  tableName: 'receta_ingrediente',
  timestamps: false
});

Receta.belongsToMany(Ingrediente, { through: RecetaIngrediente, foreignKey: 'receta_id' });
Ingrediente.belongsToMany(Receta, { through: RecetaIngrediente, foreignKey: 'ingrediente_id' });
RecetaIngrediente.belongsTo(Unidad, { foreignKey: 'unidad_id' });

module.exports = RecetaIngrediente;
