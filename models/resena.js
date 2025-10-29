const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Receta = require('./receta');
const Usuario = require('./usuario');

const Resena = sequelize.define('Resena', {
  resena_id: {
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
  usuario_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Usuario,
      key: 'usuario_id'
    }
  },
  rating: {
    type: DataTypes.TINYINT,
    allowNull: false
  },
  comentario: {
    type: DataTypes.TEXT
  }
}, {
  tableName: 'resena',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
  indexes: [
    {
      unique: true,
      fields: ['receta_id', 'usuario_id']
    }
  ]
});

Receta.hasMany(Resena, { foreignKey: 'receta_id' });
Resena.belongsTo(Receta, { foreignKey: 'receta_id' });
Usuario.hasMany(Resena, { foreignKey: 'usuario_id' });
Resena.belongsTo(Usuario, { foreignKey: 'usuario_id' });

module.exports = Resena;
