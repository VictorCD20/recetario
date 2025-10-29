const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Usuario = require('./usuario');
const Receta = require('./receta');

const UsuarioRecetaComprada = sequelize.define('UsuarioRecetaComprada', {
  compra_id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    unique: true
  },
  usuario_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Usuario,
      key: 'usuario_id'
    }
  },
  receta_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Receta,
      key: 'receta_id'
    }
  },
  fecha_compra: {
    type: DataTypes.DATE,
    allowNull: false
  },
  monto_pagado: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  moneda: {
    type: DataTypes.CHAR(3),
    allowNull: false
  },
  id_pago_externo: {
    type: DataTypes.STRING(255),
    allowNull: true
  }
}, {
  tableName: 'usuario_receta_comprada',
  timestamps: false,
  indexes: [
    {
      unique: true,
      fields: ['usuario_id', 'receta_id']
    }
  ]
});

Usuario.hasMany(UsuarioRecetaComprada, { foreignKey: 'usuario_id' });
UsuarioRecetaComprada.belongsTo(Usuario, { foreignKey: 'usuario_id' });
Receta.hasMany(UsuarioRecetaComprada, { foreignKey: 'receta_id' });
UsuarioRecetaComprada.belongsTo(Receta, { foreignKey: 'receta_id' });

module.exports = UsuarioRecetaComprada;
