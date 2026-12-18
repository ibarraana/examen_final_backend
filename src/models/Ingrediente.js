import { DataTypes } from 'sequelize'
import { sequelize } from '../config/database.js'

const Ingrediente = sequelize.define('Ingrediente', {

  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true    
  },
  nombre: {
    type: DataTypes.STRING(15),
    allowNull: false
  }
}, {
  tableName: 'ingrediente',
  timestamps: false
})

export default Ingrediente