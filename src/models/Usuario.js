// Usuarios se registran con un nombre de usuario (único), email y contraseña

import { DataTypes } from 'sequelize'
import { sequelize } from '../config/database.js'

const Usuario = sequelize.define('Usuario', {

  idUsuario: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  email: {
    type: DataTypes.STRING(30),
    allowNull: false
  },
  contrasenia: {
    type: DataTypes.STRING(20),
    allowNull: false
  }
}, {
  tableName: 'usuarios',
  timestamps: false
})

export default Usuario