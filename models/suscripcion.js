const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Usuario = require('./usuario');
const PlanSuscripcion = require('./plan_suscripcion');

const Suscripcion = sequelize.define('Suscripcion', {
  suscripcion_id: {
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
  plan_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: PlanSuscripcion,
      key: 'plan_id'
    }
  },
  fecha_inicio: {
    type: DataTypes.DATE,
    allowNull: false
  },
  fecha_fin: {
    type: DataTypes.DATE,
    allowNull: false
  },
  estado: {
    type: DataTypes.STRING(50),
    allowNull: false,
    defaultValue: 'activa'
  },
  id_pago_externo: {
    type: DataTypes.STRING(255),
    allowNull: true
  }
}, {
  tableName: 'suscripcion',
  timestamps: false
});

Usuario.hasMany(Suscripcion, { foreignKey: 'usuario_id' });
Suscripcion.belongsTo(Usuario, { foreignKey: 'usuario_id' });
PlanSuscripcion.hasMany(Suscripcion, { foreignKey: 'plan_id' });
Suscripcion.belongsTo(PlanSuscripcion, { foreignKey: 'plan_id' });

module.exports = Suscripcion;
