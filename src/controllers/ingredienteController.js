import { Ingrediente } from '../models/index.js'

export const obtenerIngredientes = async (req, res) => {
    try { 
      res.json(await Ingrediente.findAll()) 
    } 
    catch (e) { 
      res.status(500).json({ error: e.message })
    }
}

export const obtenerIngredientePorId = async (req, res) => {
    try { 
        const ingrediente = await Ingrediente.findByPk(req.params.id); 
        if (!ingrediente) return res.status(404).json({ error: 'Ingrediente no fue encontrada' });
        res.json(ingrediente); 
    } catch (e) { 
      res.status(500).json({ error: e.message })
    }
}

export const crearIngrediente = async (req, res) => {
    try { 
      res.status(201).json(await Ingrediente.create(req.body)); 
    } 
    catch (e) { 
      res.status(400).json({ error: e.message }); 
    }
}

export const actualizarIngrediente = async (req, res) => {
    try { 
        const [filas] = await Ingrediente.update(req.body, { where: { id: req.params.id } })
        if (filas === 0) return res.status(404).json({ error: 'Ingrediente no fue encontrada' })
        res.json({ message: 'Actualizado' })
    } catch (e) { 
      res.status(400).json({ error: e.message }) 
    }
}

export const eliminarIngrediente = async (req, res) => {
    try { 
        const filas = await Ingrediente.destroy({ where: { id: req.params.id } })
        if (filas === 0) return res.status(404).json({ error: 'Ingrediente no fue encontrada' })
        res.json({ message: 'Eliminado' })
    } catch (e) { 
      res.status(500).json({ error: e.message })
    }
}