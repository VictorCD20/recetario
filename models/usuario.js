const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Usuario = sequelize.define('Usuario', {
  usuario_id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    unique: true
  },
  correo: {
    type: DataTypes.STRING(255),
    allowNull: false,
    unique: true
  },
  hash_contrasena: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  nombre_mostrado: {
    type: DataTypes.STRING(150),
    allowNull: false
  },
  avatar_url: {
    type: DataTypes.STRING(512)
  }
}, {
  tableName: 'usuario',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at'
});

module.exports = Usuario;
