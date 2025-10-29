const { Sequelize } = require('sequelize');

// Reemplaza con tus credenciales de base de datos
const sequelize = new Sequelize('dbrecetario', 'root', '', {
  host: 'localhost',
  dialect: 'mysql'
});

module.exports = sequelize;
