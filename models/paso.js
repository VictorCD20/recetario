const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Receta = require('./receta');

const Paso = sequelize.define('Paso', {
  paso_id: {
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
  orden: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  tiempo_estimado: {
    type: DataTypes.SMALLINT
  },
  nota: {
    type: DataTypes.TEXT
  }
}, {
  tableName: 'paso',
  timestamps: false // No created_at/updated_at fields in SQL
});

Receta.hasMany(Paso, { foreignKey: 'receta_id' });
Paso.belongsTo(Receta, { foreignKey: 'receta_id' });

module.exports = Paso;
