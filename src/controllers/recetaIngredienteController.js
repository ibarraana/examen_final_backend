import { RecetaIngrediente } from '../models/index.js'

export const obtenerRecetaIngrediente = async (req, res) => {
    try { 
      res.json(await RecetaIngrediente.findAll()) 
    } 
    catch (e) { 
      res.status(500).json({ error: e.message })
    }
}

export const obtenerRecetaIngredientePorId = async (req, res) => {
    try { 
        const recetaIngrediente = await RecetaIngrediente.findByPk(req.params.id); 
        if (!recetaIngrediente) return res.status(404).json({ error: 'Receta Ingrediente no fue encontrada' });
        res.json(recrecetaIngredienteeta); 
    } catch (e) { 
      res.status(500).json({ error: e.message })
    }
}

export const crearRecetaIngrediente = async (req, res) => {
    try { 
      res.status(201).json(await RecetaIngrediente.create(req.body)); 
    } 
    catch (e) { 
      res.status(400).json({ error: e.message }); 
    }
}

export const actualizarRecetaIngrediente = async (req, res) => {
    try { 
        const [filas] = await RecetaIngrediente.update(req.body, { where: { id: req.params.id } })
        if (filas === 0) return res.status(404).json({ error: 'Receta Ingrediente no fue encontrada' })
        res.json({ message: 'Actualizado' })
    } catch (e) { 
      res.status(400).json({ error: e.message }) 
    }
}

export const eliminarRecetaIngrediente = async (req, res) => {
    try { 
        const filas = await RecetaIngrediente.destroy({ where: { id: req.params.id } })
        if (filas === 0) return res.status(404).json({ error: 'Receta Ingrediente no fue encontrada' })
        res.json({ message: 'Eliminado' })
    } catch (e) { 
      res.status(500).json({ error: e.message })
    }
}