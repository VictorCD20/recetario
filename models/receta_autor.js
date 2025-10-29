const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Receta = require('./receta');
const Usuario = require('./usuario');

const RecetaAutor = sequelize.define('RecetaAutor', {
  receta_id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    references: {
      model: Receta,
      key: 'receta_id'
    }
  },
  usuario_id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    references: {
      model: Usuario,
      key: 'usuario_id'
    }
  },
  rol_autor: {
    type: DataTypes.STRING(100),
    allowNull: true
  }
}, {
  tableName: 'receta_autor',
  timestamps: false
});

Receta.belongsToMany(Usuario, { through: RecetaAutor, foreignKey: 'receta_id', as: 'autores' });
Usuario.belongsToMany(Receta, { through: RecetaAutor, foreignKey: 'usuario_id', as: 'recetas_autor' });

module.exports = RecetaAutor;
