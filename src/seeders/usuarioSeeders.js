import { Usuario } from '../models/index.js';

export default {
  up: async () => {
    console.log('Insertando usuarios por defecto...')
    
    await Usuario.findOrCreate({
      where: { nombre: 'usuario1' },
      defaults: {
        email: 'usuario1@gmail.com',
        contrasenia: '12345678'
      }
    })

    await Usuario.findOrCreate({
      where: { nombre: 'usuario2' },
      defaults: {
        email: 'usuario2@gmail.com',
        contrasenia: '12345678'
      }
    })

    await Usuario.findOrCreate({
      where: { nombre: 'usuario3' },
      defaults: {
        email: 'usuario3@gmail.com',
        contrasenia: '12345678'
      }
    })

    await Usuario.findOrCreate({
      where: { nombre: 'usuario4' },
      defaults: {
        email: 'usuario4@gmail.com',
        contrasenia: '12345678'
      }
    })

    await Usuario.findOrCreate({
      where: { nombre: 'usuario5' },
      defaults: {
        email: 'usuario5@gmail.com',
        contrasenia: '12345678'
      }
    })
  },

  down: async () => {
    console.log('Limpiando tabla categorias...');
    await Usuario.destroy({ where: {}, truncate: true });
  }
}