const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Proceso = sequelize.define('Proceso', {
    titulo: {
        type: DataTypes.STRING,
        allowNull: false
    },
    descripcion: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    autor: {
        type: DataTypes.STRING,
        allowNull: true
    },
    imagenUrl: {
        type: DataTypes.STRING,
        allowNull: true
    },
    metadatos: {
        type: DataTypes.JSON,
        allowNull: true
    },
    ingredientes: {
        type: DataTypes.JSON,
        allowNull: true
    },
    instrucciones: {
        type: DataTypes.JSON,
        allowNull: true
    },
    nutricion: {
        type: DataTypes.JSON,
        allowNull: true
    }
});

module.exports = Proceso;