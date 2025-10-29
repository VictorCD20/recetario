const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Unidad = sequelize.define('Unidad', {
  unidad_id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    unique: true
  },
  nombre: {
    type: DataTypes.STRING(50),
    allowNull: false,
    unique: true
  },
  abreviatura: {
    type: DataTypes.STRING(20),
    allowNull: false
  },
  tipo: {
    type: DataTypes.ENUM('peso', 'volumen', 'longitud', 'unidad'), // Asumiendo valores
    allowNull: false
  },
  sistema: {
    type: DataTypes.ENUM('metrico', 'imperial'), // Asumiendo valores
    allowNull: false
  }
}, {
  tableName: 'unidad',
  timestamps: false,
  indexes: [
    {
      unique: true,
      fields: ['abreviatura', 'sistema']
    }
  ]
});

module.exports = Unidad;
