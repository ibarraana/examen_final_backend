import { DataTypes } from 'sequelize'
import { sequelize } from '../config/database.js'

const UnidadMedida = sequelize.define('UnidadMedida', {

  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true    
  },
  descripcion: {
    type: DataTypes.STRING(15),
    allowNull: false
  }
}, {
  tableName: 'unidad_medida',
  timestamps: false
})

export default UnidadMedida