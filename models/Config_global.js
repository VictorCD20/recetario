const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const ConfigGlobal = sequelize.define('ConfigGlobal', {
  config_key: {
    type: DataTypes.STRING(255),
    primaryKey: true,
    allowNull: false,
    unique: true
  },
  config_value: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false
  }
}, {
  tableName: 'Config_global',
  timestamps: false
});

module.exports = ConfigGlobal;
