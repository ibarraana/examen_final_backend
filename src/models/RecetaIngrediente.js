import { DataTypes } from 'sequelize'
import { sequelize } from '../config/database.js'

const RecetaIngrediente = sequelize.define('RecetaIngrediente', {

  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true 
  },
  idReceta: {
    type: DataTypes.INTEGER,
    allowNull: false   
  },
  idIngrediente: {
    type: DataTypes.INTEGER,
    allowNull: false 
  },
  cantidad: {
    type: DataTypes.INTEGER,
    allowNull: false 
  },
  idUnidadMedida: {
    type: DataTypes.INTEGER,
    allowNull: false 
  },
  pasoPreparacion: {
    type: DataTypes.INTEGER,
    allowNull: false 
  },
  textoIndicativo: {
    type: DataTypes.TEXT,
    allowNull: false 
  }
}, {
  tableName: 'receta_integrediente',
  timestamps: false
})

export default RecetaIngrediente