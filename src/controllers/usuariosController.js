import { Usuario } from '../models/index.js'

export const obtenerUsuarios = async (req, res) => {
    try { 
      res.json(await Usuario.findAll()) 
    } 
    catch (e) { 
      res.status(500).json({ error: e.message })
    }
}

export const obtenerUsuarioPorNombre = async (req, res) => {
    try { 
        const usuario = await Usuario.findByPk(req.params.nombre); 
        if (!usuario) return res.status(404).json({ error: 'Usuario no fue encontrado' });
        res.json(usuario); 
    } catch (e) { 
      res.status(500).json({ error: e.message })
    }
}

export const crearUsuario = async (req, res) => {
    try { 
      res.status(201).json(await Usuario.create(req.body)); 
    } 
    catch (e) { 
      res.status(400).json({ error: e.message }); 
    }
}

export const actualizarUsuario = async (req, res) => {
    try { 
        const [filas] = await Usuario.update(req.body, { where: { nombre: req.params.nombre } })
        if (filas === 0) return res.status(404).json({ error: 'Usuario no fue encontrado' })
        res.json({ message: 'Actualizado' })
    } catch (e) { 
      res.status(400).json({ error: e.message }) 
    }
}

export const eliminarUsuario = async (req, res) => {
    try { 
        const filas = await Usuario.destroy({ where: { nombre: req.params.nombre } })
        if (filas === 0) return res.status(404).json({ error: 'Usuario no encontrado' })
        res.json({ message: 'Eliminado' })
    } catch (e) { 
      res.status(500).json({ error: e.message })
    }
}