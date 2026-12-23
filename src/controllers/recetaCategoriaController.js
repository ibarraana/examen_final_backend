import { RecetaCategoria } from '../models/index.js'

export const obtenerRecetaCategoria = async (req, res) => {
    try { 
      res.json(await RecetaCategoria.findAll()) 
    } 
    catch (e) { 
      res.status(500).json({ error: e.message })
    }
}

export const obtenerRecetaCategoriaPorId = async (req, res) => {
    try { 
        const recetaCategoria = await RecetaCategoria.findByPk(req.params.id); 
        if (!recetaCategoria) return res.status(404).json({ error: 'Receta Categoria no fue encontrada' });
        res.json(recetaCategoria); 
    } catch (e) { 
      res.status(500).json({ error: e.message })
    }
}

export const crearRecetaCategoria = async (req, res) => {
    try { 
      res.status(201).json(await RecetaCategoria.create(req.body)); 
    } 
    catch (e) { 
      res.status(400).json({ error: e.message }); 
    }
}

export const actualizarRecetaCategoria = async (req, res) => {
    try { 
        const [filas] = await RecetaCategoria.update(req.body, { where: { id: req.params.id } })
        if (filas === 0) return res.status(404).json({ error: 'Receta Categoria no fue encontrada' })
        res.json({ message: 'Actualizado' })
    } catch (e) { 
      res.status(400).json({ error: e.message }) 
    }
}

export const eliminarRecetaCategoria = async (req, res) => {
    try { 
        const filas = await RecetaCategoria.destroy({ where: { id: req.params.id } })
        if (filas === 0) return res.status(404).json({ error: 'Receta Categoria no fue encontrada' })
        res.json({ message: 'Eliminado' })
    } catch (e) { 
      res.status(500).json({ error: e.message })
    }
}