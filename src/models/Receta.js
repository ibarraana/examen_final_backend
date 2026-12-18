/* 
Pueden subir sus propias Recetas. Cada receta tiene un ID único, 
un título, una descripción corta, el tiempo estimado de preparación, 
el tiempo de cocción, el nivel de dificultad (fácil, medio, difícil) y 
es creada por un único usuario.
*/


import { DataTypes } from 'sequelize'
import { sequelize } from '../config/database.js'

const Receta = sequelize.define('Receta', {

  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true    
  },
  titulo: {
    type: DataTypes.STRING(25),
    allowNull: false
  },
  descripcion: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  tiempoPreparacion: {
    type: DataTypes.DECIMAL(3,2), // Cuanto tiempo en que tarda en prepararse, valor con coma decimal
    allowNull: false
  },
  tiempoCoccion: {
    type: DataTypes.DECIMAL(3,2), // Cuanto tiempo en que tarda en cocinarse, valor con coma decimal
    allowNull: false
  },
  nivelDificultad: {
    type: DataTypes.INTEGER, // El nivel de dificultad (1-fácil, 2-medio, 3-difícil)
    allowNull: false
  },
  nombreUsuario: {
    type: DataTypes.STRING(25),
    allowNull: false
  },
  idTipoCocina: {
    type: DataTypes.INTEGER,
    allowNull: false    
  }
}, {
  tableName: 'recetas',
  timestamps: false
})

export default Receta