/*
Categorías (ej: 'Postres', 'Platos Principales', 'Vegetariano', 'Sin Gluten').
 */

import { DataTypes } from 'sequelize'
import { sequelize } from '../config/database.js'

const Categoria = sequelize.define('Categoria', {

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
  tableName: 'categorias',
  timestamps: false
})

export default Categoria