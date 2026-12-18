//  tipo de Cocina (ej: 'Italiana', 'Mexicana', 'Asiática').

import { DataTypes } from 'sequelize'
import { sequelize } from '../config/database.js'

const TipoCocina = sequelize.define('TipoCocina', {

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
  tableName: 'tipo_cocina',
  timestamps: false
})

export default TipoCocina