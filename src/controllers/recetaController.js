import { Receta } from '../models/index.js'

export const obtenerRecetas = async (req, res) => {
    try { 
      res.json(await Receta.findAll()) 
    } 
    catch (e) { 
      res.status(500).json({ error: e.message })
    }
}

export const obtenerRecetaPorId = async (req, res) => {
    try { 
        const receta = await Receta.findByPk(req.params.id); 
        if (!receta) return res.status(404).json({ error: 'Receta no fue encontrada' });
        res.json(receta); 
    } catch (e) { 
      res.status(500).json({ error: e.message })
    }
}

export const crearReceta = async (req, res) => {
    try { 
      res.status(201).json(await Receta.create(req.body)); 
    } 
    catch (e) { 
      res.status(400).json({ error: e.message }); 
    }
}

export const actualizarReceta = async (req, res) => {
    try { 
        const [filas] = await Receta.update(req.body, { where: { id: req.params.id } })
        if (filas === 0) return res.status(404).json({ error: 'Receta no fue encontrada' })
        res.json({ message: 'Actualizado' })
    } catch (e) { 
      res.status(400).json({ error: e.message }) 
    }
}

export const eliminarReceta = async (req, res) => {
    try { 
        const filas = await Receta.destroy({ where: { id: req.params.id } })
        if (filas === 0) return res.status(404).json({ error: 'Receta no fue encontrada' })
        res.json({ message: 'Eliminado' })
    } catch (e) { 
      res.status(500).json({ error: e.message })
    }
}