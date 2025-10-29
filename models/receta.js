const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Usuario = require('./usuario');

const Receta = sequelize.define('Receta', {
  receta_id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    unique: true
  },
  autor_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Usuario,
      key: 'usuario_id'
    }
  },
  porciones: {
    type: DataTypes.SMALLINT,
    allowNull: false
  },
  tiempo_preparacion: {
    type: DataTypes.SMALLINT,
    allowNull: false
  },
  tiempo_coccion: {
    type: DataTypes.SMALLINT,
    allowNull: false
  },
  tiempo_total: {
    type: DataTypes.SMALLINT
  },
  dificultad: {
    type: DataTypes.ENUM('facil', 'media', 'dificil'), // Asumiendo valores para el ENUM
    allowNull: true
  },
  estado: {
    type: DataTypes.ENUM('borrador', 'publicada', 'archivada'), // Asumiendo valores para el ENUM
    allowNull: false,
    defaultValue: 'borrador'
  },
  published_at: {
    type: DataTypes.DATE
  },
  is_premium: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false
  },
  is_public: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: true
  }
}, {
  tableName: 'receta',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at'
});

Receta.belongsTo(Usuario, { foreignKey: 'autor_id' });
Usuario.hasMany(Receta, { foreignKey: 'autor_id' });

module.exports = Receta;
