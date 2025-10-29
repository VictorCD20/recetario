const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Receta = require('./receta');

const RecetaI18n = sequelize.define('RecetaI18n', {
  receta_id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    references: {
      model: Receta,
      key: 'receta_id'
    }
  },
  idioma: {
    type: DataTypes.CHAR(5),
    primaryKey: true
  },
  titulo: {
    type: DataTypes.STRING(200),
    allowNull: false
  },
  descripcion: {
    type: DataTypes.TEXT
  },
  notas_autor: {
    type: DataTypes.TEXT
  }
}, {
  tableName: 'receta_i18n',
  timestamps: false // No created_at/updated_at fields in SQL
});

Receta.hasMany(RecetaI18n, { foreignKey: 'receta_id' });
RecetaI18n.belongsTo(Receta, { foreignKey: 'receta_id' });

module.exports = RecetaI18n;
